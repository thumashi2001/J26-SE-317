// Lecture Knowledge Base: SE3080, Communication and Stakeholder Management.
// Every fact comes from the lecture-slide questions in content/spm.js (topic communication_stakeholders).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  radiator: { name: 'Information radiator', label: 'information radiator used in Agile communication', plural: 'information radiators used in Agile communication', article: 'an' },
  identify: { name: 'Identify Stakeholders element', label: 'input, technique or output of Identify Stakeholders', plural: 'inputs, techniques and outputs of Identify Stakeholders', article: 'an' },
  loop: { name: 'Agile feedback loop', label: 'feedback loop used in Agile projects', plural: 'feedback loops used in Agile projects', article: 'a' },
  agile_sm: { name: 'Agile stakeholder management trait', label: 'description of Agile stakeholder management', plural: 'descriptions of Agile stakeholder management', article: 'a' },
  process: { name: 'Communication management process', label: 'process of Project Communication Management', plural: 'processes of Project Communication Management', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'communication_stakeholders',
  module: 'SE3080',
  lectures: 'Communication and stakeholder management',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['kanban', 'burndown', 'cfd', 'code_reviews'],
  categories: cats,
  concepts: [
    c('kanban', 'Kanban boards', 'radiator', null, null, 'p6'),
    c('burndown', 'Burndown charts', 'radiator', null, null, 'p6'),
    c('cfd', 'Cumulative flow diagrams', 'radiator', null, null, 'p6'),
    c('register', 'Stakeholder register', 'identify', null, 'It is the output.', 'p7'),
    c('grid', 'Power-Interest Grid', 'identify', null, 'It is a technique that maps stakeholders by power and interest.', 'p7,p3'),
    c('charter', 'Project charter', 'identify', null, 'It is an input.', 'p7'),
    c('daily_scrum', 'Daily Scrum', 'loop', null, null, 'p9'),
    c('code_reviews', 'Code reviews', 'loop', null, null, 'p9'),
    c('tdd', 'Test-Driven Development', 'loop', null, null, 'p9'),
    c('collab', 'Continuous collaboration through reviews', 'agile_sm', null, null, 'p8'),
    c('transparency', 'High transparency through boards and demos', 'agile_sm', null, null, 'p8'),
    c('ownership', 'Shared ownership of decisions', 'agile_sm', null, null, 'p8'),
    c('plan_comm', 'Plan Communications Management', 'process', null, null, 'p2'),
    c('manage_comm', 'Manage Communications', 'process', null, null, 'p2'),
    c('monitor_comm', 'Monitor Communications', 'process', null, null, 'p2'),
  ],
};
