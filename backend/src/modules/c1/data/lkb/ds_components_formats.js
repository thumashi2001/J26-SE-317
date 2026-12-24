// Lecture Knowledge Base: SE3020 Distributed Systems, Components (EJB, CORBA) and Data Formats (XML, JSON).
// Every fact comes from the lecture-slide questions in content/ds.js (topic ds_components_formats).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  bean: { name: 'EJB component type', label: 'major EJB component type', plural: 'major EJB component types', article: 'a' },
  xml: { name: 'XML technology', label: 'XML technology', plural: 'XML technologies', article: 'an' },
  corba: { name: 'CORBA part', label: 'part of CORBA', plural: 'parts of CORBA', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'ds_components_formats',
  module: 'SE3020',
  lectures: 'Components and data formats',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: ['namespaces'],
  categories: cats,
  concepts: [
    c('session_bean', 'Session bean', 'bean', null, null, 'p3'),
    c('entity_bean', 'Entity bean', 'bean', null, null, 'p3'),
    c('mdb', 'Message-driven bean', 'bean', null, 'It is invoked asynchronously when a message arrives.', 'p3,d2'),
    c('namespaces', 'Namespaces', 'xml', null, 'They avoid name conflicts, using a prefix and a URI.', 'd0'),
    c('xslt', 'XSLT', 'xml', null, 'It transforms an XML document into HTML for display.', 'd1'),
    c('xsd', 'XSD', 'xml', null, 'It describes the structure of an XML document.', 'd1,p4'),
    c('jaxb', 'JAXB', 'xml', null, 'It generates schemas from classes.', 'd1'),
    c('idl', 'IDL compiler', 'corba', null, 'It generates stubs and skeletons.', 'p6'),
    c('iiop', 'IIOP', 'corba', null, 'It lets ORBs from different vendors interoperate.', 'p6'),
    c('naming', 'Naming service', 'corba', null, 'It lets clients find objects by name.', 'p6'),
  ],
};
