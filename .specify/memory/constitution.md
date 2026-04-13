<!--
## Sync Impact Report

**Version Change**: [TEMPLATE] → 1.0.0
**Bump Rationale**: Initial ratification — MAJOR version 1.0.0 establishes baseline governance.

### Modified Principles
- [PRINCIPLE_1_NAME] → I. Single Responsibility (new)
- [PRINCIPLE_2_NAME] → II. Open/Closed (new)
- [PRINCIPLE_3_NAME] → III. Liskov Substitution (new)
- [PRINCIPLE_4_NAME] → IV. Interface Segregation (new)
- [PRINCIPLE_5_NAME] → V. Dependency Inversion (new)

### Added Sections
- Core Principles (SOLID)
- Clean Code Standards
- Development Workflow
- Governance

### Removed Sections
- None (first ratification)

### Templates Requiring Updates
- ✅ plan-template.md — Constitution Check section references these principles
- ✅ spec-template.md — No automated testing constraint reflected in User Scenarios
- ✅ tasks-template.md — Test tasks are OPTIONAL (already correctly marked)

### Deferred Items
- None
-->

# ChatBook Web Constitution

## Core Principles

### I. Single Responsibility
Every module, class, component, and function MUST have exactly one reason to change.
A unit of code is responsible for one and only one piece of behavior. When a unit
starts to serve multiple purposes, it MUST be split. Mixing UI rendering with data
fetching, or business logic with persistence, is a violation of this principle.

**Rationale**: Code with a single responsibility is easier to read, name, and
replace. It constrains the blast radius of any change and keeps cognitive load low.

### II. Open/Closed
Software entities (modules, classes, components) MUST be open for extension and
closed for modification. New behavior is added by composing new code, not by
editing existing, working code. Feature flags, inheritance, composition, and
higher-order functions are the preferred extension mechanisms.

**Rationale**: Modifying tested, working code introduces regression risk.
Extension-first design reduces that risk and forces deliberate API design.

### III. Liskov Substitution
Any implementation of an interface or abstraction MUST be substitutable for its
base type without altering the correctness of the program. Subtypes MUST honor
all contracts and invariants of their base type. Implementations that narrow
inputs, widen outputs, or throw unexpectedly where the base type does not are
violations.

**Rationale**: Reliable polymorphism is the foundation of composable systems.
Violations create hidden coupling and hard-to-diagnose runtime failures.

### IV. Interface Segregation
No client MUST be forced to depend on methods or properties it does not use.
Large, monolithic interfaces MUST be split into smaller, role-specific contracts.
Components and modules declare only the dependencies they actually need.

**Rationale**: Lean interfaces reduce coupling, simplify mocking in manual
testing, and make the dependency graph explicit and navigable.

### V. Dependency Inversion
High-level modules MUST NOT depend on low-level modules. Both MUST depend on
abstractions. Abstractions MUST NOT depend on details; details MUST depend on
abstractions. Concrete implementations are injected from the outside; modules
never instantiate their own dependencies.

**Rationale**: Inversion of control decouples business logic from infrastructure
(APIs, storage, third-party SDKs), making each layer independently replaceable.

## Clean Code Standards

Code in this project MUST meet the following quality bar at all times:

- **Naming**: Names MUST be intention-revealing. Abbreviations and single-letter
  variables (except loop counters) are forbidden. Boolean names MUST read as
  predicates (`isLoading`, `hasError`).
- **Functions**: Functions MUST do one thing, be named with a verb, and fit within
  a single screen (~40 lines). Functions with more than three parameters MUST use
  an options object or named struct.
- **Comments**: Code MUST explain itself through naming and structure. Comments
  are reserved for non-obvious *why* explanations — not *what* descriptions.
  Commented-out code is forbidden; use version control instead.
- **No Dead Code**: Unused variables, imports, exports, and branches MUST be
  removed before any merge. Speculative code for future requirements is forbidden.
- **Consistent Formatting**: All code MUST pass the project's linter and formatter
  on commit. No manual style debates — tooling decides.
- **DRY (Don't Repeat Yourself)**: Logic duplicated in two or more places MUST be
  extracted. Copy-paste across files is a code smell requiring immediate
  refactoring.
- **No Magic Values**: Literals used more than once or that carry business meaning
  MUST be extracted to named constants.
- **Error Handling**: Errors MUST be handled explicitly at the boundary where they
  can be meaningfully acted upon. Silent swallowing of errors (`catch {}`) is
  forbidden.

## Development Workflow

- **No Automated Tests**: This project does not use automated test suites.
  Verification is performed through manual testing, code review, and acceptance
  scenarios defined in feature specifications.
- **Code Review**: Every change MUST be reviewed against the SOLID principles and
  Clean Code Standards above before merge. The reviewer MUST verify the
  Constitution Check in each plan.
- **Incremental Delivery**: Features MUST be delivered as independently runnable
  increments, validated manually before the next user story begins.
- **Simplicity First**: The simplest solution that satisfies the requirement is
  the correct solution. Gold-plating, over-engineering, and premature optimization
  are violations of this constitution.
- **One Thing at a Time**: Work in progress MUST be committed before switching
  context to a new feature or fix. Unfinished code does not ship.

## Governance

This constitution supersedes all other project guidelines. Any practice that
contradicts a principle stated here MUST be updated to comply.

**Amendment procedure**:
1. Propose the change in a dedicated PR with rationale and migration path.
2. Obtain approval from at least one senior contributor.
3. Update this file, increment the version, and update `LAST_AMENDED_DATE`.
4. Propagate changes to affected templates and run-time guidance documents.

**Versioning policy** (semantic):
- MAJOR: Backward-incompatible removal or redefinition of a principle.
- MINOR: New principle or section added.
- PATCH: Clarification, wording fix, or non-semantic refinement.

**Compliance review**: The Constitution Check in every `plan.md` is the gating
mechanism. Plans that cannot demonstrate compliance MUST NOT proceed to
implementation without an explicit documented waiver.

**Version**: 1.0.0 | **Ratified**: 2026-04-13 | **Last Amended**: 2026-04-13
