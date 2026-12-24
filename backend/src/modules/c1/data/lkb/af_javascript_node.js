// Lecture Knowledge Base: SE3040, JavaScript and Node.js.
// Every fact comes from the lecture-slide questions in the bank for topic af_javascript_node.
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'af_javascript_node',
  module: 'SE3040',
  lectures: 'JavaScript and Node.js',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['deps', 'devdeps'],
  categories: {
    events: { name: 'Event-driven component', label: 'component of the event-driven model', plural: 'components of the event-driven model', article: 'a' },
    async: { name: 'Asynchronous concept', label: 'asynchronous programming concept', plural: 'asynchronous programming concepts', article: 'an' },
    pkg: { name: 'package.json section', label: 'package.json section', plural: 'package.json sections', article: 'a' },
    modben: { name: 'Benefit of modules', label: 'benefit of using modules in Node.js', plural: 'benefits of using modules in Node.js', article: 'a' },
  },
  concepts: [
    c('emitter', 'Event emitter', 'events', null, 'It raises events.', 'p6'),
    c('listener', 'Event listener', 'events', null, 'It waits for events.', 'p6'),
    c('callback', 'Callback function', 'events', null, 'It handles the event.', 'p6'),
    c('promise', 'Promise', 'async', null, 'It is the eventual result or failure of an async task.', 'p1'),
    c('await', 'await', 'async', null, 'It can only be used inside async functions.', 'd0'),
    c('hell', 'Callback hell', 'async', null, 'Deeply nested callbacks for a series of async tasks.', 'd1'),
    c('nonblocking', 'Non-blocking I/O', 'async', null, 'Slow tasks do not stop other code.', 'p0'),
    c('deps', 'dependencies', 'pkg', null, 'They are needed at runtime, for example express.', 'p4'),
    c('devdeps', 'devDependencies', 'pkg', null, 'They are only for development, for example jest.', 'p4'),
    c('reuse', 'Reusability', 'modben', null, null, 'p8'),
    c('scope', 'Separate scope', 'modben', null, null, 'p8'),
    c('maint', 'Maintainability', 'modben', null, null, 'p8'),
  ],
};
