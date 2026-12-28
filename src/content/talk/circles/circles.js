/* The friends talk to each other, one conversation for every topic. The files next to this one fill it. */
const CIRCLES = {};

/**
 * @param {string} topic the id of a group, or of a trip
 * @param {{about, lines: [friend, text][], sides: [text, friend, answer][], guides: string[]}} talk
 * They do not all agree. At the end the visitor takes a side and one of them answers. Texts are [en, vi, zh].
 */
const defineCircle = (topic, talk) => (CIRCLES[topic] = talk);
