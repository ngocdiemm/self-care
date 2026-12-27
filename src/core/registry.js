/* The whole site: districts hold groups, groups hold guides. Files in src/content fill it. */
const DISTRICTS = [];
const GUIDES = [];

/** @param {{id, title, sign, blurb, action?, groups: {id, title}[]}} district  Texts are [en, vi, zh]. */
const defineDistrict = (district) =>
  DISTRICTS.push({
    ...district,
    groups: district.groups.map((group, index) => ({ ...group, index, guides: [] })),
  });

/**
 * The guides of one group, in English. Their order here is the order on the page.
 * @param {{id, title, why, tips: [string, string][], say, tonight, care?}[]} guides
 * Guide ids are saved in the browser: never change them once the site is online.
 */
const defineGuides = (districtId, groupId, guides) => {
  const district = DISTRICTS.find(({ id }) => id === districtId);
  const group = district.groups.find(({ id }) => id === groupId);
  for (const { id, ...en } of guides) {
    if (GUIDES.some((guide) => guide.id === id)) throw new Error(`Guide "${id}" is defined twice`);
    const guide = { id, texts: { en }, district, group, index: GUIDES.length };
    group.guides.push(guide);
    GUIDES.push(guide);
  }
};

/** The same guides in another language: { 'guide-id': { title, why, tips, say, tonight, care? } }. */
const translateGuides = (languageId, guides) => {
  for (const [id, words] of Object.entries(guides))
    GUIDES.find((guide) => guide.id === id).texts[languageId] = words;
};

const guidesOf = (district) => district.groups.flatMap(({ guides }) => guides);
