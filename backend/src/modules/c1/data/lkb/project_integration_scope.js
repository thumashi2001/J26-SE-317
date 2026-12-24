// Lecture Knowledge Base: SE3080, Project Integration and Scope Management.
// Every fact comes from the lecture-slide questions in content/spm.js (topic project_integration_scope).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  level: { name: 'Agile decomposition level', label: 'level of Agile decomposition', plural: 'levels of Agile decomposition', article: 'a' },
  execute: { name: 'Agile execution technique', label: 'technique used by Agile teams to direct and manage project work', plural: 'techniques used by Agile teams to direct and manage project work', article: 'a' },
  monitor: { name: 'Agile monitoring tool', label: 'tool used by Agile teams to monitor and control project work', plural: 'tools used by Agile teams to monitor and control project work', article: 'a' },
  scope: { name: 'Scope management process', label: 'process of Project Scope Management', plural: 'processes of Project Scope Management', article: 'a' },
  closing: { name: 'Agile closing activity', label: 'activity in closing an Agile project', plural: 'activities in closing an Agile project', article: 'an' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'project_integration_scope',
  module: 'SE3080',
  lectures: 'Project integration and scope management',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['daily_standups', 'retrospectives', 'burn_charts', 'cfd'],
  categories: cats,
  concepts: [
    c('epic', 'Epic', 'level', null, null, 'p4'),
    c('feature', 'Feature', 'level', null, null, 'p4'),
    c('story', 'Story', 'level', null, null, 'p4'),
    c('task', 'Task', 'level', null, null, 'p4'),
    c('daily_standups', 'Daily stand-ups', 'execute', null, null, 'p6'),
    c('sprint_planning', 'Sprint planning', 'execute', null, null, 'p6'),
    c('retrospectives', 'Retrospectives', 'execute', null, null, 'p6'),
    c('backlog_grooming', 'Backlog grooming', 'execute', null, null, 'p6'),
    c('burn_charts', 'Burndown or burnup charts', 'monitor', null, null, 'p7'),
    c('cfd', 'Cumulative flow diagrams', 'monitor', null, null, 'p7'),
    c('velocity', 'Team velocity', 'monitor', null, null, 'p7'),
    c('collect_req', 'Collect Requirements', 'scope', null, null, 'p8'),
    c('define_scope', 'Define Scope', 'scope', null, null, 'p8'),
    c('validate_scope', 'Validate Scope', 'scope', null, null, 'p8'),
    c('final_retro', 'Holding a final retrospective', 'closing', null, null, 'p9'),
    c('release', 'Releasing the product', 'closing', null, null, 'p9'),
    c('share_knowledge', 'Sharing knowledge with others', 'closing', null, null, 'p9'),
  ],
};
