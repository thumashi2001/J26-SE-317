// Lecture Knowledge Base: SE3060, NoSQL and Big Data.
// Every fact comes from the lecture-slide questions in content/ds.js (topic nosql_big_data).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  nosql: { name: 'NoSQL database type', label: 'type of NoSQL database', plural: 'types of NoSQL database', article: 'a' },
  cap: { name: 'CAP property', label: 'property of the CAP theorem', plural: 'properties of the CAP theorem', article: 'a' },
  phase: { name: 'MapReduce phase', label: 'phase of a MapReduce job', plural: 'phases of a MapReduce job', article: 'a' },
  module: { name: 'Hadoop core module', label: 'core module of Hadoop', plural: 'core modules of Hadoop', article: 'a' },
  node: { name: 'Hadoop node', label: 'node in a Hadoop cluster', plural: 'nodes in a Hadoop cluster', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'nosql_big_data',
  module: 'SE3060',
  lectures: 'NoSQL and big data',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('kv', 'Key-value store', 'nosql', null, null, 'p6'),
    c('doc', 'Document store', 'nosql', null, null, 'p6'),
    c('colfam', 'Column-family store', 'nosql', null, null, 'p6'),
    c('graph', 'Graph database', 'nosql', null, 'It suits highly connected data, such as friends and purchases for a recommendation engine.', 'p5'),
    c('consistency', 'Consistency', 'cap', null, 'All clients see the same data after an update.', 'p2'),
    c('availability', 'Availability', 'cap', null, 'The system is always on and answers every request.', 'p2'),
    c('partition', 'Partition tolerance', 'cap', null, null, 'p2'),
    c('splits', 'Input splits', 'phase', null, null, 'p0'),
    c('mapping', 'Mapping', 'phase', null, null, 'p0'),
    c('shuffling', 'Shuffling', 'phase', null, null, 'p0'),
    c('reducing', 'Reducing', 'phase', null, null, 'p0'),
    c('hdfs', 'HDFS', 'module', null, null, 'p9'),
    c('yarn', 'YARN', 'module', null, null, 'p9'),
    c('mapreduce', 'MapReduce', 'module', null, null, 'p9'),
    c('name_node', 'Name Node', 'node', null, 'It keeps the information about where the files are located in HDFS.', 'd2'),
    c('data_node', 'Data Node', 'node', null, 'It stores the data itself.', 'd2'),
    c('task_tracker', 'Task Tracker', 'node', null, null, 'd2'),
    c('job_tracker', 'Job Tracker', 'node', null, null, 'd2'),
  ],
};
