// Lecture Knowledge Base: SE3020 Distributed Systems, SOA and Web Services.
// Every fact comes from the lecture-slide questions in content/ds.js (topic ds_soa_web_services).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  http: { name: 'HTTP method', label: 'HTTP method of a RESTful service', plural: 'HTTP methods of a RESTful service', article: 'an' },
  bpel: { name: 'BPEL activity', label: 'BPEL activity', plural: 'BPEL activities', article: 'a' },
  soa: { name: 'SOA characteristic', label: 'characteristic of SOA', plural: 'characteristics of SOA', article: 'a' },
  auth: { name: 'Web service security mechanism', label: 'web service security mechanism', plural: 'web service security mechanisms', article: 'a' },
  gov: { name: 'SOA governance task', label: 'task of SOA governance', plural: 'tasks of SOA governance', article: 'a' },
  coord: { name: 'Coordination style', label: 'service coordination style', plural: 'service coordination styles', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'ds_soa_web_services',
  module: 'SE3020',
  lectures: 'SOA and web services',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('post', 'POST', 'http', null, 'It creates a resource.', 'p4'),
    c('get', 'GET', 'http', null, 'It reads a resource.', 'p4'),
    c('put', 'PUT', 'http', null, 'It updates or creates a resource.', 'p4'),
    c('delete', 'DELETE', 'http', null, 'It deletes a resource.', 'p4'),
    c('receive', 'receive', 'bpel', null, 'It waits for an incoming request.', 'p8'),
    c('invoke', 'invoke', 'bpel', null, 'It calls a web service.', 'p8'),
    c('flow', 'flow', 'bpel', null, 'It runs activities in parallel.', 'p8'),
    c('sequence', 'sequence', 'bpel', null, 'It runs activities in order.', 'p8'),
    c('loose', 'Loosely coupled', 'soa', null, 'The client is independent of the service implementation and talks to it through a well-defined interface.', 'p6'),
    c('stateless', 'Stateless', 'soa', null, 'Every request runs in isolation, so the server stores no state between requests.', 'p6,d2'),
    c('contract', 'Contract-based', 'soa', null, null, 'p6'),
    c('basic_auth', 'Basic Auth', 'auth', null, 'It uses Base64, which is encoding and not encryption.', 'p7'),
    c('digest_auth', 'Digest Auth', 'auth', null, 'It sends a hash that includes a nonce, and not the password in plain text.', 'p7'),
    c('ws_security', 'WS-Security', 'auth', null, 'It gives message level security for SOAP.', 'p7'),
    c('versioning', 'Versioning the services', 'gov', null, null, 'p9'),
    c('qos', 'Tracking the quality of service', 'gov', null, null, 'p9'),
    c('lifecycle', 'Managing the service lifecycle', 'gov', null, null, 'p9'),
    c('orchestration', 'Orchestration', 'coord', null, 'It has one central coordinator.', 'p5'),
    c('choreography', 'Choreography', 'coord', null, 'It has no central coordinator.', 'p5'),
  ],
};
