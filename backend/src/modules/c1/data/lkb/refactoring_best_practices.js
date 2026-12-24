// Lecture Knowledge Base: SE3070, Refactoring and Best Practices.
// Every fact comes from the lecture-slide questions in content/csse.js (topic refactoring_best_practices).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  technique: { name: 'Refactoring technique', label: 'refactoring technique', plural: 'refactoring techniques', article: 'a' },
  smell: { name: 'Code smell', label: 'code smell', plural: 'code smells', article: 'a' },
  standard: { name: 'Coding standard', label: 'part of good coding standards', plural: 'parts of good coding standards', article: 'a' },
  practice: { name: 'Implementation best practice', label: 'best practice for implementation', plural: 'best practices for implementation', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'refactoring_best_practices',
  module: 'SE3070',
  lectures: 'Refactoring and best practices',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['switch_chains', 'magic_numbers'],
  categories: cats,
  concepts: [
    c('extract_class', 'Extract Class', 'technique', null, 'It is used to fix a Large Class.', 'p2,d2'),
    c('extract_method', 'Extract Method', 'technique', null, 'It is used to fix a Long Method.', 'p2,d2'),
    c('param_object', 'Introduce Parameter Object', 'technique', null, 'It replaces a repeating group of parameters with one object.', 'p2,d2'),
    c('named_const', 'Replace Magic Numbers with Constants', 'technique', null, null, 'd2'),
    c('large_class', 'Large Class', 'smell', null, null, 'p2'),
    c('long_method', 'Long Method', 'smell', null, null, 'p2'),
    c('switch_chains', 'Switch Chains', 'smell', null, null, 'p2'),
    c('magic_numbers', 'Magic numbers', 'smell', null, null, 'p3'),
    c('naming', 'Consistent naming conventions', 'standard', null, null, 'p7'),
    c('formatting', 'Consistent formatting', 'standard', null, null, 'p7'),
    c('why_comments', 'Comments that explain why', 'standard', null, null, 'p7'),
    c('constants', 'Use constants and configuration files', 'practice', null, null, 'p8'),
    c('deprecated', 'Avoid deprecated APIs', 'practice', null, null, 'p8'),
    c('logging', 'Log with levels and context', 'practice', null, null, 'p8,d1'),
  ],
};
