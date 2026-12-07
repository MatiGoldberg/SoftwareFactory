# Part 3. Step 2: a small feature, one PR, one repo

> **Takeaway:** In Step 1 the definition of "good" came for free. In Step 2 you have to write it down, and the spec review becomes the most valuable human hour in the loop. Agents can draft the spec, the design and the code. Only people can decide what the feature should do.

Step 2 reuses everything from Step 1: the factory pipeline, verifiers, Agency reviewers, branch policies, health gates, SRE Agent loop and trust ledger. This part covers only what is new.

## 3.1 Focus and entry criteria

**New in this step:** a definition stage (spec, Definition of Done, acceptance tests), architecture context, design review, monitors and TSGs as part of the change, and gradual exposure through ECS flights.

| Criterion | Rule for v1 | Why |
|---|---|---|
| Size | Fits in one PR in one repo; the agent's plan has at most about 5 stories | Keeps review possible; larger work splits into several Step 2 runs |
| Contracts | No change to another service's API, or additive changes only | No cross-service coordination yet |
| Exposure | Ships dark behind an ECS flight | Lets exposure be gradual inside each stamp |
| Owner | A named PM or engineer owns the spec and approves it | Specs need an owner who decides intent |
| Metric | The work item names the metric that proves impact | From our PDLC: "Find the metric that proves the impact" |

## 3.2 Today's process, no agents

This is the feature path through our PDLC, simplified to one PR and our stamps.

```mermaid
flowchart TD
  subgraph S1["Define"]
    direction LR
    A(["Feature<br/>request"]) --> B["Spec and<br/>DoD"] --> C["Human<br/>review"] --> D["High-level<br/>design"]
  end
  subgraph S2["Build"]
    direction LR
    E["Stories +<br/>plan"] --> F["Story loop:<br/>test, code"] --> G["PR +<br/>reviews"] --> H["Risk review,<br/>merge"]
  end
  subgraph S3["Ready and ship"]
    direction LR
    I["Pre-prod:<br/>E2E, monitors"] --> J["TSG, bug<br/>bash"] --> K(["Prod stamps,<br/>ECS flight"])
  end
  S1 --> S2 --> S3
```

Human gates today: spec review, design review, code review, risk assessment, and the bug bash. Monitors and TSGs are often written late or not at all, and flights are ramped by hand.

## 3.3 The agentified process

```mermaid
flowchart TD
  subgraph S1["Define"]
    direction LR
    A(["Work item"]) --> B["Spec<br/>agent"]:::agent --> C["Spec<br/>checker"]:::agent --> D["Spec<br/>approval"]
  end
  subgraph S2["Design and build"]
    direction LR
    E["Design<br/>agent"]:::agent --> F["Design<br/>approval"] --> G["Story<br/>loop"]:::agent --> H["Verifiers"]
  end
  subgraph S3["Review and ship"]
    direction LR
    I["Review agents<br/>+ risk tier"]:::agent --> J["Human<br/>approval"] --> K(["ECS flight<br/>stages"])
  end
  S1 --> S2 --> S3
  classDef agent fill:#fde7c8,stroke:#d9822b,color:#111
```
*Orange nodes are agents. There are three human decisions: the spec, the design and the merge. Exposure is staged by flight gates.*

| Agent role | Slash command in our PDLC | Starting rung | Promote when |
|---|---|---|---|
| Spec agent | `/write-spec` | Prepare (L1): drafts; the owner edits and submits | Spec rework after approval falls below 20% |
| Spec checker | `/review-spec` | Advise (L0) | Its ambiguity flags are accepted more than 60% of the time |
| Design agent | `/implement` (design phase), `/review-design` | Prepare (L1) | Design reviews close in one round |
| Story loop | `/implement` | Act on approval (L2): PR merged by a human | Acceptance tests pass on the first CI round in most runs |
| Review agents | `/code-review` | Act, then notify (L3) for blocking threads | Precision above 70% per reviewer |
| Rollout agent | `/ship` | Act on approval (L2): proposes each flight step | Ten clean rollouts, then Act, then notify (L3) for halts |

## 3.4 Definition: the spec is the gate

### Writing the spec

The spec agent turns the work item into an agent-readable spec. It **interviews the owner** before writing, the same way Stripe's payment-method factory starts with a planning agent that "interviews the engineer" and maps each plan step to one prompt and one PR [STRIPE-PM-FACTORY].

Use **GitHub Spec Kit** conventions rather than inventing a format: a `constitution.md` of non-negotiable project principles, then a spec ("what and why"), a plan, and tasks, as plain Markdown in a `specs/` folder that is versioned with the code [MS-SPEC]. The spec must contain:
- the user-visible behavior, written as acceptance criteria (Given, When, Then),
- what is explicitly out of scope,
- the ECS flight name and the audience for each stage,
- the impact metric, the guardrail metrics, and their current baselines,
- the failure modes the owner cares about (they become monitors in 3.6).

### Checking the spec

Specs have bugs too. An AWS automated-reasoning talk describes three kinds: conflicts between sentences, single-sentence problems (vague verbs, unstated conditions), and gaps such as states that no rule covers. Its practical trick is to translate the same requirement several times and compare the meanings; where the readings differ, the tool asks the author instead of picking one, because "Better code generation cannot settle which business rule the author actually meant" [AIE-SPECS-HAVE-BUGS]. Our `/review-spec` agent does the light version:

1. Generate five independent interpretations of each acceptance criterion as test outlines.
2. Where they disagree, raise a question to the owner with the competing readings.
3. List states and inputs that no criterion covers.
4. Check the spec against `constitution.md` and the architecture context (3.5).

**The human spec approval is the most important gate in Step 2.** It is where intent is fixed. Make it a required approval on the spec PR or work item, by the named owner.

### Acceptance tests before code

From the approved spec, the agent writes the acceptance tests first, in the same PR as the spec or as the first commit of the feature PR. Apply the Step 1 validity rule: each acceptance test **must fail on `main`** (the behavior does not exist yet) and must test behavior through public interfaces. A test that passes before the feature exists tests nothing. Meta's per-diff test generation uses the same principle of keeping only tests that tell the change apart from its parent [META-JITTEST].

## 3.5 Architecture context: where it comes from and how it stays fresh

Agents only know what they can read. OpenAI's harness-engineering team put it bluntly: anything not in the repo is invisible to the agent, so knowledge has to be encoded there [OAI-HARNESS]. Our context has four layers.

| Layer | What it holds | Where it lives | Who keeps it fresh |
|---|---|---|---|
| 1. Repo map | Build and test commands, folder map, conventions, "do not touch" areas | `AGENTS.md` at the root (about 100 lines, a map, not a manual [OAI-HARNESS]) plus `AGENTS.md` in subfolders | Every PR that changes structure; doc-gardening agent |
| 2. Architecture | Components, data flow, dependencies, ECS flights in use, stamp topology, SLOs | `docs/architecture.md` and `docs/decisions/` (ADRs) | Design agent updates it in the same PR as the change |
| 3. Service facts | Owners, upstream and downstream services, dashboards, alert rules, on-call | Generated `docs/service.md` from the service catalog (Service Tree or equivalent) | A scheduled pipeline regenerates it; never hand-edited |
| 4. Operations | TSGs, past incidents, known failure modes | `docs/tsg/` in the repo, plus SRE Agent knowledge files | The repair loop (2.6) adds lessons after each incident |

**Layering matters.** Root rules load every time, and subfolder rules load only when the agent works there. Skills load only when their description matches the task. This progressive disclosure is how Anthropic's guidance keeps large codebases workable without one huge rules file [CM-ANTHROPIC-LARGE-CB]. Stripe does the same with rule files scoped to directories, which are attached as the agent moves through the tree [STRIPE-MINIONS-2].

**How it stays fresh.** Stale context is worse than none, because the agent trusts it. Use three mechanisms:
1. **Same-PR rule.** The `/review-design` reviewer blocks a PR that changes a component boundary, a dependency or a flight without updating `docs/architecture.md`.
2. **Doc-gardening agent.** A weekly pipeline compares the docs with the code (dependency lists, folder map, flight names) and opens a fix-up PR. OpenAI runs a "doc-gardening" agent and lint checks that the knowledge base is current and cross-linked [OAI-HARNESS].
3. **End-of-run reflection.** After each factory run, a short headless pass proposes rule or skill updates from what the agent struggled with. This is a stop hook that proposes `CLAUDE.md` updates in the Anthropic pattern [CM-ANTHROPIC-LARGE-CB], and the observer-agent loop in Stripe's factory, where transcripts and review comments turn into prompt improvements [STRIPE-PM-FACTORY]. Humans accept or reject the proposals.

**What to give each agent.** The implementer gets layers 1 and 2 plus the spec. Reviewers get layers 1 to 3. SRE Agent gets layers 3 and 4 as knowledge files. Code search across the repo goes through the Azure DevOps MCP Server, which is GA [ADO-MCP].

[GAP: our service catalog source (Service Tree or similar), its API, and which fields to generate into `docs/service.md`. Internal; to fill by the team.]

## 3.6 Design and validation

### Design

The design agent writes a short high-level design into the PR (`docs/decisions/NNNN-<feature>.md`): the components touched, the data changes, the flight wiring, the failure modes and how each is detected, and the rollback path. The human design approval checks three things only: does it fit the architecture, is the blast radius contained, and can it be turned off. Architecture is where coding agents are weakest. In dotnet/runtime, the Copilot coding agent was strong at well-specified implementation and weaker at architecture and API-shape decisions [MS-CCA-DOTNET].

### The story loop

The plan splits the feature into stories, each one a commit in the same PR: write or extend tests, implement, then build, test and validate, as in our PDLC's story loop. Use the Step 1 blueprint rules: deterministic verifiers after every story, a cap on CI rounds, and an agent node only for fixing failures [STRIPE-MINIONS-2]. Stripe's factory moved coordination out of the LLM into code because an LLM orchestrator was slow, costly and "sometimes implemented steps itself": "predictable coordination is better implemented in code" [STRIPE-PM-FACTORY].

### Review and risk

Our PDLC already lists what review must cover: coding accuracy and simplicity, test coverage and fidelity, alignment to spec, security, compliance, accessibility, containment and blast radius, logs, traces and metrics, synthetics, and SME review. Map each item to an Agency domain reviewer or a verifier, so no item depends on a reviewer remembering it:

| Review item | Owner |
|---|---|
| Alignment to spec | Spec-alignment reviewer: each acceptance criterion maps to a passing test |
| Test coverage and fidelity | Verifier: acceptance tests validated (3.4); coverage on changed lines |
| Security, compliance | Existing security rules, GHAzDO, compliance reviewer |
| Accessibility | a11y reviewer plus axe checks (from Step 1's second class) |
| Containment and blast radius | Flight-wiring reviewer: new code paths reachable only through the flight |
| Logs, traces, metrics | Observability reviewer: each failure mode in the design has a signal |
| SME review | Human, required by path for sensitive areas |

Then a **risk-tier step** sets the number of human approvals. Anthropic scales human approval by risk: none for low-risk changes once checks are green, one for medium and two for high [AN-CODE-REVIEW]. For Step 2 start at one for all, and let the ledger justify any change.

### Release readiness: monitors and TSGs are part of the change

Our PDLC puts monitors, the TSG and a monitor drill in release readiness. In the factory they ship **in the same PR**:
- **Monitors as code** for each failure mode in the design, scoped to the flight so they compare treatment with control.
- **A TSG** in `docs/tsg/` that SRE Agent can load as knowledge.
- **A monitor fidelity check** in the pre-production stamp: inject each failure mode (for example, force the dependency call to fail under the flight) and require the monitor to fire. This is the gate-validation idea from Step 1 applied to monitors: a monitor that never fires on a known failure is not a gate.

### Gradual exposure with ECS

ECS is the right dial for features. Microsoft's controlled-rollout research "applies controlled experimentation to each ring of a traditional phased rollout" and found teams benefit most when the two are integrated [MS-SAFE-VELOCITY]. Use the stamps as rings, and use flight stages inside them:

| Stage | Audience | Bake | Exit gate |
|---|---|---|---|
| 0 | Pre-production stamp, flight 100% | 4 h | Acceptance and E2E green; monitor drill passed |
| 1 | Prod, internal users only | 24 h | Treatment vs control: errors and latency within guardrail |
| 2 | Prod, 5% | 24 h | Same, plus impact metric moving the right way or flat |
| 3 | Prod, 25%, then 100% | 24 h each | Same |

The rollout agent proposes each step with the evidence, and a human clicks to advance it (Act on approval). Halting is automatic from the start: a guardrail breach turns the flight off, which is reversible. [GAP: whether ECS exposes an API for automated stage changes and treatment-vs-control metrics. Internal; to fill by the team.]

**Flag removal closes the loop.** When the flight has been at 100% for 14 days with no incident linked by SRE Agent, the factory opens a Step 1-sized work item, "remove flight X", with the code paths to delete. It goes through the same gates. Our PDLC already has this step ("New task: phase out FF"); the factory makes it automatic.

## 3.7 Metrics for Step 2

| Metric | Definition | Hill-climbs |
|---|---|---|
| Spec rework rate | Spec changes after approval / specs | Spec agent, spec checker |
| Ambiguity flag acceptance | Spec-checker questions the owner agreed were real / questions raised | Spec checker |
| Acceptance escape rate | Defects found after merge that an acceptance criterion should have caught | Spec and test generation |
| Design rounds | Human design review rounds to approval | Design agent, architecture docs |
| Context staleness | Doc-gardening PRs per week; reviewer blocks for missing doc updates | Context layer |
| Monitor fidelity | Monitors that fired in the drill / monitors added | Observability reviewer |
| Flight rollback rate | Flights halted / flights started | Whole loop |
| Time to flag removal | Flight at 100% to code removed | Flag-removal loop |
| Impact | The work item's impact metric at 100% exposure vs baseline | The goal of the loop |

The last row is the reason the factory exists. A feature that ships cleanly and does not move its metric is a finished run, not a success. Record both in the trust ledger.

## Sources cited in this part

| ID | Source |
|---|---|
| ADO-MCP | Azure DevOps Remote MCP Server, GA since August 2026 (Azure DevOps Blog, 2026-11) |
| AIE-SPECS-HAVE-BUGS | Specs have bugs too, Rajath Kotyal (AWS), AI Engineer CODE 2026 |
| AN-CODE-REVIEW | How the Claude Code team does code review, Anthropic, 2026-10 |
| CM-ANTHROPIC-LARGE-CB | Cole Medin on Anthropic's guidance for large codebases (video transcript), 2026-05 |
| META-JITTEST | JiTTesting at full scale, Meta, 2026-10 |
| MS-CCA-DOTNET | Ten months with Copilot Coding Agent in dotnet/runtime, .NET Blog, 2026-03 |
| MS-SAFE-VELOCITY | Safe Velocity: controlled rollout, Microsoft Research, ICSE SEIP 2020 |
| MS-SPEC | Spec-driven development with GitHub Spec Kit, Microsoft for Developers, 2025 |
| OAI-HARNESS | Harness engineering, OpenAI, 2026-02 |
| STRIPE-MINIONS-2 | Minions part 2, Stripe, 2026 |
| STRIPE-PM-FACTORY | Stripe's Payment Method Factory, Stripe, 2026-09 |

### Open gaps
- Service catalog source and API for generating `docs/service.md`.
- ECS automation API for flight stages and treatment-vs-control metrics.
- Whether our `/write-spec`, `/review-spec`, `/implement`, `/review-design`, `/code-review` and `/ship` commands already exist as Agency skills, and where.
