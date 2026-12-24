// Lecture Knowledge Base: SE3020 Distributed Systems, RPC, RMI and Messaging (JMS).
// Every fact comes from the lecture-slide questions in content/ds.js (topic ds_rpc_messaging).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  jmsType: { name: 'JMS message type', label: 'JMS message type', plural: 'JMS message types', article: 'a' },
  domain: { name: 'JMS messaging domain', label: 'JMS messaging domain', plural: 'JMS messaging domains', article: 'a' },
  wait: { name: 'Way to get a result', label: 'way for a client to get a result', plural: 'ways for a client to get a result', article: 'a' },
  layer: { name: 'RMI layer', label: 'layer of the RMI structure', plural: 'layers of the RMI structure', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'ds_rpc_messaging',
  module: 'SE3020',
  lectures: 'RPC, RMI and JMS',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('text_msg', 'TextMessage', 'jmsType', null, 'It holds a String.', 'p8'),
    c('map_msg', 'MapMessage', 'jmsType', null, 'It holds a set of name/value pairs.', 'p8'),
    c('bytes_msg', 'BytesMessage', 'jmsType', null, 'It holds a stream of uninterpreted bytes.', 'p8'),
    c('stream_msg', 'StreamMessage', 'jmsType', null, 'It holds a stream of primitive values.', 'p8'),
    c('object_msg', 'ObjectMessage', 'jmsType', null, 'It holds a serialized object.', 'p8'),
    c('p2p', 'Point-to-point', 'domain', null, 'It uses queues, with one receiver for each message.', 'p5'),
    c('pubsub', 'Publish-subscribe', 'domain', null, 'It uses topics.', 'p5'),
    c('blocking', 'Blocking', 'wait', null, 'The client waits on the line until the other side answers.', 'd2'),
    c('polling', 'Polling', 'wait', null, 'The client asks again and again to see if the other side is ready.', 'd2'),
    c('callback', 'Callback', 'wait', null, 'The client leaves a message, and the other side calls back when it is ready.', 'd2,p4'),
    c('app_layer', 'Application layer', 'layer', null, 'It holds the server and the client.', 'd1'),
    c('iface_layer', 'Interface layer', 'layer', null, 'It holds the stub and the skeleton.', 'd1'),
    c('ref_layer', 'Remote reference layer', 'layer', null, 'It holds the RMI registry.', 'd1'),
    c('transport_layer', 'Transport layer', 'layer', null, 'It uses TCP/IP.', 'd1'),
  ],
};
