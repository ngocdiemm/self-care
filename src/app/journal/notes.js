/* Where the pages are kept. Both places have the same three verbs: list, save, remove.
   A page is { id, at, mood, text, edited? }; at and edited are times in milliseconds. Never change these names. */
const NOTES_KEY = 'bling-city-journal-1';

const browserNotes = {
  read() {
    const stored = JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
    return Array.isArray(stored) ? stored : [];
  },
  write(notes) {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  },
  async list() {
    return this.read();
  },
  async save(note) {
    this.write([...this.read().filter(({ id }) => id !== note.id), note]);
  },
  async remove(noteId) {
    this.write(this.read().filter(({ id }) => id !== noteId));
  },
};

/** The pages of one signed-in person: users/<uid>/journal/<id>. */
const cloudNotes = (uid) => {
  const { store, db } = vault.parts;
  const page = (id) => store.doc(db, 'users', uid, 'journal', id);
  return {
    async list() {
      const { docs } = await store.getDocs(store.collection(db, 'users', uid, 'journal'));
      return docs.map((entry) => ({ ...entry.data(), id: entry.id }));
    },
    save: ({ id, ...note }) => store.setDoc(page(id), note),
    remove: (id) => store.deleteDoc(page(id)),
  };
};

const newNoteId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
