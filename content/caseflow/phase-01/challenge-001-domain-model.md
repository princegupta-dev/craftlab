# Challenge 001 — Model the Investigation Domain

- Path: `caseflow`
- Phase: `01 — Requirements and architecture`
- Difficulty variants: Beginner, Intermediate, Advanced
- Status: Draft; evaluator not yet implemented

## Scenario
A public-sector investigation team needs a case management platform. Authorized staff create investigations, assign investigators, record subjects and evidence, and move cases through a controlled lifecycle. Supervisors need to review assignments and decisions. The system must preserve an auditable history of important changes.

This is a synthetic learning scenario. It is not affiliated with, or based on access to, any government agency's confidential systems.

## Learning objectives
By completing this challenge, you should be able to:
- Convert a narrative into explicit domain requirements.
- Identify entities, attributes and relationships.
- Distinguish current state from historical events.
- Choose primary keys, foreign keys and uniqueness constraints.
- Explain normalization and important integrity rules.
- Document unresolved assumptions instead of silently inventing requirements.

## Functional requirements
1. An authorized user can create an investigation with a reference, title, description, priority and initial status.
2. An investigation can have one or more assigned investigators over its lifetime.
3. An investigation can be associated with multiple subjects and evidence records.
4. Status changes must follow an explicitly defined lifecycle; arbitrary status strings are not accepted.
5. Important changes must be attributable to an actor and timestamp.
6. A user may participate in more than one role, subject to authorization rules defined in a later phase.
7. Deleting an investigation must not silently erase its audit history.

## Your tasks
1. Write down the domain assumptions and questions that need product-owner clarification.
2. Identify the core entities and explain why each exists.
3. Draw an ER diagram with cardinalities.
4. Define identifiers and relationships.
5. Identify candidate unique constraints and indexes, explaining their purpose.
6. Model lifecycle transitions and decide how historical changes are represented.
7. Explain which data should be normalized and whether any deliberate denormalization is justified.
8. Save the model and decision notes in your repository under `docs/domain/`.

## Difficulty variants

### Beginner — Guided
- Use the provided requirements and glossary.
- Identify at least five core entities.
- Draw the relationships and mark one-to-many or many-to-many cardinalities.
- Explain primary keys and foreign keys in your own words.
- Include at least three assumptions requiring clarification.

### Intermediate — Independent
- Produce a complete ERD and relational table proposal.
- Define lifecycle transitions and historical tracking.
- Propose unique constraints, foreign keys and indexes.
- Explain normalization choices and deletion behavior.
- Identify at least five integrity risks and how the schema prevents them.

### Advanced — Review-ready
- Complete the intermediate requirements.
- Evaluate concurrency risks around assignment and lifecycle changes.
- Propose transaction boundaries and locking requirements for later implementation.
- Identify tenant/organizational isolation assumptions without prematurely adding arbitrary tenant columns.
- Provide an ADR for at least one non-obvious modelling decision.
- Describe how the model can evolve without destroying historical meaning.

## Acceptance criteria
- [ ] Every entity has a clear purpose and identifier.
- [ ] Relationships and cardinalities are explicit.
- [ ] Referential integrity rules are documented.
- [ ] Investigation lifecycle states and valid transitions are documented.
- [ ] Historical/audit requirements are represented.
- [ ] Uniqueness and indexing decisions have justifications.
- [ ] Assumptions and unresolved questions are visible.
- [ ] The ERD and decision notes are committed to GitHub.

## Progressive hints
1. Start with nouns in the scenario, but do not assume every noun must become a table.
2. Ask whether a relationship needs its own attributes or history; if so, it may deserve an associative entity.
3. Separate the current investigation status from the events explaining how it reached that status.
4. Think carefully about whether deleting a user should delete the historical record of their actions.
5. For every index, state the query or constraint it supports; avoid indexing every column.

## Submission evidence
- Git commit SHA.
- ER diagram source (Mermaid, dbdiagram, or equivalent).
- Domain assumptions and unresolved questions.
- Table/constraint proposal.
- Architecture decision record where applicable.

## Evaluation policy
This first challenge is initially reviewed manually. Automated repository evaluation will be added after the CraftLab submission and evaluator pipeline exists. Passing a diagram syntax check alone will not prove domain correctness.
