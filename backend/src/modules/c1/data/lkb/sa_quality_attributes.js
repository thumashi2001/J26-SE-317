// Lecture Knowledge Base: SE3030 Software Architecture, Quality Attributes and Scenarios.
// Every fact comes from the lecture-slide questions in content/sa.js (topic sa_quality_attributes).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  scenario: { name: 'Scenario part', label: 'part of a quality attribute scenario', plural: 'parts of a quality attribute scenario', article: 'a' },
  security: { name: 'Security characteristic', label: 'characteristic of security', plural: 'characteristics of security', article: 'a' },
  scaling: { name: 'Type of scalability', label: 'type of scalability', plural: 'types of scalability', article: 'a' },
  interop: { name: 'Type of interoperability', label: 'type of interoperability', plural: 'types of interoperability', article: 'a' },
  perf: { name: 'Performance measure', label: 'performance measure', plural: 'performance measures', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'sa_quality_attributes',
  module: 'SE3030',
  lectures: 'Quality attributes',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('source', 'Source', 'scenario', null, 'It is the originator of the event, such as a user or a system.', 'd1'),
    c('stimulus', 'Stimulus', 'scenario', null, null, 'p7'),
    c('environment', 'Environment', 'scenario', null, 'It is the external condition when the requirement must be met.', 'p7,d0'),
    c('artifact', 'Artifact', 'scenario', null, 'It is the part of the system that the requirement applies to.', 'd1'),
    c('response', 'Response', 'scenario', null, null, 'p7'),
    c('response_measure', 'Response measure', 'scenario', null, 'It is the metric that quantifies the quality.', 'p7,d0'),
    c('nonrepudiation', 'Nonrepudiation', 'security', null, null, 'p6'),
    c('confidentiality', 'Confidentiality', 'security', null, null, 'p6'),
    c('integrity', 'Integrity', 'security', null, null, 'p6'),
    c('assurance', 'Assurance', 'security', null, null, 'p6'),
    c('auditing', 'Auditing', 'security', null, null, 'p6'),
    c('vertical', 'Vertical scalability', 'scaling', null, 'It means upgrading the hardware, such as the CPU, of the same server.', 'p5'),
    c('horizontal', 'Horizontal scalability', 'scaling', null, 'It means adding more servers to share the work.', 'p5'),
    c('syntactic', 'Syntactic interoperability', 'interop', null, 'Systems communicate using agreed data formats and protocols.', 'p4'),
    c('semantic', 'Semantic interoperability', 'interop', null, 'Systems interpret the exchanged information correctly.', 'p4'),
    c('latency', 'Latency', 'perf', null, 'It is the time taken to respond to one event.', 'p3'),
    c('throughput', 'Throughput', 'perf', null, 'It is the number of events in a given time.', 'p3'),
  ],
};
