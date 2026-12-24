// Lecture Knowledge Base: SE3050, User Research and Synthesis.
// Every fact comes from the lecture-slide questions in content/ux.js (topic user_research_synthesis).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  method: { name: 'User research method', label: 'user research method', plural: 'user research methods', article: 'a' },
  w: { name: "One of the 5 W's", label: "5 W's of user research", plural: "the 5 W's of user research", article: 'one of the' },
  thematic: { name: 'Thematic analysis step', label: 'step of thematic analysis', plural: 'steps of thematic analysis', article: 'a' },
  empathy: { name: 'Empathy map quadrant', label: 'quadrant of an empathy map', plural: 'quadrants of an empathy map', article: 'a' },
  matrix: { name: 'Impact and Effort quadrant', label: 'quadrant of the Impact and Effort matrix', plural: 'quadrants of the Impact and Effort matrix', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'user_research_synthesis',
  module: 'SE3050',
  lectures: 'User research and synthesis',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['quick_wins', 'major_projects'],
  categories: cats,
  concepts: [
    c('card_sorting', 'Card sorting', 'method', null, 'Users organize items into groups, which helps to improve the information architecture.', 'p2'),
    c('ab_testing', 'A/B testing', 'method', null, 'It randomly assigns users to two designs and compares how they behave.', 'p3'),
    c('eye_tracking', 'Eye tracking', 'method', null, null, 'p2'),
    c('diary', 'Diary study', 'method', null, null, 'p2'),
    c('concept_testing', 'Concept testing', 'method', null, null, 'p3'),
    c('intercept', 'Intercept survey', 'method', null, null, 'p3'),
    c('participatory', 'Participatory design', 'method', null, null, 'p3'),
    c('who', 'Who', 'w', null, null, 'p6'),
    c('what', 'What', 'w', null, null, 'p6'),
    c('when', 'When', 'w', null, null, 'p6'),
    c('where', 'Where', 'w', null, null, 'p6'),
    c('why', 'Why', 'w', null, null, 'p6'),
    c('familiarization', 'Familiarization with the data', 'thematic', null, null, 'p7'),
    c('coding', 'Coding the data', 'thematic', null, null, 'p7'),
    c('reviewing', 'Reviewing the themes', 'thematic', null, null, 'p7'),
    c('says', 'Says', 'empathy', null, null, 'p8'),
    c('thinks', 'Thinks', 'empathy', null, null, 'p8'),
    c('does', 'Does', 'empathy', null, null, 'p8'),
    c('feels', 'Feels', 'empathy', null, null, 'p8'),
    c('quick_wins', 'Quick wins', 'matrix', null, 'They are high impact and low effort items, to do first.', 'p9'),
    c('major_projects', 'Major projects', 'matrix', null, 'They are high impact and high effort items, to plan.', 'p9'),
  ],
};
