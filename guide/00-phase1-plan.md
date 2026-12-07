# The Practical Factory Guide: Phase 1 plan

Status: draft for Mati's review, 2026-12-07. Lives alongside the book (`document/`), which stays untouched.

Working title: **Ticket to production with agents: a step-by-step guide for ADO teams**

Reader: an engineering team at Microsoft that already writes most code with AI, uses Azure DevOps (Boards, Repos, Pipelines), GitHub Copilot, SDP rings (INT, PPE, ring 0 and up), IcM for CRIs and livesite, and sometimes Azure SRE Agent. The team will read it, then build it.

Rules carried over from the book (`document/01-conventions.md`): ground claims in cited sources, Microsoft first, deterministic flowchart first and then the agentified version, plain autonomy names (Advise, Prepare, Act on approval, Act then notify, Autonomous within budget), readable Mermaid diagrams. New rule for this guide: **every chapter ends in things a team configures or builds**, not principles.

---

## 1. The big finding that shapes the plan

Checked against current docs (December 2026). The capabilities below decide how a factory on ADO can be built today.

| Capability | Works with Azure Repos? | Status | What it means for us |
|---|---|---|---|
| Copilot **coding agent** (cloud, headless, assign a work item and get a PR) | **No.** Azure Boards can send a work item to it, but only for GitHub repos: "Azure Repos ... aren't supported" | GA for GitHub repos; Boards custom-agent picker since Feb 2026 | If the code lives in Azure Repos, the cloud coding agent is not our implementer. |
| **GitHub Copilot app + Azure DevOps** (branch, commit, open PR, *Agent Merge* that fixes review comments and CI and completes the PR when policies pass) | Yes | Public preview, Nov 17 2026. **Local sessions only**, no repo allow-list, no separate audit log, actions appear under the signed-in user | Good for a developer's desk, not for an unattended factory. |
| **Copilot CLI, programmatic mode** (`copilot -p ... --allow-tool ...`) | Repo-agnostic; docs show only GitHub Actions examples | GA | Likely factory runner: a headless agent step inside an **Azure Pipelines** job. Needs a proof of concept (auth, tool allow-list, MCP to ADO). |
| **Copilot Code Review for Azure Repos** | Yes | **GA Nov 20 2026**. Auto-review via branch policy, custom instructions at org/project/repo, can reference skills, Lite/Balanced effort, $0.01/credit billed to Azure | Our first reviewer. It **comments only; it never approves or blocks**, so blocking must come from our own gates. |
| **Azure DevOps Remote MCP Server** | Yes | GA since Aug 2026, Entra ID auth | How any agent reads/writes work items, PRs, pipelines. |
| **GitHub Advanced Security for ADO + Copilot Autofix** (vulnerable dependencies, CodeQL alerts, opens a fix PR via the coding agent) | Yes | Autofix in public preview | A ready-made intake and implementer for the dependency-patching class. |
| **Dependabot** | Not native in ADO | Community extensions (e.g. paklo, formerly tinglesoftware) or Renovate | Version-bump intake needs one of these, or GHAzDO alerts, or an internal tool. |
| **Azure SRE Agent** | Has an ADO connector: "read repositories, create work items, and correlate code changes with incidents" | GA (Mar 2026) | Highly configurable: custom agents in YAML (instructions, tools, handoffs), skills, hooks, knowledge files (up to 1,000 per agent), **response plans** per incident type with an autonomy mode (Review or Autonomous). **Incident platforms listed: Azure Monitor, PagerDuty, ServiceNow. IcM is not listed.** |

Consequence for the design: **the factory's spine is an Azure Pipelines "factory pipeline"**, not a product feature. Pipelines run the agent steps, branch policies and status checks are the gates, Copilot Code Review plus custom reviewers is the review system, and the existing SDP pipeline is the ship system. Agents write the inputs and interpret the outputs; the pipeline stays deterministic. This matches what frontier teams describe (Stripe's "blueprints" of deterministic and agent nodes, Spotify Honk's verifiers), so we borrow their know-how and build it with ADO parts.

---

## 2. Proposed outline and page budget (24 pages)

### Part 0. Overview (3 pages)
- What we mean by a factory here: a closed loop from a ticket to a KPI, where every step has a gate and the gates are trusted more than the agent.
- One diagram: Mati's org PDLC (intake, definition, implementation, release readiness, safe deployment, livesite), colour-coded with what Step 1 and Step 2 cover.
- The two steps in one table: scope, what is new in each, exit criteria.
- The autonomy ladder in one table and the rule "promote one action at a time, on evidence".
- The five metrics that every agent in the guide is hill-climbed on (see Part 1).

### Part 1. Foundations both steps share (3 pages)
- **Factory home:** one place per team. An ADO work item type or tag as intake (`factory:dep-bump`, `factory:a11y`), one factory pipeline repo with the agent steps and prompts versioned, one dashboard.
- **Runner:** Copilot CLI in a pipeline job (recommended once the POC passes), with the Copilot app for interactive fallback. Tool allow-lists, a sandboxed agent pool, and a service identity (managed identity or Entra Agent ID) instead of a person's PAT.
- **Context layer, minimum version:** `AGENTS.md` / `.github/copilot-instructions.md` per repo, review instructions, a per-class "playbook" skill.
- **Trust ledger:** one record per factory run (class, PR, gates passed, reviewer findings accepted or dismissed, merged or not, reverted or not, incident linked or not). Built from ADO Analytics plus a pipeline artifact.
- **Metrics to hill-climb** (defined once, reused): run success rate (PR merged without human code edits), human edit distance, gate escape rate (defects found after merge), revert or rollback rate, review precision (comments accepted / comments made), time ticket to ring N, cost per merged change.

### Part 2. Step 1: ticket to production for a known bug class (10 pages)
Scope: dependency patches (version bumps, vulnerable packages) and accessibility bugs; single repo, no cross-service context. "Good" is known, so no spec.

1. **Focus and entry criteria** (1 p): which tickets qualify, a triage rubric, and a recommendation to start with **one** class (proposed: dependency patching first, accessibility second; see open question Q2).
2. **Today's process, no agents** (1 p): Mermaid flowchart derived from Mati's PDLC, with the Definition stage collapsed to "triage and Definition of Done".
3. **The agentified process** (1 p): same chart with agent nodes marked, and a table of agent roles with their starting rung and the evidence needed to promote them.
4. **The gate system** (2.5 p), the heart of Step 1:
   - Gates per class. Dependencies: restore and build, full tests, GHAzDO dependency and CodeQL scan, license check, breaking-change reading of the changelog, lockfile diff size limit. Accessibility: axe-core or Accessibility Insights scan of the affected page before and after, keyboard-path test, screen-reader label assertions.
   - **Gate-building agent:** writes the failing check first (repro test, a11y assertion, smoke test touching the upgraded API).
   - **Gate validation:** a gate counts only if it fails on the old code and passes on the fix (borrowed from Meta's mutation-guided and just-in-time testing). How to wire each gate as a required PR status check in ADO.
5. **The review system** (1.5 p): Copilot Code Review on every factory PR with class-specific instructions and skills; specialist review passes (security, a11y, "is this the smallest change?") as pipeline steps that post PR statuses; one human approval through branch policy. How to measure reviewer precision and tune instructions (Uber uReview, Anthropic's Claude Code review practice, Microsoft's internal AI review).
6. **The ship system** (2 p): merge, INT, PPE (E2E and synthetics), then rings with bake time and health gates in the existing SDP pipeline. When to wrap in a feature flag (UI-visible a11y changes) and when not (dependency bumps ship dark through rings). Automatic halt and rollback on health signals. **SRE Agent** response plan for "regression after factory change": investigate, link to the PR, open a repair work item, start the loop again. Flag cleanup as a generated task.
7. **Metrics, rollout and the path to more autonomy** (1 p): week-by-week plan from Advise to Act on approval; the evidence each promotion needs; the dashboard.

### Part 3. Step 2: a small feature, single PR, single repo (7 pages)
1. **Focus and entry criteria** (0.5 p).
2. **Today's process, no agents** (1 p) and **the agentified process** (1 p).
3. **Definition** (1.5 p): work item to agent-readable spec and Definition of Done (`/write-spec`, Spec Kit), acceptance tests generated from the spec, human spec review as the main gate, "specs have bugs too" checks.
4. **Architecture context: where to get it and how to keep it fresh** (1.5 p): sources (existing design docs, service catalog / Service Tree data, dependency and API contracts, TSGs, the ADO wiki, SRE Agent knowledge base); a generated `ARCHITECTURE.md` per repo refreshed by an agent on merge; freshness checks; what to feed the implementer vs. the reviewer.
5. **Design and validation** (1 p): design-review agent, story loop with tests first, monitors and TSG as part of Definition of Done (from Mati's release-readiness box), flag lifecycle including removal.
6. **Metrics for Step 2** (0.5 p): spec rework rate, acceptance tests that caught a real defect, design review findings accepted.

### Appendix (1 to 2 pages, plus templates in the repo)
- Templates: work item template per class, `AGENTS.md`, review instructions, factory pipeline YAML skeleton, rollout plan, trust-ledger record.
- Metric definitions.
- Sources (short reference codes, as in the book).

Total: 3 + 3 + 10 + 7 + 1.5 ≈ 24.5 pages.

---

## 3. Tools and sources shortlist

### 3a. Microsoft production tools (primary; verify again at write time)
| Tool | What it gives us | Where in guide | Depth needed |
|---|---|---|---|
| Azure Boards + work item templates, tags, rules | Intake, triage, Definition of Done | 1, 2.1, 3.3 | Docs fetch |
| Azure Repos branch policies, build validation, **status checks (PR Status API)** | Every gate becomes a required check | 2.4 | Docs fetch, full |
| Azure Pipelines (YAML, environments, approvals and checks, Azure Monitor alert checks) | Factory pipeline, ship gates | 1, 2.6 | Docs fetch, full |
| Copilot CLI programmatic mode + custom instructions + MCP config | Headless implementer and gate-builder in a pipeline | 1, 2.3 | Docs fetch, full + POC |
| GitHub Copilot app + Azure DevOps (Agent Merge) | Interactive fallback | 1 | Docs fetched (Nov 2026) |
| Copilot Code Review for Azure Repos | Review system | 2.5 | Docs fetch, full (instructions, skills, effort levels) |
| Azure DevOps Remote MCP Server | Agent access to ADO | 1 | Docs fetch |
| GHAzDO (dependency scanning, CodeQL, secret scanning) + Copilot Autofix | Dependency class intake, security gate | 2.4 | Docs fetch, full |
| Dependabot for ADO (community) or Renovate | Version-bump intake | 2.1 | Compare; pick one |
| Accessibility Insights (web, CLI/action), axe-core + Playwright | A11y gates | 2.4 | Docs fetch |
| Azure App Configuration feature flags + telemetry | Flags for UI changes, if no internal flag system | 2.6, 3.5 | Docs fetch |
| Azure Monitor / Application Insights alerts | Health signals for ring gates | 2.6 | Docs fetch |
| **Azure SRE Agent** (custom agents, skills, hooks, response plans, ADO connector, knowledge) | Post-deploy watch, regression triage, repair work items | 2.6, 3.4 | Docs fetch, full; plus IcM question |
| Entra Agent ID / managed identity | Agent identity in pipelines | 1 | Already in book sources |

### 3b. Frontier know-how worth fetching in full (ranked)
Most of these are extracts today. "Full" means the complete post or transcript, read for the practical details (prompts, gate designs, numbers, failure modes).

| Source | Why it is worth it | Feeds | Today |
|---|---|---|---|
| **MS-CCA-DOTNET** (Toub, 10 months of Copilot coding agent in dotnet/runtime) | Which task types succeed, how maintainers scope work, revert rates. Closest analogue to our teams | 1, 2.7 | Partly summary; re-fetch |
| **MS-FUNCTIONS-INCIDENTS** (Azure Functions: coding agents for CRIs) | Microsoft team taking CRIs to fixes with agents; IcM-adjacent | 2.6 | Extract; re-fetch |
| **MS-SRE-BUILD** + SRE Agent docs | How Microsoft configures response plans and specialist agents | 2.6 | Note; fetch docs |
| **MS-AICR** (Microsoft's internal AI code review) | Review comment categories, acceptance rates | 2.5 | Note; re-fetch |
| **SPOTIFY-HONK 1 to 3** | Background agent for fleet-wide dependency and migration PRs; verifiers; LLM judge; what broke | 2.4, 2.5 | Note; re-fetch all parts |
| **STRIPE-MINIONS** (+ CM-STRIPE-MINIONS full transcript) | Blueprint pattern: deterministic nodes plus agent nodes, CI-round limits | 1, 2.3 | Note + full video; re-read |
| **META-JITTESTING**, **META-ACH** | Gate-building agent: tests that must fail before and pass after | 2.4 | Extract; re-fetch |
| **AIE-UREVIEW**, **AN-CODE-REVIEW**, **AIE-ROBINHOOD-REVIEW** | Multi-pass review, precision tuning, who reviews the bots | 2.5 | Extracts; fetch transcripts/full post |
| **AIE-RECOVERY-TESTED**, **LD-SCARIEST-CODE** | Ship system: recovery tested before ship; flags in a factory | 2.6 | Extracts; re-fetch |
| **CF-ASTRO-FACTORY** | A factory that drives a bug backlog to zero; triage rubric | 2.1 | Extract; re-fetch |
| **UBER-SKILL-EVALS**, **AIE-EVALS-EVOLVED**, **AIE-EARNING-AUTONOMY** | How to hill-climb agents and promote autonomy | 1, 2.7 | Extracts; re-fetch |
| **OAI-PROD-MONITORING** | Agents watching production after rollout | 2.6 | Extract; re-fetch |
| **STRIPE-PM-FACTORY**, **AIE-SPECS-HAVE-BUGS**, **MS-SPEC** | Step 2 definition and spec checks | 3.3 | Extracts; re-fetch |
| **CM-ANTHROPIC-LARGE-CB**, **AIE-SOURCEGRAPH-BIG-CODEBASES**, **AN-HARNESS-2** | Step 2 architecture context in large codebases | 3.4 | Full / extract |
| **AN-RUST-MIGRATION** (full) | Verification-first migration on a production API | 2.4, 3.5 | Full already |

Not planned for this guide: general factory essays (Shapiro, Yegge, Osmani, WorkOS), agent containment and security posts, Git scaling, persistent agents, IDC value study, most Cole Medin videos.

---

## 4. Open questions

**Blocking the design**
1. **Where does the code live?** Azure Repos, GitHub, or both? If Azure Repos, the cloud Copilot coding agent is out, and the runner is Copilot CLI in a pipeline (POC needed) or the Copilot app locally.
2. **Which bug class goes first?** Recommendation: dependency patching. Its verifiers are strong (build, tests, scans), intake tools exist (GHAzDO, Autofix, Dependabot-for-ADO), and it exercises the ship system because runtime risk is real. Accessibility second, to prove the pattern generalises to UI and flags.
3. **Which agent implements today**, and which "code review agent" do you have: Copilot Code Review for Azure Repos, or an internal one? Can your team edit its instructions?
4. **SRE Agent and IcM:** public docs list Azure Monitor, PagerDuty and ServiceNow as incident platforms, not IcM. How is your SRE Agent connected to IcM today, and who owns its configuration (response plans, custom agents)?

**Needed for Part 2.6 (ship system)**
5. How do you deploy today: Ev2/SDP driven from ADO pipelines? Are ring health gates automatic (bake time plus metrics) or manual sign-off?
6. Which feature flag system: an internal one (for example ECS or ExP) or Azure App Configuration?
7. Is there a pilot service in mind (UI or backend, how many rings, PPE available)?

**Constraints**
8. Can a pipeline run an agent with a service identity, and what do SFI and compliance require for agent-authored PRs (two-person review, signed commits)?
9. Internal tools I cannot see from outside (Component Governance, internal a11y tooling, Service Tree, internal agent platforms such as the 1ES agentic platform): which do your teams use? I will treat them as named slots in the guide unless you can share docs.

**Format**
10. Output: Markdown in the repo built to PDF with the book's existing pipeline (proposed), or a Claude Doc?

---

## 5. Proposed next phases
- **Phase 2:** re-fetch the ranked sources in full (raw files, complete text) and the Microsoft docs in 3a; write a one-page Copilot-CLI-in-Azure-Pipelines POC spec.
- **Phase 3:** write Part 0, Part 1 and Part 2 (Step 1) with diagrams; QC (grounding and reader judge as in the book); check in.
- **Phase 4:** Part 3 (Step 2) and appendix; build the PDF.

## Sources checked for this plan (December 2026)
- Use GitHub Copilot with Azure Boards: https://learn.microsoft.com/en-us/azure/devops/boards/github/work-item-integration-github-copilot?view=azure-devops
- Azure Boards custom agents (Sprint 269): https://learn.microsoft.com/en-us/azure/devops/release-notes/2026/sprint-269-update
- Azure DevOps and GitHub: start your agentic journey where you are: https://devblogs.microsoft.com/devops/azure-devops-and-github-start-your-agentic-journey-where-you-are/
- Manage Azure DevOps work in the Copilot app: https://docs.github.com/en/copilot/how-tos/github-copilot-app/manage-azure-devops-work
- Copilot Code Reviews for Azure Repos is GA: https://devblogs.microsoft.com/devops/copilot-code-reviews-for-azure-repos-is-generally-available/
- Sprint 275 (Copilot code review preview, Autofix): https://learn.microsoft.com/en-us/azure/devops/release-notes/2026/sprint-275-update
- Run Copilot CLI programmatically: https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically
- SRE Agent custom agents: https://learn.microsoft.com/en-us/azure/sre-agent/sub-agents
- SRE Agent incident platforms: https://learn.microsoft.com/azure/sre-agent/incident-platforms
- SRE Agent Azure DevOps connector: https://learn.microsoft.com/azure/sre-agent/azure-devops-connector
- Dependabot for Azure DevOps (community): https://github.com/mburumaxwell/dependabot-azure-devops

---

## 6. Decisions from Mati (2026-12-07) and what changed

1. Code is in **Azure Repos**. The cloud Copilot coding agent can't be assigned work directly. Two production paths do run agents inside Azure Pipelines on Azure Repos: **GHAzDO Agentic Autofix** (public preview, Nov 2026; runs the Copilot coding agent in a pipeline job under a dedicated Copilot identity, opens a PR, reads `.github/skills`) and headless CLIs (Agency, Copilot CLI).
2. **Dependency patching first**, accessibility second.
3. The review agent is **Agency** (the 1ES agent platform; Agency Review succeeds PR Assistant). Domain reviewers are `.agent.md` files registered in `agency.toml`, with rules as skills and triggers in `.azuredevops/policies/agency-triggers.yml`. Blocking findings are posted as Active threads, so the "comment resolution" branch policy turns them into a gate.
4. SRE Agent already runs on new IcM incidents, enriches the card and adds a tag. Step 1 adds a factory-regression custom agent and a repair loop.
5. Deploys use **Ev2**: a pre-production stamp, then production stamps. There are no rings. Gradual exposure comes from **ECS** flights. ECS can't flight a library version, so Step 1 proposes **stamp waves** in the Ev2 rollout, plus health gates.

Other findings: the "Dependabot for Azure DevOps" extension (paklo) is archived and unmaintained, so use **Renovate** for routine version bumps.

Draft written: `sections/2-step1-dependency-patching.md` (Part 2, about 4,100 words). Deep notes: `sources/01-step1-deep-notes.md`.
