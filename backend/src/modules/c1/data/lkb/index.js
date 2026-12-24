// All lecture knowledge bases, by topic key. A topic that is not listed here still uses its authored questions.
// To add a topic: write data/lkb/<topic>.js (copy sa_tactics.js), import it here, and run `node scripts/checkGenerator.js`.
import sa_tactics from './sa_tactics.js';
import sa_patterns_styles from './sa_patterns_styles.js';
import qm_functional_nonfunctional from './qm_functional_nonfunctional.js';
import code_quality_solid from './code_quality_solid.js';
import project_risk_management from './project_risk_management.js';
import transactions_concurrency from './transactions_concurrency.js';
import sa_evaluation_frameworks from './sa_evaluation_frameworks.js';
import sa_quality_attributes from './sa_quality_attributes.js';
import sa_overview_views from './sa_overview_views.js';
import ds_rpc_messaging from './ds_rpc_messaging.js';
import ds_soa_web_services from './ds_soa_web_services.js';
import ds_cloud_microservices from './ds_cloud_microservices.js';
import ds_components_formats from './ds_components_formats.js';
import qm_testing_basics from './qm_testing_basics.js';
import qm_stlc_automation from './qm_stlc_automation.js';
import qm_tdd_trends from './qm_tdd_trends.js';
import interaction_functional_design from './interaction_functional_design.js';
import refactoring_best_practices from './refactoring_best_practices.js';
import unit_integration_testing from './unit_integration_testing.js';
import debugging_profiling_config from './debugging_profiling_config.js';
import project_integration_scope from './project_integration_scope.js';
import project_quality_management from './project_quality_management.js';
import communication_stakeholders from './communication_stakeholders.js';
import object_relational_db from './object_relational_db.js';
import ux_foundations_process from './ux_foundations_process.js';
import user_research_synthesis from './user_research_synthesis.js';
import structuring_prototyping from './structuring_prototyping.js';
import visual_design_accessibility from './visual_design_accessibility.js';
import ux_testing_heuristics from './ux_testing_heuristics.js';
import devices_trends_teams from './devices_trends_teams.js';
import file_organization_indexing from './file_organization_indexing.js';
import xml_databases from './xml_databases.js';
import nosql_big_data from './nosql_big_data.js';
import af_best_practices_git from './af_best_practices_git.js';
import af_javascript_node from './af_javascript_node.js';
import af_rest_express from './af_rest_express.js';
import af_mongodb from './af_mongodb.js';
import af_react from './af_react.js';
import af_framework_selection from './af_framework_selection.js';

export const LKBS = Object.fromEntries(
  [sa_tactics, sa_patterns_styles, qm_functional_nonfunctional, code_quality_solid, project_risk_management, transactions_concurrency, sa_evaluation_frameworks, sa_quality_attributes, sa_overview_views, ds_rpc_messaging, ds_soa_web_services, ds_cloud_microservices, ds_components_formats, qm_testing_basics, qm_stlc_automation, qm_tdd_trends, interaction_functional_design, refactoring_best_practices, unit_integration_testing, debugging_profiling_config, project_integration_scope, project_quality_management, communication_stakeholders, object_relational_db, ux_foundations_process, user_research_synthesis, structuring_prototyping, visual_design_accessibility, ux_testing_heuristics, devices_trends_teams, file_organization_indexing, xml_databases, nosql_big_data, af_best_practices_git, af_javascript_node, af_rest_express, af_mongodb, af_react, af_framework_selection].map((k) => [k.topic, k])
);
