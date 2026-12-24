// Lecture Knowledge Base: SE3030 Software Architecture, Architecture Evaluation and Frameworks (ATAM, TOGAF).
// Every fact comes from the lecture-slide questions in content/sa.js (topic sa_evaluation_frameworks).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  sei: { name: 'SEI evaluation method', label: 'SEI method for identifying trade-offs', plural: 'SEI methods for identifying trade-offs', article: 'an' },
  output: { name: 'ATAM output', label: 'output of ATAM', plural: 'outputs of ATAM', article: 'an' },
  adm: { name: 'TOGAF ADM phase', label: 'phase of the TOGAF ADM', plural: 'phases of the TOGAF ADM', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'sa_evaluation_frameworks',
  module: 'SE3030',
  lectures: 'Architecture evaluation',
  nounAny: 'one',
  pluralIds: ['risks', 'non_risks', 'sensitivity', 'tradeoff', 'risk_themes'],
  categories: cats,
  concepts: [
    c('arid', 'ARID', 'sei', null, null, 'p6'),
    c('saam', 'SAAM', 'sei', null, null, 'p6'),
    c('atam', 'ATAM', 'sei', null, 'It gives a justifiable way to understand the trade-offs between quality attributes before the system is built.', 'p6,p2'),
    c('risks', 'Risks', 'output', null, null, 'p7'),
    c('non_risks', 'Non-risks', 'output', null, null, 'p7'),
    c('sensitivity', 'Sensitivity points', 'output', null, null, 'p7'),
    c('tradeoff', 'Trade-off points', 'output', null, null, 'p7'),
    c('risk_themes', 'Risk themes', 'output', null, null, 'p7'),
    c('migration', 'Migration planning', 'adm', null, null, 'p8'),
    c('info_systems', 'Information systems architecture', 'adm', null, null, 'p8'),
    c('technology', 'Technology architecture', 'adm', null, null, 'p8'),
    c('vision', 'Architecture Vision', 'adm', null, null, 'd1'),
    c('opportunities', 'Opportunities and Solutions', 'adm', null, null, 'd1'),
    c('impl_governance', 'Implementation Governance', 'adm', null, 'It gives architectural oversight, with compliance reviews and the Architecture Contract Document, so that implementation follows the target architecture.', 'd1'),
    c('change_mgmt', 'Architecture Change Management', 'adm', null, 'It manages the changes that come after implementation.', 'd1'),
  ],
};
