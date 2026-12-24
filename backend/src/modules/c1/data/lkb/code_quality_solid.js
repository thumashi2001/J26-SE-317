// Lecture Knowledge Base: SE3070 Code Quality, SOLID and Code Smells, L03.
// Every fact comes from the lecture-slide questions in content/csse.js (topic code_quality_solid).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  solid: { name: 'SOLID principle', label: 'SOLID principle', plural: 'SOLID principles', article: 'a' },
  smell: { name: 'Code smell', label: 'code smell', plural: 'code smells', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'code_quality_solid',
  module: 'SE3070',
  lectures: 'L03',
  nounAny: 'one',
  // concepts whose name is a plural noun, so the explanations say "are" and not "is"
  pluralIds: ['message_chains', 'data_clumps'],
  categories: cats,
  concepts: [
    c('srp', 'Single Responsibility Principle', 'solid', null, 'A class should have one reason to change, which means high cohesion.', 'p0,p1,p2'),
    c('ocp', 'Open/Closed Principle', 'solid', null, 'The system is extended without modifying the existing code.', 'p1'),
    c('lsp', 'Liskov Substitution Principle', 'solid', null, 'Subtypes must be substitutable for their base types.', 'p2'),
    c('isp', 'Interface Segregation Principle', 'solid', null, 'Clients should not depend on methods they do not use, so many small client-specific interfaces are better than one big one.', 'p8'),
    c('dip', 'Dependency Inversion Principle', 'solid', null, 'High level code depends on abstractions and not on one concrete class.', 'p7,p6'),
    c('shotgun', 'Shotgun Surgery', 'smell', null, 'One change has to be made in many classes.', 'p3'),
    c('divergent', 'Divergent Change', 'smell', null, 'One class changes for many unrelated reasons.', 'p3,d1'),
    c('middle_man', 'Middle Man', 'smell', null, 'A class only delegates work to another class and adds indirection with no value.', 'p4'),
    c('message_chains', 'Message Chains', 'smell', null, 'Calls are chained through many objects, such as order.getCustomer().getAddress().getCity(), which breaks the Law of Demeter.', 'd2'),
    c('long_params', 'Long Parameter List', 'smell', null, 'A method takes many parameters, which is hard to read, easy to misorder and hard to extend.', 'p9'),
    c('feature_envy', 'Feature Envy', 'smell', null, null, 'p4'),
    c('dead_code', 'Dead Code', 'smell', null, null, 'p4,d1'),
    c('temporary_field', 'Temporary Field', 'smell', null, null, 'p4,d2'),
    c('data_clumps', 'Data Clumps', 'smell', null, null, 'd2'),
  ],
};
