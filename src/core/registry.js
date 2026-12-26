/* The whole site: districts hold groups, groups hold guides.
   Files in src/content fill it. The order of the <script> tags is the order on the page. */
const DISTRICTS = [];
const GUIDES = [];

/** @param {{id, title, sign, blurb, note}} district */
const defineDistrict = (district) => DISTRICTS.push({ ...district, groups: [] });

/**
 * @param {string} districtId
 * @param {string} title name of the group, shown as a tab
 * @param {{id, title, why, tips: [string, string][], say, tonight, care?}[]} guides
 * Guide ids are saved in the browser: never change them once the site is online.
 */
const defineGuides = (districtId, title, guides) => {
  const district = DISTRICTS.find(({ id }) => id === districtId);
  const group = { title, district, index: district.groups.length, guides: [] };
  district.groups.push(group);
  for (const guide of guides) {
    if (GUIDES.some(({ id }) => id === guide.id)) throw new Error(`Guide "${guide.id}" is defined twice`);
    const complete = { ...guide, district, group, index: GUIDES.length };
    group.guides.push(complete);
    GUIDES.push(complete);
  }
};

const guidesOf = (district) => district.groups.flatMap(({ guides }) => guides);
