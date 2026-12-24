// Lecture Knowledge Base: SE3070, Interaction Design and Functional Design.
// Every fact comes from the lecture-slide questions in content/csse.js (topic interaction_functional_design).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  relation: { name: 'UML class relationship', label: 'relationship in a UML class diagram', plural: 'relationships in a UML class diagram', article: 'a' },
  analyze: { name: 'Tool to analyze a problem', label: 'tool to analyze a problem in interaction design', plural: 'tools to analyze a problem in interaction design', article: 'a' },
  design: { name: 'Tool to design a solution', label: 'tool to design a solution in interaction design', plural: 'tools to design a solution in interaction design', article: 'a' },
  template: { name: 'Use case scenario template part', label: 'part of the use case scenario template', plural: 'parts of the use case scenario template', article: 'a' },
  persona: { name: 'Persona content', label: 'thing captured in a persona', plural: 'things captured in a persona', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'interaction_functional_design',
  module: 'SE3070',
  lectures: 'Interaction and functional design',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['personas', 'scenarios', 'storyboards', 'wireframes', 'prototypes', 'preconditions', 'postconditions', 'alternate_flows', 'exception_flows', 'demographics', 'user_goals', 'pain_points'],
  categories: cats,
  concepts: [
    c('association', 'Association', 'relation', null, null, 'p8'),
    c('aggregation', 'Aggregation', 'relation', null, 'It is a whole-part relationship where the parts can exist without the whole, shown with a hollow diamond.', 'd1,p8'),
    c('composition', 'Composition', 'relation', null, 'It is a whole-part relationship where the parts cannot exist without the whole, shown with a filled black diamond.', 'p4,p8'),
    c('generalization', 'Generalization', 'relation', null, null, 'p8'),
    c('personas', 'Personas', 'analyze', null, null, 'p7'),
    c('scenarios', 'Scenarios', 'analyze', null, null, 'p7'),
    c('storyboards', 'Storyboards', 'analyze', null, null, 'p7'),
    c('wireframes', 'Wireframes', 'design', null, null, 'p7'),
    c('prototypes', 'Prototypes', 'design', null, 'They are interactive mockups that simulate system behavior.', 'p7,p3'),
    c('preconditions', 'Preconditions', 'template', null, 'They are the conditions that must be true before the use case starts.', 'p5,d0'),
    c('main_flow', 'Main flow', 'template', null, null, 'p5'),
    c('alternate_flows', 'Alternate flows', 'template', null, null, 'p5'),
    c('postconditions', 'Postconditions', 'template', null, null, 'p5'),
    c('exception_flows', 'Exception flows', 'template', null, null, 'p5'),
    c('demographics', 'Demographics', 'persona', null, null, 'p6'),
    c('user_goals', 'User goals', 'persona', null, null, 'p6'),
    c('pain_points', 'Pain points', 'persona', null, null, 'p6'),
  ],
};
