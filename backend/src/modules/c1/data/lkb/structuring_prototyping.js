// Lecture Knowledge Base: SE3050, Structuring and Prototyping.
// Every fact comes from the lecture-slide questions in content/ux.js (topic structuring_prototyping).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  law: { name: 'Law of design', label: 'law used in interaction design', plural: 'laws used in interaction design', article: 'a' },
  dimension: { name: 'Dimension of interaction design', label: 'dimension of interaction design', plural: 'dimensions of interaction design', article: 'a' },
  itype: { name: 'Interaction type', label: 'interaction type', plural: 'interaction types', article: 'an' },
  artifact: { name: 'Prototype fidelity level', label: 'low or mid fidelity design artifact', plural: 'low or mid fidelity design artifacts', article: 'a' },
  ia: { name: 'Information architecture concept', label: 'information architecture concept', plural: 'information architecture concepts', article: 'an' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'structuring_prototyping',
  module: 'SE3050',
  lectures: 'Structuring and prototyping',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['mental_models'],
  categories: cats,
  concepts: [
    c('hick', "Hick's Law", 'law', null, 'More choices make people take longer to decide.', 'p2'),
    c('fitts', "Fitts' Law", 'law', null, null, 'p2'),
    c('tesler', "Tesler's Law", 'law', null, 'Complexity cannot be removed, so designers should move as much of it as possible to the back-stage.', 'p3,p2'),
    c('d1', 'Words (1D)', 'dimension', null, null, 'p1'),
    c('d2', 'Visual representations (2D)', 'dimension', null, null, 'p1'),
    c('d3', 'Physical objects or space (3D)', 'dimension', null, null, 'p1'),
    c('d4', 'Time (4D)', 'dimension', null, 'It covers media that change over time, such as animation, video and sound.', 'p1'),
    c('instructing', 'Instructing', 'itype', null, null, 'p8'),
    c('conversing', 'Conversing', 'itype', null, null, 'p8'),
    c('manipulating', 'Manipulating', 'itype', null, null, 'p8'),
    c('exploring', 'Exploring', 'itype', null, null, 'p8'),
    c('responding', 'Responding', 'itype', null, null, 'p8'),
    c('sketch', 'Sketch', 'artifact', null, 'It is quick to produce, disposable and plentiful.', 'p4'),
    c('wireframe', 'Wireframe', 'artifact', null, null, 'p5'),
    c('mockup', 'Mockup', 'artifact', null, 'It adds visual details such as colors, images and typography to a wireframe.', 'p5'),
    c('mental_models', 'Mental models', 'ia', null, 'They are the assumptions people hold before they use a product.', 'd0,p6'),
    c('cognitive_load', 'Cognitive load', 'ia', null, null, 'p6,d0'),
    c('taxonomy', 'Taxonomy', 'ia', null, null, 'd0'),
    c('hierarchy', 'Hierarchy', 'ia', null, 'It defines the structure of the content.', 'd1'),
    c('navigation', 'Navigation', 'ia', null, 'It defines how users move through the content.', 'd1'),
  ],
};
