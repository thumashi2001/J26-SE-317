// Lecture Knowledge Base: SE3040, Framework selection.
// Every fact comes from the lecture-slide questions in the bank for topic af_framework_selection.
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'af_framework_selection',
  module: 'SE3040',
  lectures: 'Framework selection',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['requirements'],
  categories: {
    backend: { name: 'Backend framework', label: 'backend framework', plural: 'backend frameworks', article: 'a' },
    frontend: { name: 'Frontend framework', label: 'frontend framework', plural: 'frontend frameworks', article: 'a' },
    migration: { name: 'Migration approach', label: 'migration approach', plural: 'migration approaches', article: 'a' },
    step: { name: 'Selection step', label: 'step of the framework selection process', plural: 'steps of the framework selection process', article: 'a' },
    team: { name: 'Team consideration', label: 'team consideration', plural: 'team considerations', article: 'a' },
  },
  concepts: [
    c('nest', 'Nest.js', 'backend', null, 'It is opinionated and inspired by Angular, so it is good for large teams.', 'p1'),
    c('express', 'Express.js', 'backend', null, 'It is minimalist.', 'p1'),
    c('fastify', 'Fastify', 'backend', null, null, 'p1'),
    c('flask', 'Flask', 'backend', null, 'It is a Python framework.', 'p1'),
    c('django', 'Django', 'backend', null, 'It is batteries-included, with an admin interface, an ORM and built-in authentication.', 'd0'),
    c('fastapi', 'FastAPI', 'backend', null, null, 'd0'),
    c('angular', 'Angular', 'frontend', null, 'It has a steeper learning curve.', 'p2'),
    c('vue', 'Vue.js', 'frontend', null, 'It offers a gentle learning curve and gradual migration.', 'p2'),
    c('svelte', 'Svelte', 'frontend', null, null, 'p2'),
    c('solid', 'Solid.js', 'frontend', null, null, 'p2'),
    c('strangler', 'Strangler Fig pattern', 'migration', null, 'The old system is replaced step by step while both run in parallel, and rollback is possible.', 'p5'),
    c('bigbang', 'Big Bang rewrite', 'migration', null, 'The whole system is rewritten in the new framework, with higher risk and a feature freeze.', 'p5,p8'),
    c('hybrid', 'Hybrid approach', 'migration', null, null, 'p5'),
    c('freeze', 'Feature freeze approach', 'migration', null, null, 'p5'),
    c('requirements', 'Requirements', 'step', null, null, 'p3'),
    c('screening', 'Screening', 'step', null, null, 'p3'),
    c('evaluation', 'Evaluation', 'step', null, null, 'p3'),
    c('poc', 'Proof of concept', 'step', null, null, 'p3'),
    c('decision', 'Decision', 'step', null, null, 'p3'),
    c('expertise', 'Existing expertise', 'team', null, null, 'p6'),
    c('size', 'Team size and structure', 'team', null, null, 'p6'),
    c('hiring', 'Hiring and talent pool', 'team', null, null, 'p6'),
  ],
};
