/* What the journal knows, and what can happen to a page. The drawing is in view.js. */
const DRAFT_KEY = 'bling-city-draft';
const PAGES_SHOWN = 6;
const emptyDraft = () => ({ id: null, at: null, text: '', mood: null });

const journal = {
  notes: [],
  state: 'loading', // loading, ready or failed
  draft: emptyDraft(),
  putAside: null, // a page you were writing when you began to edit another one
  prompt: new Date().getDate() % JOURNAL.prompts.length,
  shown: PAGES_SHOWN,
  message: null,
  isSaving: false,
  waiting: 0, // pages in this browser that are not in the account yet
  round: 0,

  store() {
    return account.user ? cloudNotes(account.user.uid) : browserNotes;
  },

  /** Is somebody signed in whose pages we are still waiting for? */
  isWaitingForUser: () => vault.isOn && !vault.parts && signedInBefore.get(),

  async load() {
    const round = ++this.round;
    this.state = 'loading';
    this.notes = [];
    drawPages();
    if (this.isWaitingForUser()) {
      vault.load(userChanged).catch(() => {
        if (round !== this.round) return;
        this.state = 'failed';
        drawPages();
      });
      return;
    }
    try {
      const notes = await this.store().list();
      if (round !== this.round) return; // somebody else signed in meanwhile
      this.notes = notes.sort((a, b) => b.at - a.at);
      this.waiting = account.user ? browserNotes.read().length : 0;
      this.state = 'ready';
    } catch (error) {
      if (round !== this.round) return;
      this.state = 'failed';
    }
    drawPages();
  },

  userChanged() {
    this.shown = PAGES_SHOWN;
    this.message = null;
    if (this.draft.id) this.clearDraft(); // that page belongs to the other account
    this.putAside = null;
    if (!isJournalOpen()) return;
    drawJournalHead();
    drawForm();
    this.load();
  },

  /** A page you have not saved yet survives a reload of this tab. */
  keepDraft() {
    try {
      if (!this.draft.id) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(this.draft));
    } catch (error) {
      /* storage blocked: the draft lives until the page is closed */
    }
  },
  findDraft() {
    try {
      this.draft = { ...emptyDraft(), ...JSON.parse(sessionStorage.getItem(DRAFT_KEY)) };
    } catch (error) {
      /* storage blocked or damaged: an empty page */
    }
  },
  clearDraft() {
    this.draft = this.putAside || emptyDraft();
    this.putAside = null;
    this.keepDraft();
  },

  /** After signing out, the next person must not find half a page. */
  forgetDraft() {
    this.putAside = null;
    this.clearDraft();
    drawForm();
  },

  async save() {
    const text = this.draft.text.trim();
    if (!text || this.isSaving || this.isWaitingForUser()) return;
    const { draft, round } = this;
    const note = { id: draft.id || newNoteId(), at: draft.at || Date.now(), mood: draft.mood, text };
    if (draft.id) note.edited = Date.now();
    this.isSaving = true;
    this.message = JOURNAL.saving;
    drawForm();
    let isSaved = true;
    try {
      await this.store().save(note);
    } catch (error) {
      isSaved = false;
    }
    this.isSaving = false;
    this.message = isSaved ? JOURNAL.saved : JOURNAL.notSaved;
    if (isSaved && this.draft === draft) this.clearDraft();
    if (isSaved && round === this.round) {
      this.notes = [note, ...this.notes.filter(({ id }) => id !== note.id)].sort((a, b) => b.at - a.at);
      drawPages();
    }
    drawForm();
  },

  edit(id) {
    const { at, mood, text } = this.notes.find((note) => note.id === id);
    if (!this.draft.id && this.draft.text.trim()) this.putAside = this.draft;
    this.draft = { id, at, mood, text };
    this.message = null;
    drawForm();
    $('.journal textarea').focus();
  },

  async remove(id) {
    const { round } = this;
    try {
      await this.store().remove(id);
    } catch (error) {
      this.message = JOURNAL.notRemoved;
      return drawForm();
    }
    if (round !== this.round) return undefined;
    this.notes = this.notes.filter((note) => note.id !== id);
    if (this.draft.id === id) this.clearDraft();
    this.message = null;
    drawForm();
    return drawPages();
  },

  /** Pages from this browser go into the account one by one; each leaves the browser only when it has arrived. */
  async moveToAccount() {
    if (this.isSaving) return;
    this.isSaving = true;
    this.message = JOURNAL.saving;
    drawForm();
    const store = this.store();
    this.message = JOURNAL.saved;
    try {
      for (const note of browserNotes.read()) {
        await store.save(note);
        await browserNotes.remove(note.id);
      }
    } catch (error) {
      this.message = JOURNAL.notSaved;
    }
    this.isSaving = false;
    drawForm();
    this.load();
  },
};
