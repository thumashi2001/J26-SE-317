// Lecture Knowledge Base: SE3080, Project Quality Management.
// Every fact comes from the lecture-slide questions in content/spm.js (topic project_quality_management).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  good: { name: 'Good candidate for test automation', label: 'good candidate for test automation', plural: 'good candidates for test automation', article: 'a' },
  poor: { noOdd: true, name: 'Poor candidate for test automation', label: 'poor candidate for test automation', plural: 'poor candidates for test automation', article: 'a' },
  technique: { name: 'Agile quality technique', label: 'technique to manage quality in Agile', plural: 'techniques to manage quality in Agile', article: 'a' },
  tdd: { name: 'Benefit of TDD', label: 'benefit of Test-Driven Development', plural: 'benefits of Test-Driven Development', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'project_quality_management',
  module: 'SE3080',
  lectures: 'Project quality management',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('regression', 'Regression testing', 'good', null, null, 'p6'),
    c('smoke', 'Smoke testing', 'good', null, null, 'p6'),
    c('data_driven', 'Data-driven testing', 'good', null, null, 'p6'),
    c('exploratory', 'Exploratory testing', 'poor', null, 'It needs human intuition.', 'p7'),
    c('migration', 'One-time data migration', 'poor', null, null, 'p7'),
    c('usability', 'Usability testing', 'poor', null, 'It needs human feedback.', 'p7'),
    c('pair', 'Pair programming', 'technique', null, null, 'p9'),
    c('refactoring', 'Refactoring', 'technique', null, null, 'p9'),
    c('retro', 'Retrospectives', 'technique', null, null, 'p9'),
    c('feedback', 'Immediate feedback', 'tdd', null, null, 'p8'),
    c('confidence', 'Confidence to refactor', 'tdd', null, null, 'p8'),
    c('live_docs', 'Tests act as live documentation', 'tdd', null, null, 'p8'),
  ],
};
