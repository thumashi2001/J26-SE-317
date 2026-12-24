// Lecture Knowledge Base: SE3060, File Organization and Indexing.
// Every fact comes from the lecture-slide questions in content/ds.js (topic file_organization_indexing).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  file: { name: 'File organization', label: 'file organization', plural: 'file organizations', article: 'a' },
  index: { name: 'Kind of index', label: 'kind of index', plural: 'kinds of index', article: 'a' },
  alt: { name: 'Alternative for data entries', label: 'alternative for data entries in an index', plural: 'alternatives for data entries in an index', article: 'an' },
  hashing: { name: 'Hashing scheme', label: 'hashing scheme', plural: 'hashing schemes', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'file_organization_indexing',
  module: 'SE3060',
  lectures: 'File organization and indexing',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('heap', 'Heap file', 'file', null, 'A record is inserted at the end of the file.', 'p0'),
    c('sorted', 'Sorted file', 'file', null, null, 'p0'),
    c('hashed', 'Hashed file', 'file', null, null, 'p0'),
    c('clustered', 'Clustered index', 'index', null, 'A table can have at most one, because data records can be sorted in only one way.', 'p2'),
    c('hash_index', 'Hash-based index', 'index', null, 'It works best for equality selections and cannot support range searches.', 'p7'),
    c('bplus', 'B+ tree index', 'index', null, 'It is height-balanced and supports both equality and range searches.', 'p8'),
    c('alt1', 'Alt. 1', 'alt', null, 'The data entry is the data record itself.', 'p9'),
    c('alt2', 'Alt. 2', 'alt', null, 'The data entry is a key and one rid.', 'p9'),
    c('alt3', 'Alt. 3', 'alt', null, null, 'p9'),
    c('static_hash', 'Static hashing', 'hashing', null, 'It can build long overflow chains.', 'p7'),
    c('extendible', 'Extendible hashing', 'hashing', null, 'When a bucket whose local depth equals the global depth overflows, the directory doubles and only that bucket splits.', 'p5'),
  ],
};
