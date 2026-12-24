// Lecture Knowledge Base: SE3060, XML and Databases.
// Every fact comes from the lecture-slide questions in content/ds.js (topic xml_databases).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  schema: { name: 'XML schema language', label: 'XML schema language', plural: 'XML schema languages', article: 'an' },
  method: { name: 'SQL Server XML method', label: 'method of the SQL Server XML data type', plural: 'methods of the SQL Server XML data type', article: 'a' },
  qlang: { name: 'XML query language', label: 'language for querying XML', plural: 'languages for querying XML', article: 'a' },
  storage: { name: 'XML storage approach', label: 'approach to storing XML', plural: 'approaches to storing XML', article: 'an' },
  column: { name: 'Kind of XML column', label: 'kind of XML column', plural: 'kinds of XML column', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'xml_databases',
  module: 'SE3060',
  lectures: 'XML and databases',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  pluralIds: [],
  categories: cats,
  concepts: [
    c('dtd', 'DTD', 'schema', null, null, 'p6'),
    c('xml_schema', 'XML Schema', 'schema', null, null, 'p6'),
    c('relax', 'RELAX NG', 'schema', null, null, 'p6'),
    c('query', 'query()', 'method', null, 'It returns an untyped XML instance.', 'p7,p5'),
    c('value', 'value()', 'method', null, 'It returns a scalar of a chosen SQL type.', 'p7,p5'),
    c('exist', 'exist()', 'method', null, 'It returns 1 or 0, so it is used for existence checks.', 'p5,p7'),
    c('modify', 'modify()', 'method', null, null, 'p7'),
    c('xpath', 'XPath', 'qlang', null, 'It is a language for describing paths in XML documents.', 'p6'),
    c('xquery', 'XQuery', 'qlang', null, 'Its variables are written with a $ before the name.', 'd1'),
    c('enabled', 'XML-enabled database', 'storage', null, 'It is advantageous when you have a static, well-structured schema.', 'p2'),
    c('native', 'Native XML database', 'storage', null, null, 'p2'),
    c('typed', 'Typed XML column', 'column', null, 'It is used when you have schemas and want the server to validate the XML and to optimize storage and queries.', 'p8'),
    c('untyped', 'Untyped XML column', 'column', null, null, 'p2'),
  ],
};
