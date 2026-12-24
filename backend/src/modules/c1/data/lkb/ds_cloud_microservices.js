// Lecture Knowledge Base: SE3020 Distributed Systems, Cloud Computing and Microservices.
// Every fact comes from the lecture-slide questions in content/ds.js (topic ds_cloud_microservices).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  model: { name: 'Cloud service model', label: 'cloud service model', plural: 'cloud service models', article: 'a' },
  resilience: { name: 'Failure handling pattern', label: 'microservice failure handling pattern', plural: 'microservice failure handling patterns', article: 'a' },
  hyper: { name: 'Type of hypervisor', label: 'type of hypervisor', plural: 'types of hypervisor', article: 'a' },
  token: { name: 'OAuth or OpenID token', label: 'token of OAuth 2.0 and OpenID Connect', plural: 'tokens of OAuth 2.0 and OpenID Connect', article: 'a' },
  prov: { name: 'Fixed provisioning problem', label: 'problem of fixed resource provisioning', plural: 'problems of fixed resource provisioning', article: 'a' },
  scaling: { name: 'Type of scaling', label: 'type of scaling', plural: 'types of scaling', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'ds_cloud_microservices',
  module: 'SE3020',
  lectures: 'Cloud and microservices',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('iaas', 'IaaS', 'model', null, 'It gives infrastructure such as disk space and machines.', 'p2'),
    c('paas', 'PaaS', 'model', null, 'It gives a platform, such as Tomcat, managed by the cloud.', 'p2'),
    c('saas', 'SaaS', 'model', null, 'It gives software.', 'p2'),
    c('circuit', 'Circuit breaker', 'resilience', null, null, 'p8'),
    c('timeout', 'Timeout', 'resilience', null, null, 'p8'),
    c('bulkhead', 'Bulkhead', 'resilience', null, null, 'p8'),
    c('type1', 'Type 1 hypervisor', 'hyper', null, 'It runs directly on the hardware and is called the bare-metal hypervisor.', 'p6'),
    c('type2', 'Type 2 hypervisor', 'hyper', null, 'It runs as an application on an existing operating system.', 'p6'),
    c('access_token', 'Access token', 'token', null, 'It is opaque and holds no user information.', 'p9'),
    c('id_token', 'ID token', 'token', null, 'It holds user information and is implemented as a signed JWT.', 'p9'),
    c('under_prov', 'Under-provisioning', 'prov', null, 'It gives slow responses.', 'p7'),
    c('over_prov', 'Over-provisioning', 'prov', null, 'It wastes resources.', 'p7'),
    c('scale_out', 'Scaling out', 'scaling', null, 'It adds more machines or instances.', 'p1'),
    c('scale_up', 'Scaling up', 'scaling', null, 'It adds CPU or RAM to an existing machine.', 'p1'),
  ],
};
