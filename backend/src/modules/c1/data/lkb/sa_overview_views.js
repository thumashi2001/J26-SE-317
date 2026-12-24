// Lecture Knowledge Base: SE3030 Software Architecture, Overview, Activities and Views.
// Every fact comes from the lecture-slide questions in content/sa.js (topic sa_overview_views).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  part: { name: 'Part of the architecture definition', label: 'part of the architecture definition', plural: 'parts of the architecture definition', article: 'a' },
  strategy: { name: 'Design strategy', label: 'alternative design strategy', plural: 'alternative design strategies', article: 'an' },
  module: { name: 'Module structure', label: 'module structure', plural: 'module structures', article: 'a' },
  view: { name: '4+1 view', label: 'view of the 4+1 model', plural: 'views of the 4+1 model', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'sa_overview_views',
  module: 'SE3030',
  lectures: 'Architecture overview and views',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['decisions', 'principles', 'characteristics', 'layers'],
  categories: cats,
  concepts: [
    c('structure', 'Structure', 'part', 'style', 'It is the style of the system, such as microservices, and it says only how the system is organized.', 'p0,p1'),
    c('characteristics', 'Characteristics', 'part', null, null, 'p0'),
    c('decisions', 'Decisions', 'part', null, 'They set strict rules and constraints for the system.', 'p0,p2'),
    c('principles', 'Design principles', 'part', null, 'They are flexible guidelines.', 'p0,p2'),
    c('standard', 'Standard', 'strategy', null, null, 'p8'),
    c('cyclic', 'Cyclic', 'strategy', null, null, 'p8'),
    c('parallel', 'Parallel', 'strategy', null, null, 'p8'),
    c('adaptive', 'Adaptive', 'strategy', null, null, 'p8'),
    c('incremental', 'Incremental', 'strategy', null, null, 'p8'),
    c('decomposition', 'Decomposition', 'module', null, null, 'p9'),
    c('uses', 'Uses', 'module', null, null, 'p9'),
    c('layers', 'Layers', 'module', null, null, 'p9'),
    c('class', 'Class', 'module', null, 'It shows generalization and inheritance.', 'p9,d1'),
    c('logical', 'Logical', 'view', null, null, 'd0'),
    c('development', 'Development', 'view', null, null, 'd0'),
    c('process', 'Process', 'view', null, null, 'd0,p9'),
    c('physical', 'Physical', 'view', null, null, 'd0'),
  ],
};
