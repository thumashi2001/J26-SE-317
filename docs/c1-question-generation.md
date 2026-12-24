# Component 1: knowledge conditioned question generation (prototype)

Status: PROTOTYPE for one topic (SE3030 Software Architecture, L08 tactics). Not yet connected to the student quiz.
Run: `node scripts/generateDemo.js` (samples) and `node scripts/checkGenerator.js` (checks), both in `backend`.

## Why
Picking a stored question is retrieval, not research. The supervisor asked for questions that depend on the student's
knowledge level. This prototype builds a NEW question from lecture facts, and what it builds depends on the twin.
No paid service is used: it is plain code, offline and reproducible from a seed.

## 1. Source: the Lecture Knowledge Base (LKB)
`backend/src/modules/c1/data/lkb/sa_tactics.js`. One entry per concept (a tactic) with its quality attribute, group,
description, the bank questions it was taken from (`src`) and the attributes the bank itself offered as look-alike wrong
options (`confusedWith`). Rule: nothing is invented. A concept has a description only if the slides gave one, and
`checkGenerator.js` checks that every concept name appears in the bank question it cites. So a generated question
cannot say anything the lectures do not say. Every generated question carries its lecture and bank source.

## 2. Generation
Four forms, each with a thinking level (Bloom): classify (Remember), describe (Understand), odd one out (Analyse),
select all that apply (Understand).

Difficulty is built into the distractors, not guessed:
| Level | Distractors |
|---|---|
| Easy | concepts from other quality attributes (clearly different), and the stem names the attribute |
| Medium | same attribute, the stem names it |
| Hard | closest look-alikes (same attribute, same group, similar wording and length), the stem names nothing |
For "classify", Hard puts the look-alike attribute that the bank itself offered as a wrong option among the choices.

## 3. What decides the next question (the twin)
`nextItem(lkb, state, seed)` in `services/questionGenerator.js`.
- Concept: after a wrong answer the same concept again, in a different and easier form (remedial). Otherwise about 55% a weak
  concept (more wrong than right), 25% a concept the forgetting model says is due, the rest coverage of the topic.
- Level: the twin level for the topic (`nextLevel` in `questionBuilder.js`) sets the usual mix of forms.
- Behaviour: guessing or rushing moves the mix to select all and odd one out (harder to pass by guessing). Heavy hint use
  moves to the easy forms.

## 4. Validators (a failing question is rejected and rebuilt)
Four options, no duplicates, valid answer index, one right answer (two or three for select all), no "all of the above",
no dash characters, a lecture source present. Over 3500 generated questions the correct option is the longest in 25% of
cases, which is chance, so length gives no hint.

## 5. What is measured, and how it feeds back
Each answer updates the twin as before (score, behaviour flags, forgetting) and now also the evidence for the concept
(`recordAnswer`). Each generated question starts with a prior difficulty (its level) and is calibrated by `itemAnalysis.js`
once students have answered it.

## 6. Evaluation plan
1. Correctness: 50 generated questions rated by a lecturer or senior student (right answer, fair wrong options).
2. Difficulty control: does the intended level predict the observed share correct (Spearman) in the pilot.
3. Targeting: on synthetic students whose true knowledge is known, compare conditioned selection with random selection
   and fixed difficulty (time to reach mastery, share of questions in the target success range).

## 7. Limits
- Only one topic so far. The LKB was written from the existing question bank, so it only covers facts the bank covers.
  Adding lecture slide text per topic widens it.
- Template language is less natural than text from a large language model. Scenario questions need hand written templates.
- Correct by construction does not mean good for learning. That needs the pilot (points 1 and 2).
- The simulation in point 3 shows the mechanism works, not that real students learn more.

## In the web app (practice quiz)

`practiceService.startSession` now builds the seven questions of a topic quiz with the generator when the topic has a
lecture knowledge base (`backend/src/modules/c1/data/lkb/`). Other topics still pick from the authored bank.

| Semester | Module | Topics with a knowledge base |
|---|---|---|
| Y3S2 | SE3030 Software Architecture | sa_tactics, sa_patterns_styles, sa_quality_attributes, sa_evaluation_frameworks, sa_overview_views |
| Y3S2 | SE3020 Distributed Systems | ds_rpc_messaging, ds_soa_web_services, ds_cloud_microservices, ds_components_formats |
| Y3S2 | SEPQM | qm_functional_nonfunctional, qm_testing_basics, qm_stlc_automation, qm_tdd_trends |
| Y3S1 | SE3070 | code_quality_solid, interaction_functional_design, refactoring_best_practices, unit_integration_testing, debugging_profiling_config |
| Y3S1 | SE3080 | project_risk_management, project_integration_scope, project_quality_management, communication_stakeholders |
| Y3S1 | SE3060 | transactions_concurrency, object_relational_db, file_organization_indexing, xml_databases, nosql_big_data |
| Y3S1 | SE3050 UX | ux_foundations_process, user_research_synthesis, structuring_prototyping, visual_design_accessibility, ux_testing_heuristics, devices_trends_teams |
| Y3S1 | SE3040 Application Frameworks | af_best_practices_git, af_javascript_node, af_rest_express, af_mongodb, af_react, af_framework_selection |
| both | all other topics | not yet. Topics about calculations, scenarios and processes have few separate concepts, so the authored bank is used |

If generating ever fails for a topic, the quiz falls back to the authored bank, so a student always gets a quiz.

Flow when the student starts a quiz:

1. The twin gives the level (`nextLevel`) and the mix of Easy, Medium and Hard (`mixFor`).
2. Concept evidence is read from the student's earlier answers in this topic (right and wrong per concept, last seen).
3. Behaviour flags come from `getBehaviour` (Guessing or Rushing) and from hint use (hint share of 40% or more).
4. For each of the seven places `nextItem` chooses a concept (about 55% weak, 25% due after 7 days, the rest coverage), a form
   and the distractors, using a seed made from the session id, so the quiz can be reproduced.
5. Each question is saved in `practice_bank` as `GQ-<session>-<n>` with `generated: true`, the concept, the form, the lecture
   source, the seed and the reason. Hint, grading and feedback work exactly as for authored questions.
6. After an answer the feedback shows which lecture the question came from and why it was chosen.

Limits to state honestly: a quiz is generated when it starts, so a wrong answer changes the next quiz and not the next
question of the same quiz. "Due" is a simple 7 day rule, it does not yet use the forgetting half-life. Generated questions
are excluded from item analysis because each one is asked once. Knowledge bases are written by hand from the lecture
slide questions and are not auto-extracted. `node scripts/checkGenerator.js` checks that every fact appears in the bank
question it cites, and `node scripts/checkGeneratedQuiz.js` runs real quiz starts on an in-memory database.
Adding a topic means writing `data/lkb/<topic>.js` and listing it in `data/lkb/index.js`.
