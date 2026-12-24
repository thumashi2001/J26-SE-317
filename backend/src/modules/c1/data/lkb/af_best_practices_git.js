// Lecture Knowledge Base: SE3040, Best practices, Git and code quality.
// Every fact comes from the lecture-slide questions in the bank for topic af_best_practices_git.
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'af_best_practices_git',
  module: 'SE3040',
  lectures: 'Best practices, Git and code quality',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['ident', 'params'],
  categories: {
    solid: { name: 'SOLID principle', label: 'SOLID principle', plural: 'SOLID principles', article: 'a' },
    guideline: { name: 'Coding guideline', label: 'coding guideline', plural: 'coding guidelines', article: 'a' },
    tool: { name: 'Version control tool', label: 'version control tool', plural: 'version control tools', article: 'a' },
    command: { name: 'Git command', label: 'Git command', plural: 'Git commands', article: 'a' },
    poor: { name: 'Sign of poor code quality', label: 'sign of poor code quality', plural: 'signs of poor code quality', article: 'a' },
    review: { name: 'Code review method', label: 'code review method', plural: 'code review methods', article: 'a' },
  },
  concepts: [
    c('srp', 'Single responsibility principle', 'solid', null, 'A class should have only one reason to change.', 'p0'),
    c('ocp', 'Open/Closed principle', 'solid', null, 'Code should be open for extension but closed for modification.', 'p1,p0'),
    c('lsp', 'Liskov substitution principle', 'solid', null, null, 'p0'),
    c('isp', 'Interface segregation principle', 'solid', null, null, 'p0'),
    c('dip', 'Dependency inversion principle', 'solid', null, 'High-level modules should depend on abstractions.', 'd1'),
    c('yagni', 'YAGNI', 'guideline', null, 'Write only the code needed for the present.', 'p2'),
    c('dry', 'DRY', 'guideline', null, 'Reuse the code you have already written.', 'p2'),
    c('git', 'Git', 'tool', null, 'It works locally and tracks changes on your machine.', 'p3'),
    c('github', 'GitHub', 'tool', null, 'It hosts repositories in the cloud.', 'p3'),
    c('add', 'git add', 'command', null, 'It stages a change for the next commit.', 'p4'),
    c('commit', 'git commit', 'command', null, 'It saves the staged changes.', 'p4'),
    c('reset_soft', 'git reset --soft HEAD~1', 'command', null, 'It undoes the last commit but keeps the changes in your files.', 'd0'),
    c('dup', 'Code duplication', 'poor', null, null, 'p8'),
    c('ident', 'Meaningless identifiers', 'poor', null, null, 'p8'),
    c('params', 'Long parameter lists', 'poor', null, null, 'p8'),
    c('peer', 'Peer review', 'review', null, null, 'p9'),
    c('lead', 'Lead review', 'review', null, null, 'p9'),
    c('pair', 'Pair programming', 'review', null, null, 'p9'),
  ],
};
