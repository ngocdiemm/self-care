/* What the visitor has read and saved, kept in this browser only.
   Never change the key or the field names once the site is online. */
const STORAGE_KEY = 'bling-city-1';

const memory = {
  data: { lit: {}, saved: {} },

  load() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      for (const field of Object.keys(this.data)) this.data[field] = stored[field] || {};
    } catch (error) {
      /* storage blocked or damaged: start fresh */
    }
  },

  has(field, id) {
    return Boolean(this.data[field][id]);
  },

  /** Switches a mark on or off and returns the new state. */
  toggle(field, id) {
    if (this.has(field, id)) delete this.data[field][id];
    else this.data[field][id] = 1;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (error) {
      /* private mode: the site still works, marks just do not persist */
    }
    return this.has(field, id);
  },
};

const isLit = ({ id }) => memory.has('lit', id);
const isSaved = ({ id }) => memory.has('saved', id);
const countLit = (guides) => guides.filter(isLit).length;
