/* Firebase, loaded only when somebody signs in or has signed in before. */
const SDK = 'https://www.gstatic.com/firebasejs/13.5.1';
const SIGNED_IN_KEY = 'bling-city-signed-in';

const vault = {
  isOn: Boolean(ACCOUNT_CONFIG.firebase),
  parts: null,
  loading: null,

  /** Loads Firebase once. onUser is called now and whenever somebody signs in or out. */
  load(onUser) {
    this.loading ??= Promise.all(
      ['app', 'auth', 'firestore-lite'].map((name) => import(`${SDK}/firebase-${name}.js`)),
    )
      .then(([{ initializeApp }, auth, store]) => {
        const app = initializeApp(ACCOUNT_CONFIG.firebase);
        this.parts = { auth, store, session: auth.getAuth(app), db: store.getFirestore(app) };
        auth.onAuthStateChanged(this.parts.session, onUser);
      })
      .catch((error) => {
        this.loading = null;
        throw error;
      });
    return this.loading;
  },

  provider(name) {
    const { GoogleAuthProvider, FacebookAuthProvider } = this.parts.auth;
    if (name === 'facebook') return new FacebookAuthProvider();
    const google = new GoogleAuthProvider();
    google.setCustomParameters({ prompt: 'select_account' });
    return google;
  },

  /* The window must open straight after the click, so Firebase has to be loaded before. */
  signIn(name) {
    return this.parts.auth.signInWithPopup(this.parts.session, this.provider(name));
  },

  signOut() {
    return this.parts.auth.signOut(this.parts.session);
  },

  /** Signs in once more, then removes every page and the account itself. */
  async erase(user) {
    const { auth } = this.parts;
    const name = user.providerData[0]?.providerId === 'facebook.com' ? 'facebook' : 'google';
    await auth.reauthenticateWithPopup(user, this.provider(name));
    const notes = cloudNotes(user.uid);
    for (const { id } of await notes.list()) await notes.remove(id);
    await auth.deleteUser(user);
  },
};

/** Was somebody signed in the last time? */
const signedInBefore = {
  get() {
    try {
      return Boolean(localStorage.getItem(SIGNED_IN_KEY));
    } catch (error) {
      return false;
    }
  },
  set(isIn) {
    try {
      if (isIn) localStorage.setItem(SIGNED_IN_KEY, '1');
      else localStorage.removeItem(SIGNED_IN_KEY);
    } catch (error) {
      /* storage blocked: sign in again next time */
    }
  },
};
