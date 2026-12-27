/* The button next to the flag, and the box where you sign in. The site itself never asks for an account. */
const account = { user: null, isBusy: false, message: null, isErasing: false };

const LOGOS = {
  google:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>',
  facebook:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M16.670 15.470L17.200 12h-3.320V9.750c0-.95.46-1.870 1.950-1.870h1.510V4.920S15.970 4.690 14.660 4.690c-2.740 0-4.530 1.660-4.530 4.670V12H7.080v3.470h3.050v8.390a12.130 12.130 0 0 0 3.750 0v-8.390z"/></svg>',
};
const PERSON =
  '<svg class="person" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4.200"/><path d="M4 20.500Q4.500 14.500 12 14.500 19.500 14.500 20 20.500"/></svg>';

const nameOfUser = () => escapeHtml(account.user.displayName?.trim() || say(ACCOUNT.friend));

const renderAccountButton = () => {
  $('#account').innerHTML =
    `<button class="account-button${account.user ? ' signed-in' : ''}" aria-haspopup="dialog" aria-label="${say(account.user ? ACCOUNT.mine : ACCOUNT.signIn)}">${PERSON}<span>${say(account.user ? ACCOUNT.mine : ACCOUNT.signIn)}</span></button>`;
};

const signedInHtml = () => `<h2 tabindex="-1">${fill(ACCOUNT.hello, { name: nameOfUser() })}</h2>
  <a class="choice main" href="#journal">${say(ACCOUNT.open)}</a>
  <button class="choice" data-account="out">${say(ACCOUNT.signOut)}</button>
  <button class="quiet" data-account="erase">${say(ACCOUNT.erase)}</button>`;

const signedOutHtml = () => {
  const providers = ACCOUNT_CONFIG.providers.map(
    (name) =>
      `<button class="choice" data-account="${name}"${vault.parts && !account.isBusy ? '' : ' disabled'}>${LOGOS[name]}${say(ACCOUNT[name])}</button>`,
  );
  return `<h2 tabindex="-1">${say(ACCOUNT.signIn)}</h2><p>${say(vault.isOn ? ACCOUNT.why : ACCOUNT.notOpen)}</p>
    ${vault.isOn ? providers.join('') : ''}<a class="choice${vault.isOn ? '' : ' main'}" href="#journal">${say(ACCOUNT.without)}</a>`;
};

const drawAccountBox = () => {
  if (!$('#sign-in').open) return;
  $('#sign-in').innerHTML =
    `<button class="close" data-account="close" aria-label="${say(UI.close)}">${CROSS}</button>${account.user ? signedInHtml() : signedOutHtml()}
    <p class="note" role="status">${account.message ? say(account.message) : ''}</p>
    <a class="privacy" href="privacy.html">${say(ACCOUNT.privacy)}</a>`;
};

const tell = (message) => {
  account.message = message;
  drawAccountBox();
};

const errorText = ({ code = '' }) => {
  const { errors } = ACCOUNT;
  if (/popup-closed|cancelled-popup/.test(code)) return null;
  if (/popup-blocked/.test(code)) return errors.blocked;
  if (/different-credential/.test(code)) return errors.other;
  if (/network/.test(code)) return errors.network;
  if (/unauthorized-domain|operation-not-supported/.test(code)) return errors.place;
  return errors.unknown;
};

const userChanged = (user) => {
  account.user = user;
  signedInBefore.set(user);
  renderAccountButton();
  drawAccountBox();
  journal.userChanged();
};

const loadCloud = () =>
  vault.load(userChanged).then(
    () => tell(null),
    () => tell(ACCOUNT.errors.network),
  );

const openAccountBox = () => {
  account.message = null;
  account.isErasing = false;
  $('#sign-in').showModal();
  drawAccountBox();
  $('#sign-in h2').focus();
  if (vault.isOn && !vault.parts) {
    tell(ACCOUNT.wait);
    loadCloud();
  }
};

/** Runs one step at a time and says what went wrong. */
const attempt = async (work) => {
  if (account.isBusy) return;
  account.isBusy = true;
  tell(ACCOUNT.wait);
  let message = null;
  try {
    message = (await work()) || null;
  } catch (error) {
    message = errorText(error);
  }
  account.isBusy = false;
  tell(message);
};

const ACCOUNT_STEPS = {
  close: () => $('#sign-in').close(),
  google: () => signInWith('google'),
  facebook: () => signInWith('facebook'),
  out: () =>
    attempt(async () => {
      await vault.signOut();
      journal.forgetDraft();
    }),
  erase: () => {
    if (!account.isErasing) {
      account.isErasing = true;
      return tell(ACCOUNT.eraseSure);
    }
    account.isErasing = false;
    return attempt(async () => {
      await vault.erase(account.user);
      return ACCOUNT.erased;
    });
  },
};
const signInWith = (name) =>
  attempt(async () => {
    await vault.signIn(name);
    $('#sign-in').close();
    location.hash = 'journal';
  });

document.addEventListener('click', ({ target }) => {
  if (target.closest('.account-button')) return openAccountBox();
  const step = target.closest('[data-account]');
  if (step) return ACCOUNT_STEPS[step.dataset.account]();
  if (target === $('#sign-in') || target.closest('#sign-in a[href^="#"]')) $('#sign-in').close();
});
