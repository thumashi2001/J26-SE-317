// Lecture Knowledge Base: SE3050, UX Foundations and Process.
// Every fact comes from the lecture-slide questions in content/ux.js (topic ux_foundations_process).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  stage: { name: 'Design Thinking stage', label: 'stage of Design Thinking', plural: 'stages of Design Thinking', article: 'a' },
  plane: { name: 'Plane of UX', label: 'plane of the elements of UX', plural: 'planes of the elements of UX', article: 'a' },
  myth: { name: 'UX myth', label: 'common UX myth', plural: 'common UX myths', article: 'a' },
  benefit: { name: 'Benefit of good UX', label: 'benefit of good UX', plural: 'benefits of good UX', article: 'a' },
  ideation: { name: 'Ideation technique', label: 'ideation technique', plural: 'ideation techniques', article: 'an' },
  analytics: { name: 'Behavior research method', label: 'research method that records user behavior', plural: 'research methods that record user behavior', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'ux_foundations_process',
  module: 'SE3050',
  lectures: 'UX foundations and process',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('empathise', 'Empathise', 'stage', null, null, 'p3'),
    c('define', 'Define', 'stage', null, 'It frames a human-centered problem statement.', 'p3,d1'),
    c('ideate', 'Ideate', 'stage', null, null, 'p3'),
    c('prototype', 'Prototype', 'stage', null, 'It builds cheap, scaled-down versions of the product.', 'p3,p8'),
    c('test', 'Test', 'stage', null, null, 'p3'),
    c('strategy', 'Strategy plane', 'plane', null, null, 'p4'),
    c('scope', 'Scope plane', 'plane', null, null, 'p4'),
    c('structure', 'Structure plane', 'plane', null, null, 'p4'),
    c('skeleton', 'Skeleton plane', 'plane', null, 'It places buttons and arranges interface elements.', 'p4'),
    c('simple_minimal', 'Simple means minimal', 'myth', null, null, 'p6'),
    c('expert_no_test', 'If you are an expert, you do not need to test your design', 'myth', null, null, 'p6'),
    c('rational', 'People are rational', 'myth', null, null, 'p6'),
    c('loyal', 'Users stay loyal to the product or brand', 'benefit', null, null, 'p7'),
    c('fewer_mistakes', 'Users make fewer mistakes', 'benefit', null, null, 'p7'),
    c('business', 'Business success', 'benefit', null, null, 'p7'),
    c('scamper', 'SCAMPER', 'ideation', null, null, 'p9'),
    c('brainwrite', 'Brainwrite', 'ideation', null, null, 'p9'),
    c('eye_tracking', 'Eye tracking', 'analytics', null, null, 'p9'),
    c('clickstream', 'Clickstream analysis', 'analytics', null, null, 'p9'),
  ],
};
