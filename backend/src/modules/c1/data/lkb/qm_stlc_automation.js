// Lecture Knowledge Base: SEPQM, Software Testing Life Cycle (STLC) and Test Automation.
// Every fact comes from the lecture-slide questions in content/sepqm.js (topic qm_stlc_automation).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  phase: { name: 'STLC phase', label: 'phase of the STLC', plural: 'phases of the STLC', article: 'a' },
  framework: { name: 'Automation framework', label: 'test automation framework', plural: 'test automation frameworks', article: 'a' },
  artifact: { name: 'Test artifact', label: 'test artifact', plural: 'test artifacts', article: 'a' },
  flaky: { name: 'Cause of flaky tests', label: 'common cause of flaky tests', plural: 'common causes of flaky tests', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'qm_stlc_automation',
  module: 'SEPQM',
  lectures: 'STLC and test automation',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('req_analysis', 'Requirement analysis', 'phase', null, null, 'p0'),
    c('test_planning', 'Test planning', 'phase', null, 'It defines the test scope and estimates effort and resources.', 'p0,p3'),
    c('case_dev', 'Test case development', 'phase', null, null, 'p0'),
    c('env_setup', 'Test environment setup', 'phase', null, null, 'p3'),
    c('execution', 'Test execution', 'phase', null, 'It runs tests, logs defects, retests after fixes and updates results.', 'p3,p6'),
    c('closure', 'Test cycle closure', 'phase', null, 'It produces the test summary report, test metrics and the lessons learned document.', 'p3'),
    c('linear', 'Linear scripting framework', 'framework', null, 'It records browser actions and plays them back, as in Selenium IDE. It is simple but hard to maintain.', 'p5,d0'),
    c('modular', 'Modular testing framework', 'framework', null, null, 'p5'),
    c('data_driven', 'Data-driven framework', 'framework', null, 'It keeps test data in external files, such as Excel or CSV, apart from the script logic.', 'p5,d1'),
    c('keyword', 'Keyword-driven framework', 'framework', null, null, 'p5'),
    c('hybrid', 'Hybrid framework', 'framework', null, 'It combines two or more approaches.', 'd0,d1'),
    c('scenario', 'Test scenario', 'artifact', null, 'It is a high level idea of what needs to be tested, such as verifying a valid login.', 'p2'),
    c('test_case', 'Test case', 'artifact', null, 'It adds detailed steps and expected results to a test scenario.', 'p2'),
    c('test_script', 'Test script', 'artifact', null, null, 'p2'),
    c('test_data', 'Test data', 'artifact', null, null, 'p2'),
    c('timing', 'Timing and async waits', 'flaky', null, null, 'p8'),
    c('slow_net', 'Slow network or API responses', 'flaky', null, null, 'p8'),
    c('third_party', 'A third-party API that is down', 'flaky', null, null, 'p8'),
  ],
};
