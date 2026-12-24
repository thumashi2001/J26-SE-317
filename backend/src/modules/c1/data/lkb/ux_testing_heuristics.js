// Lecture Knowledge Base: SE3050, UX Testing and Heuristics.
// Every fact comes from the lecture-slide questions in content/ux.js (topic ux_testing_heuristics).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  heuristic: { name: 'Usability heuristic', label: 'usability heuristic', plural: 'usability heuristics', article: 'a' },
  evaluation: { name: 'Type of evaluation', label: 'type of evaluation', plural: 'types of evaluation', article: 'a' },
  atype: { name: 'Type of UX analytics', label: 'type of UX analytics', plural: 'types of UX analytics', article: 'a' },
  tool: { name: 'UX analytics tool', label: 'type of UX analytics tool', plural: 'types of UX analytics tool', article: 'a' },
  objective: { name: 'Objective UX data', label: 'example of objective UX data', plural: 'examples of objective UX data', article: 'an' },
  subjective: { name: 'Subjective UX data', label: 'example of subjective UX data', plural: 'examples of subjective UX data', article: 'an' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'ux_testing_heuristics',
  module: 'SE3050',
  lectures: 'UX testing and heuristics',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('error_prevention', 'Error prevention', 'heuristic', null, 'It removes or grays out illegal choices.', 'p5,d1'),
    c('visibility', 'Visibility of system status', 'heuristic', null, null, 'p5,d1'),
    c('recognition', 'Recognition rather than recall', 'heuristic', null, null, 'p5'),
    c('consistency', 'Consistency and standards', 'heuristic', null, null, 'd1'),
    c('help_docs', 'Help and documentation', 'heuristic', null, null, 'd1'),
    c('aesthetic', 'Aesthetic and minimalist design', 'heuristic', null, null, 'p3'),
    c('flexibility', 'Flexibility and efficiency of use', 'heuristic', null, null, 'p3'),
    c('recover', 'Help users recognize, diagnose and recover from errors', 'heuristic', null, null, 'p3'),
    c('formative', 'Formative evaluation', 'evaluation', null, 'It is mainly diagnostic, and it finds and fixes problems early in design.', 'p0,p1'),
    c('summative', 'Summative evaluation', 'evaluation', null, 'It answers the go or no-go question about whether a product is good enough to launch.', 'p1'),
    c('descriptive', 'Descriptive', 'atype', null, null, 'p7'),
    c('diagnostic', 'Diagnostic', 'atype', null, null, 'p7'),
    c('predictive', 'Predictive', 'atype', null, null, 'p7'),
    c('prescriptive', 'Prescriptive', 'atype', null, null, 'p7'),
    c('funnel', 'Funnel analytics', 'tool', null, 'It shows where users drop out.', 'p8'),
    c('heatmap', 'Heatmap analytics', 'tool', null, 'It shows click activity.', 'p8'),
    c('session', 'Session recording', 'tool', null, null, 'p8'),
    c('task_time', 'Time to complete a task', 'objective', null, null, 'p6'),
    c('errors_count', 'Number of errors made', 'objective', null, null, 'p6'),
    c('opinion', "A user's opinion about the design", 'subjective', null, null, 'p6'),
    c('joy', 'A rating of joy of use', 'subjective', null, null, 'p6'),
  ],
};
