/* The picture of every guide, by guide id. */
/* The picture of every guide, by guide id */
const STORIES = {};

/** @param {{place: string, back: () => string, cast: () => (string | {html, who, spot})[]}} picture
    place gives the colours of the sky (theme.css) and what floats in it (places.js). */
const story = (id, place, back, cast) => (STORIES[id] = { place, back, cast });

const storyHtml = (id) => pictureHtml(STORIES[id].back, STORIES[id].cast);
