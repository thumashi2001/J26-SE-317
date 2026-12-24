// Lecture Knowledge Base: SE3060 Transactions and Concurrency Control, L07-L08.
// Every fact comes from the lecture-slide questions in content/ds.js (topic transactions_concurrency).
// `src`: 'p6' = practice question 6, 'd1' = diagnostic question 1. A missing `desc` or `group` is null (not in the slides).
// Rule: nothing is invented. See sa_tactics.js for the full explanation of the fields.

const cats = {
  acid: { name: 'ACID property', label: 'ACID property', plural: 'ACID properties', article: 'an' },
  isolation: { name: 'SQL isolation level', label: 'SQL isolation level', plural: 'SQL isolation levels', article: 'an' },
  conflict: { name: 'Conflict between transactions', label: 'conflict between transactions', plural: 'conflicts between transactions', article: 'a' },
  deadlock: { name: 'Deadlock prevention scheme', label: 'deadlock prevention scheme', plural: 'deadlock prevention schemes', article: 'a' },
};
const c = (id, name, category, group, desc, src, confusedWith = []) => ({ id, name, category, group, desc, src, confusedWith });

export default {
  topic: 'transactions_concurrency',
  module: 'SE3060',
  lectures: 'L07-L08',
  nounAny: 'one',
  classifyStem: 'Which group does "{name}" belong to?',
  // concepts whose name is a plural noun, so the explanations say "are" and not "is"
  pluralIds: [],
  categories: cats,
  concepts: [
    c('atomicity', 'Atomicity', 'acid', null, null, 'p0'),
    c('consistency', 'Consistency', 'acid', null, 'The program logic makes sure a transaction keeps the data consistent, for example equal totals in a transfer.', 'p0'),
    c('isolation_p', 'Isolation', 'acid', null, null, 'p0'),
    c('durability', 'Durability', 'acid', null, 'A committed transaction survives crashes. The log and the recovery manager are responsible for it.', 'p0'),
    c('serializable', 'SERIALIZABLE', 'isolation', null, 'It uses Strict 2PL plus index locking, so it allows neither unrepeatable reads nor phantoms.', 'p5,p9'),
    c('repeatable_read', 'REPEATABLE READ', 'isolation', null, 'It can still allow phantoms.', 'p5,p9'),
    c('read_committed', 'READ COMMITTED', 'isolation', null, 'It still allows unrepeatable reads and phantoms.', 'p5,p9'),
    c('read_uncommitted', 'READ UNCOMMITTED', 'isolation', null, 'It can allow dirty reads.', 'p9'),
    c('wr_conflict', 'WR conflict', 'conflict', null, 'A write followed by a read of the same object by another transaction. It causes a dirty read, which is reading uncommitted data.', 'p2'),
    c('rw_conflict', 'RW conflict', 'conflict', null, 'It gives unrepeatable reads.', 'p2'),
    c('ww_conflict', 'WW conflict', 'conflict', null, 'It gives overwriting of uncommitted data.', 'p2'),
    c('wound_wait', 'Wound-wait', 'deadlock', null, 'A higher-priority requester wounds, which means aborts, the transaction that holds the lock.', 'p4'),
    c('wait_die', 'Wait-die', 'deadlock', null, 'A higher-priority requester waits for the lock holder.', 'p4'),
  ],
};
