// Lecture Knowledge Base: SE3030 Software Architecture, L09 Architectural Patterns and Styles.
// Every fact comes from the lecture-slide questions in content/sa.js (topic sa_patterns_styles).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  style: { name: 'Architectural style', label: 'architectural style', plural: 'architectural styles', article: 'an' },
  cloud: { name: 'Cloud computing model', label: 'cloud computing model', plural: 'cloud computing models', article: 'a' },
  oo: { name: 'Object oriented principle', label: 'object oriented principle', plural: 'object oriented principles', article: 'an' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'sa_patterns_styles',
  module: 'SE3030',
  lectures: 'L09',
  nounAny: 'one',
  // concepts whose name is a plural noun, so the explanations say "are" and not "is"
  pluralIds: ['microservices'],
  categories: cats,
  concepts: [
    c('client_server', 'Client-server', 'style', null, 'A thin client, such as a browser, talks to a centralized server. The server is a single point of failure.', 'p1,p6'),
    c('pipe_filter', 'Pipe and filter', 'style', null, 'Filters transform data streams and pipes pass data between them. Filters have no knowledge of other filters.', 'p3'),
    c('publish_subscribe', 'Publish-subscribe', 'style', null, 'Subscribers register to receive messages, so they do not need to poll. It is mainly one-way communication.', 'p4'),
    c('message_bus', 'Message bus', 'style', null, 'Applications pass messages asynchronously through a common intermediator, such as an Enterprise Service Bus. It requires middleware.', 'd0'),
    c('layered', 'Layered', 'style', null, 'Components call the same layer or the layers below. Calling upward creates cyclic dependencies.', 'd1,p2'),
    c('n_tier', 'N-tier', 'style', null, 'It extends layered architecture so that layers can run on different machines.', 'p2'),
    c('soa', 'Service oriented (SOA)', 'style', null, 'Autonomous services with a standard service contract that can be distributed and discovered.', 'p5'),
    c('component_based', 'Component-based', 'style', null, 'The system is built from components that are reusable and extendible.', 'p6'),
    c('microservices', 'Microservices', 'style', null, null, 'p8'),
    c('object_oriented', 'Object oriented', 'style', null, null, 'p7'),
    c('iaas', 'IaaS', 'cloud', null, null, 'p9'),
    c('paas', 'PaaS', 'cloud', null, null, 'p9'),
    c('saas', 'SaaS', 'cloud', null, null, 'p9'),
    c('abstraction', 'Abstraction', 'oo', null, null, 'p7'),
    c('encapsulation', 'Encapsulation', 'oo', null, null, 'p7'),
    c('inheritance', 'Inheritance', 'oo', null, null, 'p7'),
    c('polymorphism', 'Polymorphism', 'oo', null, null, 'p7'),
  ],
};
