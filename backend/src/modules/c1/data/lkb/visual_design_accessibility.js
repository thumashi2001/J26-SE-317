// Lecture Knowledge Base: SE3050, Visual Design and Accessibility.
// Every fact comes from the lecture-slide questions in content/ux.js (topic visual_design_accessibility).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  constraint: { name: 'Type of constraint', label: 'type of constraint', plural: 'types of constraint', article: 'a' },
  proto: { name: 'Prototyping technique', label: 'prototyping technique', plural: 'prototyping techniques', article: 'a' },
  layout: { name: 'Layout approach', label: 'approach to layout across screens', plural: 'approaches to layout across screens', article: 'an' },
  principle: { name: 'Principle of visual design', label: 'principle of visual design', plural: 'principles of visual design', article: 'a' },
  multi: { name: 'Multi-select input control', label: 'input control that lets users select more than one item', plural: 'input controls that let users select more than one item', article: 'an' },
  single: { name: 'Single-select input control', label: 'input control that lets users select only one item', plural: 'input controls that let users select only one item', article: 'an' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'visual_design_accessibility',
  module: 'SE3050',
  lectures: 'Visual design and accessibility',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['checkboxes', 'list_boxes', 'radio', 'dropdowns'],
  categories: cats,
  concepts: [
    c('permanent', 'Permanent', 'constraint', null, null, 'p1'),
    c('temporary', 'Temporary', 'constraint', null, null, 'p1'),
    c('situational', 'Situational', 'constraint', null, 'It comes from the situation, such as a commuter on a noisy bus.', 'p1'),
    c('vertical', 'Vertical prototype', 'proto', null, 'It has deep functionality for only a narrow set of features.', 'p2'),
    c('wizard', 'Wizard of Oz prototype', 'proto', null, 'A hidden team member sees the input and sends back simulated replies.', 'p3'),
    c('paper', 'Paper prototyping', 'proto', null, null, 'p3'),
    c('animated', 'Animated prototype', 'proto', null, null, 'p3'),
    c('click', 'Click-through prototype', 'proto', null, null, 'p3'),
    c('responsive', 'Responsive design', 'layout', null, null, 'p5'),
    c('adaptive', 'Adaptive design', 'layout', null, 'It has several fixed layouts and picks the best one for the detected screen.', 'p5'),
    c('fluid', 'Fluid grid design', 'layout', null, null, 'p5'),
    c('unity', 'Unity', 'principle', null, null, 'p6'),
    c('dominance', 'Dominance', 'principle', null, null, 'p6'),
    c('balance', 'Balance', 'principle', null, null, 'p6'),
    c('checkboxes', 'Checkboxes', 'multi', null, null, 'p7'),
    c('list_boxes', 'List boxes', 'multi', null, null, 'p7'),
    c('radio', 'Radio buttons', 'single', null, null, 'p7'),
    c('dropdowns', 'Dropdown lists', 'single', null, null, 'p7'),
  ],
};
