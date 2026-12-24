// Lecture Knowledge Base: SE3040, REST APIs and Express.js.
// Every fact comes from the lecture-slide questions in the bank for topic af_rest_express.
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'af_rest_express',
  module: 'SE3040',
  lectures: 'REST APIs and Express.js',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: {
    tier: { name: 'Tier of 3-tier architecture', label: 'tier of the 3-tier architecture', plural: 'tiers of the 3-tier architecture', article: 'a' },
    mvc: { name: 'MVC role', label: 'role in MVC', plural: 'roles in MVC', article: 'a' },
    method: { name: 'HTTP method', label: 'HTTP method', plural: 'HTTP methods', article: 'an' },
    status: { name: 'HTTP status code', label: 'HTTP status code', plural: 'HTTP status codes', article: 'an' },
  },
  concepts: [
    c('pres', 'Presentation tier', 'tier', null, 'It draws the interface.', 'p0'),
    c('app', 'Application tier', 'tier', null, 'It sits between the frontend and the database, and Express works here.', 'p0'),
    c('data', 'Data tier', 'tier', null, 'It stores the records.', 'p0'),
    c('model', 'Model', 'mvc', null, 'In Express it maps to JavaScript classes.', 'p1'),
    c('view', 'View', 'mvc', null, 'In Express it maps to res.json().', 'p1'),
    c('controller', 'Controller', 'mvc', null, 'In Express it maps to express.Router().', 'p1'),
    c('get', 'GET', 'method', null, 'It reads a resource.', 'p2'),
    c('post', 'POST', 'method', null, 'It creates a new resource.', 'p2'),
    c('put', 'PUT', 'method', null, 'It updates the whole record.', 'p2,p4'),
    c('patch', 'PATCH', 'method', null, 'It makes a partial update.', 'p4'),
    c('delete', 'DELETE', 'method', null, 'It removes a resource.', 'p2'),
    c('s404', '404 Not Found', 'status', null, 'It is a client error for a missing resource.', 'p3'),
    c('s201', '201 Created', 'status', null, 'It tells the client that a new resource now exists.', 'd2'),
    c('s500', '500 Internal Server Error', 'status', null, 'It is for server failures.', 'p3'),
    c('s200', '200 OK', 'status', null, null, 'p3'),
  ],
};
