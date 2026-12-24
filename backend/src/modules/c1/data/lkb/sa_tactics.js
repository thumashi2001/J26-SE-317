// Lecture Knowledge Base (LKB) for one topic: SE3030 Software Architecture, L08 Quality Attribute Tactics.
//
// Every fact here comes from the lecture-slide questions already in content/sa.js (the topic sa_tactics).
// `src` says which question the fact was taken from: 'p6' = practice question 6, 'd1' = diagnostic question 1.
// Nothing is invented: a concept has a description (`desc`) only when the slides gave one, and a `group`
// only when the slides named it. A missing value is null and the generator then does not use it.
//
// `confusedWith` lists groups (quality attributes) that the question bank itself offers as a wrong option for this
// tactic (for example ping/echo is a wrong option in the testability question). These are real, observed
// look-alikes, so they make good hard distractors.

const cats = {
  availability: { name: 'Availability', label: 'availability tactic', plural: 'availability tactics', article: 'an' },
  performance: { name: 'Performance', label: 'performance tactic', plural: 'performance tactics', article: 'a' },
  security: { name: 'Security', label: 'security tactic', plural: 'security tactics', article: 'a' },
  modifiability: { name: 'Modifiability', label: 'modifiability tactic', plural: 'modifiability tactics', article: 'a' },
  testability: { name: 'Testability', label: 'testability tactic', plural: 'testability tactics', article: 'a' },
  usability: { name: 'Usability', label: 'usability tactic', plural: 'usability tactics', article: 'a' },
};

const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'sa_tactics',
  module: 'SE3030',
  lectures: 'L08',
  nounAny: 'tactic',
  classifyStem: 'Which quality attribute does the tactic "{name}" support?',
  // concepts whose name is a plural noun, so the explanations say "are" and not "is"
  pluralIds: ['transactions', 'exceptions', 'builtin_monitors'],
  categories: cats,
  concepts: [
    // availability
    c('ping_echo', 'Ping/echo', 'availability', 'fault detection', 'One component asks another "are you alive?" and waits for a reply.', 'p2,p8', ['testability']),
    c('heartbeat', 'Heartbeat', 'availability', 'fault detection', 'A component sends a periodic "I am alive" message that another component listens for.', 'p2'),
    c('process_monitor', 'Process monitor', 'availability', null, null, 'p8', ['testability']),
    c('voting', 'Voting between redundant processors', 'availability', null, null, 'p9', ['usability']),
    c('transactions', 'Transactions', 'availability', 'fault prevention', 'Several steps are bundled into one unit so that they can all be undone if one step fails.', 'd0'),
    c('removal_from_surface', 'Removal from surface', 'availability', 'fault prevention', 'A component is taken down or rebooted regularly so that an expected failure, such as one from a memory leak, never happens.', 'p3'),
    c('passive_redundancy', 'Passive redundancy', 'availability', null, 'Only the master responds, and the state of the backup is kept updated.', 'p4'),
    c('active_redundancy', 'Active redundancy', 'availability', null, 'All of the redundant components respond.', 'p4'),
    c('shadow_operation', 'Shadow operation', 'availability', null, null, 'd0'),
    c('exceptions', 'Exceptions', 'availability', null, null, 'd0'),
    // performance
    c('increase_efficiency', 'Increase computational efficiency', 'performance', 'resource demand', 'A better algorithm reduces resource demand, such as replacing bubble sort with quick sort.', 'd1'),
    c('reduce_sampling', 'Reduce the sampling frequency', 'performance', 'resource demand', null, 'p6'),
    c('introduce_concurrency', 'Introduce concurrency', 'performance', 'resource management', 'Requests are handled in parallel so that they spend less time blocked.', 'p6,d1'),
    c('multiple_copies', 'Maintain multiple copies of data or computations', 'performance', 'resource management', null, 'p6'),
    c('increase_resources', 'Increase available resources', 'performance', 'resource management', 'Faster processors or more resources are added.', 'p6,d1'),
    c('resource_arbitration', 'Resource arbitration', 'performance', 'resource arbitration', 'A fair scheduling policy decides which request gets the resource.', 'd1'),
    // modifiability
    c('use_intermediary', 'Use an intermediary', 'modifiability', 'prevent ripple effects', 'A Facade or Mediator is placed between modules to break a dependency chain. It does not help when the change is semantic.', 'p5'),
    c('defer_binding', 'Defer binding time', 'modifiability', 'defer binding time', 'Changes are allowed at deployment or runtime, for example with runtime registration (plug and play).', 'd2'),
    c('semantic_coherence', 'Maintain semantic coherence of related modules', 'modifiability', null, null, 'd2'),
    c('restrict_paths', 'Restrict communication paths between modules', 'modifiability', null, null, 'd2'),
    c('hide_information', 'Hide information inside the module interface', 'modifiability', null, null, 'd2'),
    // security
    c('authenticate', 'Authenticate users', 'security', 'resisting attacks', null, 'p7'),
    c('firewall', 'Limit access with a firewall or DMZ', 'security', 'resisting attacks', null, 'p7'),
    c('encrypt', 'Encrypt data and communication links', 'security', 'resisting attacks', null, 'p7'),
    c('intrusion_detection', 'Intrusion detection', 'security', 'detecting attacks', null, 'p7'),
    // testability
    c('record_playback', 'Record and playback', 'testability', null, null, 'p8'),
    c('builtin_monitors', 'Built in monitors', 'testability', null, null, 'p8'),
    // usability
    c('cancel_undo', 'Allow the user to cancel or undo', 'usability', null, null, 'p9'),
    c('progress_feedback', 'Give feedback such as a progress bar', 'usability', null, null, 'p9'),
    c('separate_ui', 'Separate the user interface from the rest of the application', 'usability', null, null, 'p9'),
  ],
};
