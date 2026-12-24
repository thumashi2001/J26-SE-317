// Lecture Knowledge Base: SEPQM, Testing Basics and Black Box Test Design.
// Every fact comes from the lecture-slide questions in content/sepqm.js (topic qm_testing_basics).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  technique: { name: 'Black box test design technique', label: 'black box test design technique', plural: 'black box test design techniques', article: 'a' },
  principle: { name: 'Testing principle', label: 'testing principle', plural: 'testing principles', article: 'a' },
  quality: { name: 'View of quality', label: 'definition of software quality', plural: 'definitions of software quality', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'qm_testing_basics',
  module: 'SEPQM',
  lectures: 'Testing basics',
  nounAny: 'one',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('ep', 'Equivalence partitioning', 'technique', null, 'It is a black box method that tests one value from each partition.', 'p7,p3'),
    c('bva', 'Boundary value analysis', 'technique', null, 'It extends equivalence partitioning and tests the exact boundary value, one less and one more.', 'p8,p4'),
    c('decision_table', 'Decision table', 'technique', null, 'Every combination of condition values is one rule.', 'p5'),
    c('early', 'Early testing', 'principle', null, 'It saves time and cost.', 'p9'),
    c('exhaustive', 'Exhaustive testing is impossible', 'principle', null, null, 'p9'),
    c('clustering', 'Defect clustering', 'principle', null, 'Defects tend to cluster in some areas.', 'p9'),
    c('presence', 'Testing shows presence of defects', 'principle', null, 'Passing tests cannot prove that no defects remain.', 'p2'),
    c('fit_for_use', 'Fit for use', 'quality', null, 'It is the customer view of quality, from Juran and Deming.', 'p0'),
    c('conformance', 'Conformance to requirements', 'quality', null, "It is Crosby's definition of quality.", 'p0'),
  ],
};
