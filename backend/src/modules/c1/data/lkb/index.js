// All lecture knowledge bases, by topic key. A topic that is not listed here still uses its authored questions.
// To add a topic: write data/lkb/<topic>.js (copy sa_tactics.js), import it here, and run `node scripts/checkGenerator.js`.
import sa_tactics from './sa_tactics.js';
import sa_patterns_styles from './sa_patterns_styles.js';
import qm_functional_nonfunctional from './qm_functional_nonfunctional.js';
import code_quality_solid from './code_quality_solid.js';
import project_risk_management from './project_risk_management.js';
import transactions_concurrency from './transactions_concurrency.js';

export const LKBS = Object.fromEntries(
  [sa_tactics, sa_patterns_styles, qm_functional_nonfunctional, code_quality_solid, project_risk_management, transactions_concurrency].map((k) => [k.topic, k])
);
