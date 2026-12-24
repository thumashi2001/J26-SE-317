// Lecture Knowledge Base: SE3080 Project Risk Management, W11.
// Every fact comes from the lecture-slide questions in content/spm.js (topic project_risk_management).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. "Accept" is left out because the slides use it for both threats and opportunities.
// See sa_tactics.js for the full explanation of the fields.

const cats = {
  threat: { name: 'Response to a threat', label: 'response to a negative risk (threat)', plural: 'responses to negative risks (threats)', article: 'a' },
  opportunity: { name: 'Response to an opportunity', label: 'response to a positive risk (opportunity)', plural: 'responses to positive risks (opportunities)', article: 'a' },
  quantitative: { name: 'Quantitative analysis technique', label: 'quantitative risk analysis technique', plural: 'quantitative risk analysis techniques', article: 'a' },
  agile: { name: 'Agile risk practice', label: 'Agile way to handle risk', plural: 'Agile ways to handle risk', article: 'an' },
  reserve: { name: 'Reserve', label: 'reserve', plural: 'reserves', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'project_risk_management',
  module: 'SE3080',
  lectures: 'W11',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  // concepts whose name is a plural noun, so the explanations say "are" and not "is"
  pluralIds: ['decision_trees', 'standups', 'risk_burndown', 'retrospectives'],
  categories: cats,
  concepts: [
    c('avoid', 'Avoid', 'threat', null, null, 'p6'),
    c('mitigate', 'Mitigate', 'threat', null, 'It reduces the probability or the impact of the risk.', 'p6'),
    c('transfer', 'Transfer', 'threat', null, 'The risk is shifted to a third party, for example by buying insurance.', 'p4,p6', ['opportunity']),
    c('exploit', 'Exploit', 'opportunity', null, null, 'p6,p7', ['threat']),
    c('enhance', 'Enhance', 'opportunity', null, null, 'p7'),
    c('share', 'Share', 'opportunity', null, null, 'p7'),
    c('monte_carlo', 'Monte Carlo simulation', 'quantitative', null, null, 'p8'),
    c('sensitivity', 'Sensitivity analysis', 'quantitative', null, null, 'p8'),
    c('decision_trees', 'Decision trees', 'quantitative', null, null, 'p8'),
    c('standups', 'Daily stand-ups', 'agile', null, null, 'p9'),
    c('risk_burndown', 'Risk burndown charts', 'agile', null, null, 'p9'),
    c('retrospectives', 'Retrospectives', 'agile', null, null, 'p9'),
    c('management_reserve', 'Management reserve', 'reserve', null, 'It is used for unknown risks, such as a pandemic that nobody predicted.', 'p0'),
    c('contingency_reserve', 'Contingency reserve', 'reserve', null, 'It is used for known risks.', 'p0'),
  ],
};
