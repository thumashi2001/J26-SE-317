// Lecture Knowledge Base: SE3070, Debugging, Profiling and Configuration Management.
// Every fact comes from the lecture-slide questions in content/csse.js (topic debugging_profiling_config).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  debug: { name: 'Debugging technique', label: 'debugging technique', plural: 'debugging techniques', article: 'a' },
  profiling: { name: 'Type of profiling', label: 'type of profiling', plural: 'types of profiling', article: 'a' },
  cm: { name: 'Configuration management activity', label: 'activity of configuration management', plural: 'activities of configuration management', article: 'an' },
  tool: { name: 'Build and CI tool', label: 'tool for building and continuous integration', plural: 'tools for building and continuous integration', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'debugging_profiling_config',
  module: 'SE3070',
  lectures: 'Debugging, profiling and configuration',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('interactive', 'Interactive debugging', 'debug', null, null, 'p6'),
    c('print', 'Print or trace debugging', 'debug', null, null, 'p6'),
    c('remote', 'Remote debugging', 'debug', null, 'It fits a bug that appears only on the production server and not on the developer machine.', 'p3'),
    c('postmortem', 'Post-mortem debugging', 'debug', null, 'It investigates past issues using error logs, memory dumps and crash logs.', 'p2,p6'),
    c('event', 'Event based profiling', 'profiling', null, null, 'p7'),
    c('statistical', 'Statistical profiling', 'profiling', null, 'It is also called sampling.', 'p7'),
    c('instr', 'Instrumentation profiling', 'profiling', null, null, 'p7'),
    c('version_mgmt', 'Version management', 'cm', null, null, 'p8'),
    c('system_building', 'System building', 'cm', null, null, 'p8'),
    c('release_mgmt', 'Release management', 'cm', null, null, 'p8'),
    c('change_mgmt', 'Change management', 'cm', null, null, 'p8'),
    c('jenkins', 'Jenkins', 'tool', null, 'It is a continuous integration tool.', 'd2'),
    c('maven', 'Maven', 'tool', null, 'It is a build tool.', 'd2'),
    c('nexus', 'Nexus', 'tool', null, null, 'd2'),
    c('artifactory', 'Artifactory', 'tool', null, null, 'd2'),
  ],
};
