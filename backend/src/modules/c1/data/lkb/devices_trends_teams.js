// Lecture Knowledge Base: SE3050, Devices, Trends and Teams.
// Every fact comes from the lecture-slide questions in content/ux.js (topic devices_trends_teams).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  channel: { name: 'Type of channel experience', label: 'type of channel experience', plural: 'types of channel experience', article: 'a' },
  principle: { name: 'Cross-channel design principle', label: 'cross-channel design principle', plural: 'cross-channel design principles', article: 'a' },
  print: { name: 'Print media term', label: 'term used for print media', plural: 'terms used for print media', article: 'a' },
  digital: { name: 'Digital media term', label: 'term used for digital media', plural: 'terms used for digital media', article: 'a' },
  dynamics: { name: 'Element of team dynamics', label: 'element of team dynamics', plural: 'elements of team dynamics', article: 'an' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'devices_trends_teams',
  module: 'SE3050',
  lectures: 'Devices, trends and teams',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['shared_goals'],
  categories: cats,
  concepts: [
    c('single', 'Single-channel', 'channel', null, null, 'p0'),
    c('multi', 'Multi-channel', 'channel', null, 'The channels work separately, so branch staff cannot see the activity in the app.', 'p0'),
    c('cross', 'Cross-channel', 'channel', null, 'A task starts in one channel and continues in another, such as booking in an app and scanning a QR code at the cinema.', 'p1'),
    c('omni', 'Omni-channel', 'channel', null, null, 'p0'),
    c('channel_specific', 'Channel-specific', 'principle', null, 'Each channel has its own strengths, such as mobile for quick tasks and desktop for detailed browsing.', 'p2'),
    c('recognizable', 'Recognizable', 'principle', null, null, 'p2'),
    c('measurable', 'Measurable', 'principle', null, null, 'p2'),
    c('anchored', 'Anchored in the organization', 'principle', null, null, 'p2'),
    c('cmyk', 'CMYK', 'print', null, null, 'p4'),
    c('dpi', 'DPI', 'print', null, null, 'p4'),
    c('rgb', 'RGB', 'digital', null, null, 'p4'),
    c('ppi', 'PPI', 'digital', null, null, 'p4'),
    c('shared_goals', 'Shared goals', 'dynamics', null, null, 'd2'),
    c('leadership', 'Leadership', 'dynamics', null, null, 'd2'),
    c('decision', 'Decision-making', 'dynamics', null, null, 'd2'),
  ],
};
