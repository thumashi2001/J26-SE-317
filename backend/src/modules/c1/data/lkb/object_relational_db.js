// Lecture Knowledge Base: SE3060, Object-Relational Databases (Oracle).
// Every fact comes from the lecture-slide questions in content/ds.js (topic object_relational_db).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  collection: { name: 'Oracle collection type', label: 'collection type in Oracle', plural: 'collection types in Oracle', article: 'a' },
  method: { name: 'Comparison method', label: 'comparison method for object types', plural: 'comparison methods for object types', article: 'a' },
  section: { name: 'PL/SQL block section', label: 'section of a PL/SQL block', plural: 'sections of a PL/SQL block', article: 'a' },
  step: { name: 'Explicit cursor step', label: 'step for using an explicit cursor', plural: 'steps for using an explicit cursor', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'object_relational_db',
  module: 'SE3060',
  lectures: 'Object-relational databases',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('varray', 'VARRAY', 'collection', null, 'It needs a maximum size when it is declared.', 'p6'),
    c('nested', 'Nested table', 'collection', null, 'It is created with AS TABLE OF a type.', 'p6'),
    c('map', 'Map method', 'method', null, 'It maps all objects to scalars first, so it is more efficient to sort and group a very large number of objects.', 'p3,d1'),
    c('order', 'Order method', 'method', null, null, 'p3,d1'),
    c('declaration', 'Declaration section', 'section', null, 'It is optional.', 'p8'),
    c('execution', 'Execution section', 'section', null, 'It starts with BEGIN and is mandatory.', 'p8'),
    c('exception', 'Exception section', 'section', null, null, 'p8'),
    c('declare', 'DECLARE', 'step', null, null, 'p5'),
    c('open', 'OPEN', 'step', null, null, 'p5'),
    c('fetch', 'FETCH', 'step', null, null, 'p5'),
    c('close', 'CLOSE', 'step', null, null, 'p5'),
  ],
};
