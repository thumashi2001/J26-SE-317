// Lecture Knowledge Base: SEPQM, L03 Functional and Non-Functional Testing.
// Every fact comes from the lecture-slide questions in content/sepqm.js (topic qm_functional_nonfunctional).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. Two groupings follow the standard classification and were not spelled out on the slides we
// have: stress testing as a performance test, and the two compatibility tests as non-functional tests. Check them with the lecturer.
// See sa_tactics.js for the full explanation of the fields.

const cats = {
  functional: { name: 'Functional test', label: 'functional test', plural: 'functional tests', article: 'a' },
  performance: { name: 'Performance test', label: 'performance test', plural: 'performance tests', article: 'a' },
  other: { name: 'Other non-functional test', label: 'non-functional test (not performance)', plural: 'non-functional tests (not performance)', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'qm_functional_nonfunctional',
  module: 'SEPQM',
  lectures: 'L03',
  nounAny: 'test',
  // concepts whose name is a plural noun, so the explanations say "are" and not "is"
  pluralIds: [],
  categories: cats,
  concepts: [
    c('unit', 'Unit testing', 'functional', null, 'It checks individual subprograms, classes or procedures, and it makes debugging easier.', 'p0,p6,d0'),
    c('smoke', 'Smoke testing', 'functional', null, 'A functional test of the core features.', 'p0,p7', ['performance']),
    c('regression', 'Regression testing', 'functional', null, 'The original scripted test scenarios are run again to make sure a change did not break existing functions. It normally uses automation.', 'p2,d2'),
    c('sanity', 'Sanity testing', 'functional', null, 'It checks that the planned functionality works after a small change. It is usually non-scripted and is a subset of regression testing.', 'p1'),
    c('uat', 'User acceptance testing', 'functional', null, 'The program is compared with the initial requirements and the current needs of end users, usually by the customer.', 'p9'),
    c('load', 'Load testing', 'performance', null, 'The load is raised again and again until a time threshold is reached.', 'p3,p7', ['functional']),
    c('stress', 'Stress testing', 'performance', null, 'The system is pushed beyond normal or peak load to see how it recovers.', 'p3'),
    c('spike', 'Spike testing', 'performance', null, 'The number of users is raised suddenly by a very large amount to see if the system can sustain it.', 'p4,p7'),
    c('endurance', 'Endurance testing', 'performance', null, 'An expected load is run for a long time to look for problems such as memory leaks.', 'd1,p7,p6', ['functional']),
    c('volume', 'Volume testing', 'performance', null, null, 'p6', ['functional']),
    c('usability', 'Usability testing', 'other', null, null, 'p0', ['functional']),
    c('localization', 'Localization testing', 'other', null, null, 'p0', ['functional']),
    c('forward_compat', 'Forward compatibility testing', 'other', null, 'It verifies the application with newer, upcoming versions.', 'p5'),
    c('backward_compat', 'Backward compatibility testing', 'other', null, 'It verifies the application with older versions.', 'p5'),
  ],
};
