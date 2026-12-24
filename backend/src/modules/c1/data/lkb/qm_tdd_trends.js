// Lecture Knowledge Base: SEPQM, Test Driven Development (TDD) and Testing Trends.
// Every fact comes from the lecture-slide questions in content/sepqm.js (topic qm_tdd_trends).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  tdd: { name: 'TDD phase', label: 'phase of TDD', plural: 'phases of TDD', article: 'a' },
  ai: { name: 'Use of AI and ML in testing', label: 'use of AI and ML in software testing', plural: 'uses of AI and ML in software testing', article: 'a' },
  solid: { name: 'SOLID principle', label: 'SOLID principle', plural: 'SOLID principles', article: 'a' },
  trend: { name: 'Testing trend or technique', label: 'testing trend or technique', plural: 'testing trends or techniques', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'qm_tdd_trends',
  module: 'SEPQM',
  lectures: 'TDD and testing trends',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('red', 'Red phase', 'tdd', null, 'The new test must fail first, which shows that the feature is missing and that the test is valid.', 'p0,d0'),
    c('green', 'Green phase', 'tdd', null, 'It writes the minimum code to make the failing test pass.', 'p0'),
    c('refactor', 'Refactor phase', 'tdd', null, 'It cleans the code.', 'p0'),
    c('defect_pred', 'Defect prediction', 'ai', null, null, 'p9'),
    c('prioritize', 'Test case prioritization', 'ai', null, null, 'p9'),
    c('generation', 'Test case generation', 'ai', null, null, 'p9'),
    c('srp', 'Single Responsibility Principle', 'solid', null, 'A class should have only one reason to change.', 'p3'),
    c('ocp', 'Open/Closed Principle', 'solid', null, null, 'p3,p5'),
    c('lsp', 'Liskov Substitution Principle', 'solid', null, null, 'p3,p5'),
    c('isp', 'Interface Segregation Principle', 'solid', null, null, 'p3'),
    c('dip', 'Dependency Inversion Principle', 'solid', null, 'It says to depend on an abstraction instead of a concrete class.', 'p5'),
    c('qaops', 'QAOps', 'trend', null, 'It embeds QA continuously into the DevOps cycle, with automated tests across the CI/CD pipeline.', 'p4'),
    c('shift_left', 'Shift-left testing', 'trend', null, 'It moves testing early, so issues are found sooner.', 'p8'),
    c('crowdtesting', 'Crowdtesting', 'trend', null, 'It uses external testers from crowdsourcing platforms.', 'd2'),
    c('anomaly', 'Anomaly detection', 'trend', null, 'It finds data that deviates from what is normal, even when no test failed.', 'd1'),
  ],
};
