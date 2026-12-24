// Lecture Knowledge Base: SE3040, NoSQL and MongoDB.
// Every fact comes from the lecture-slide questions in the bank for topic af_mongodb.
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'af_mongodb',
  module: 'SE3040',
  lectures: 'NoSQL and MongoDB',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: {
    nosql: { name: 'NoSQL type', label: 'type of NoSQL database', plural: 'types of NoSQL database', article: 'a' },
    product: { name: 'Database product', label: 'database product', plural: 'database products', article: 'a' },
    cap: { name: 'CAP property', label: 'property of the CAP theorem', plural: 'properties of the CAP theorem', article: 'a' },
    level: { name: 'MongoDB level', label: 'level of data in MongoDB', plural: 'levels of data in MongoDB', article: 'a' },
    command: { name: 'MongoDB command', label: 'MongoDB command', plural: 'MongoDB commands', article: 'a' },
  },
  concepts: [
    c('kv', 'Key-value store', 'nosql', null, 'It gives very fast reads and writes using a unique key, so it suits caching and session management.', 'p2'),
    c('graph', 'Graph database', 'nosql', null, 'It stores nodes and edges, so it suits highly connected data.', 'p3'),
    c('docdb', 'Document database', 'nosql', null, null, 'p2'),
    c('colfam', 'Column family store', 'nosql', null, null, 'p2'),
    c('redis', 'Redis', 'product', null, 'It is a key-value store.', 'p7,p2'),
    c('neo4j', 'Neo4j', 'product', null, 'It is a graph database.', 'p7'),
    c('cassandra', 'Cassandra', 'product', null, 'It is a column family store.', 'p7'),
    c('mongodb', 'MongoDB', 'product', null, 'It is a document database.', 'p7'),
    c('consistency', 'Consistency', 'cap', null, null, 'p9'),
    c('availability', 'Availability', 'cap', null, null, 'p9'),
    c('partition', 'Partition tolerance', 'cap', null, null, 'p9'),
    c('collection', 'Collection', 'level', null, 'It is a group of related documents, like a table.', 'p5'),
    c('document', 'Document', 'level', null, 'It is like a record.', 'p5'),
    c('field', 'Field', 'level', null, null, 'p5'),
    c('updateone', 'updateOne', 'command', null, 'It changes an existing document, using $set.', 'd0'),
    c('insertone', 'insertOne', 'command', null, 'It adds a new document.', 'd0'),
    c('find', 'find', 'command', null, null, 'd0'),
    c('deleteone', 'deleteOne', 'command', null, null, 'd0'),
  ],
};
