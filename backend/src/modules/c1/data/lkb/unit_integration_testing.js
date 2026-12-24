// Lecture Knowledge Base: SE3070, Unit and Integration Testing.
// Every fact comes from the lecture-slide questions in content/csse.js (topic unit_integration_testing).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  junit: { name: 'JUnit annotation', label: 'JUnit annotation', plural: 'JUnit annotations', article: 'a' },
  assertion: { name: 'JUnit assertion', label: 'JUnit assertion', plural: 'JUnit assertions', article: 'a' },
  approach: { name: 'Integration testing approach', label: 'integration testing approach', plural: 'integration testing approaches', article: 'an' },
  check: { name: 'Thing a unit test should check', label: 'thing that unit tests should check', plural: 'things that unit tests should check', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'unit_integration_testing',
  module: 'SE3070',
  lectures: 'Unit and integration testing',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('before_all', '@BeforeAll', 'junit', null, 'It runs once before all the tests in a class.', 'p2'),
    c('before_each', '@BeforeEach', 'junit', null, 'It runs before every test.', 'p2'),
    c('test', '@Test', 'junit', null, null, 'p2'),
    c('after_all', '@AfterAll', 'junit', null, null, 'p2'),
    c('assert_throws', 'assertThrows', 'assertion', null, 'It checks that the code throws an exception.', 'p3'),
    c('assert_null', 'assertNull', 'assertion', null, null, 'p3'),
    c('assert_false', 'assertFalse', 'assertion', null, null, 'p3'),
    c('assert_equals', 'assertEquals', 'assertion', null, null, 'p3'),
    c('top_down', 'Top-down', 'approach', null, 'It needs stubs, which replace the lower modules.', 'p5'),
    c('bottom_up', 'Bottom-up', 'approach', null, 'It needs drivers and no stubs, and the user interface is tested last.', 'p5,p8'),
    c('big_bang', 'Big-bang', 'approach', null, 'All components are merged at once, so it is hard to find the cause of a failure.', 'd1'),
    c('boundary', 'Boundary values such as zero and null', 'check', null, null, 'p6'),
    c('invalid', 'Invalid inputs that should cause exceptions', 'check', null, null, 'p6'),
    c('equiv', 'One value from each equivalence class', 'check', null, null, 'p6'),
  ],
};
