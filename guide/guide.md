# Ticket to production with agents: a step-by-step guide for ADO teams

*Draft, December 2026. For engineering teams on Azure DevOps, Ev2 and ECS who already write most of their code with AI and want to build their first software factory.*

## Part 0. Overview

### What we mean by a factory

Most of our code is already written by AI. What we lack is the process around it. Each engineer runs their own agent their own way. Review agents run, but nobody tunes them. SRE Agent enriches incidents, but nothing feeds that back into how we build.

In this guide a **software factory** is a closed loop. A ticket goes in. Agents do the work inside a pipeline of gates. The change ships gradually and safely. The loop watches production and opens new work if something is wrong. It succeeds when the change reaches its goal, such as a vulnerability closed or a metric moved, with less human time and no more incidents.

The factory has three rules:
1. **The pipeline is deterministic and the agents work around it.** Agents write inputs (code, tests, specs, findings) and interpret outputs (failures, incidents). Gates, merges and rollouts are code and policy.
2. **We trust gates, not agents.** Every gate is checked, too. A test must fail when the code is broken. A monitor must fire when the failure happens.
3. **Autonomy is earned per action, on evidence.** Each action starts low on the ladder and moves up only when its record shows it should (1.6).

### Where the factory sits in our PDLC

The chart below is our PDLC. Step 1 covers a known bug class from intake to production, and skips the definition stage because "good" is already known. Step 2 adds the definition, design and release-readiness stages for a small feature.

```mermaid
flowchart TD
  A["Intake: work item or alert"] --> B["Definition: spec, DoD"]:::s2
  B --> C["Implementation: code, review"]:::s1
  C --> D["Release readiness: monitors"]:::s2
  D --> E["Safe deployment: Ev2, ECS"]:::s1
  E --> F["Livesite: IcM, SRE Agent"]:::s1
  F -.->|repair item| A
  classDef s1 fill:#dbeafe,stroke:#1d4ed8,color:#111
  classDef s2 fill:#fde7c8,stroke:#d9822b,color:#111
```
*Blue: built in Step 1. Orange: added in Step 2. Step 2 also deepens the blue stages.*

### The two steps

| | Step 1: known bug class (Part 2) | Step 2: small feature (Part 3) |
|---|---|---|
| Scope | Dependency patches first, accessibility bugs second; one repo | One PR, one repo, no cross-service contract changes |
| Definition | None needed: "good" is known | Spec, Definition of Done, acceptance tests |
| What's new | Gates and a gate-building agent, review agents that block, stamp waves with health gates, SRE Agent regression loop | Spec checking, architecture context, design review, monitors and TSGs in the PR, ECS flight stages, flag removal |
| Human decisions | One PR approval | Spec, design, PR approval, each flight step |
| Exit criteria | 30 runs, escape rate zero, run success above 70%; low-risk bumps auto-complete | 10 features shipped through flights with monitors that passed the drill |
| Time to build | About 8 weeks | About 8 weeks after Step 1 |

### What we build on

We don't build a platform. Every part of the factory is an existing Microsoft product or an internal platform we already use:

| Job | Product |
|---|---|
| Intake | Azure Boards tags; GHAzDO dependency alerts; Renovate on Azure Pipelines |
| Agent runner | GHAzDO Agentic Autofix (public preview); Agency CLI or Copilot CLI in a pipeline job |
| Gates | Azure Pipelines plus required PR status checks and branch policies in Azure Repos |
| Review | Agency Review with our domain reviewers; blocking findings stay as active threads |
| Ship | Ev2 stamps split into waves; ECS flights for features; Azure Pipelines checks for health |
| Livesite | IcM plus Azure SRE Agent custom agents and response plans |
| Agent access to ADO | Azure DevOps Remote MCP Server (GA) |

Ideas and practices come from teams that publish how they run agents at scale: Microsoft's dotnet team, Spotify, Stripe, Meta, Anthropic and OpenAI. They are cited where used.

### Metrics at a glance

Every agent is measured on the same five things: run success rate, escape rate (the guardrail), review precision, human time per change, and cost per merged change. Each step adds its own (2.7, 3.7). The trust ledger records every run so these are queries, not projects (1.5).

### How to use this guide

1. Read Part 1 and set up the foundations (about 2 weeks).
2. Build Step 1 for dependency patches, following the rollout plan in 2.8.
3. Add accessibility bugs (2.9) to prove the loop generalizes.
4. Start Step 2 on one small feature with a willing owner.

Places where only your team has the facts are marked **[GAP: ...]**: our Ev2 rollout spec, Agency's configuration schema, how SRE Agent connects to IcM, the service catalog, and the ECS API. Fill these before you build the part that needs them.


# Part 1. Foundations both steps share

> **Takeaway:** Before any agent writes a line, set up one intake, one factory pipeline, one identity, one context layout and one record per run. These are cheap, they're built from existing ADO parts, and every later improvement depends on them.

## 1.1 The factory home

A factory needs one place where work enters, runs and is measured. In ADO this means:

| Piece | What to create | Notes |
|---|---|---|
| Intake | A work item tag per class: `factory:dep-patch`, `factory:a11y`, `factory:feature`, plus `factory:repair` for the loop back from livesite | Tags keep the existing work item types and boards |
| Eligibility | A small script per class that accepts the item or routes it to the DRI with a reason | Deterministic. Log every rejection reason |
| Factory pipeline | One YAML pipeline per class in a shared `factory` repo, extended from a template that holds the verifiers, status posting and ledger writing (Appendix A2) | Use the *Required template* check on environments so a run can't skip the shared steps [ADO-CHECKS] |
| Prompts and skills | Versioned in the `factory` repo and in each product repo's `.github/skills/` or Agency plugin | A prompt change is a code change: PR, review, eval |
| Dashboard | One ADO Analytics or Power BI view over the trust ledger | See 1.5 |

## 1.2 The agent runner

Our code is in Azure Repos, so the GitHub-hosted Copilot coding agent can't be assigned work directly [ADO-BOARDS-COPILOT]. Three production paths can run agents against Azure Repos today:

| Runner | Where it runs | Status (Dec 2026) | Use it for |
|---|---|---|---|
| **GHAzDO Agentic Autofix** | An Azure Pipelines job under a dedicated Copilot identity, opening a PR labelled "Copilot Autofix" | Public preview; one alert per request; "never merges changes on its own" [MS-GHAZDO-AUTOFIX] | Security dependency patches and code-scanning fixes |
| **Agency CLI** (`agency copilot --profile ...`) | Our 1ES agent platform, already used for review | Internal; headless pipeline support to confirm with the Agency team | Bump fixes, gate building, story loop |
| **Copilot CLI programmatic mode** (`copilot -p ... --allow-tool ...`) | Any pipeline job | GA; docs show GitHub Actions examples only [GH-COPILOT-CLI-PROG] | Fallback runner if Agency can't run headless |
| GitHub Copilot app with Azure DevOps | A developer's machine; local sessions only | Public preview [GH-COPILOT-APP-ADO] | Interactive work, not the factory |

**First task for the team:** a one-day proof of concept running Agency (or Copilot CLI) headless in an Azure Pipelines job on a Microsoft-hosted or 1ES pool. It should open a PR on a test repo with a service identity, a tool allow-list, and no network access beyond the package feeds. The dotnet team's biggest early gain came from fixing exactly this kind of environment problem: the sandbox firewall blocked NuGet, and success went from 38.1% to 69% after setup fixes [MS-CCA-DOTNET].

## 1.3 Identity, permissions and sandboxing

- **A service identity, not a person's PAT.** Use a managed identity or an Entra workload identity federation service connection for the pipeline, and an Entra Agent ID where the platform supports it [MS-ENTRA-AGENTID]. Grant Contribute and Create branch on target repos, and nothing on `main`.
- **Least tool access.** Allow-list tools per class (for a bump: package manager, build, test). Stripe gives each agent "an intentionally small default subset" of its ~500 internal tools [STRIPE-MINIONS-2].
- **No production access.** The agent job has no production credentials and no network egress beyond package feeds. Spotify's agent "runs in a container with limited permissions, few binaries, and virtually no access to surrounding systems" [SPOTIFY-HONK-3].
- **Protected paths.** Branch policy requires a human reviewer by path for `/.azuredevops/`, `azure-pipelines*.yml`, `agency.toml`, Ev2 files and ECS config [ADO-BRANCH-POLICY]. Anthropic's Claude Code team treats any CI workflow file as always needing a person [AN-CODE-REVIEW].
- **Segregation of duties.** Turn on *Prohibit the most recent pusher from approving their own changes* and *Reset all approval votes* on new pushes [ADO-BRANCH-POLICY]. An agent's approval never counts as a person's [AN-CODE-REVIEW].

## 1.4 The context layer, minimum version

For Step 1, every repo in scope needs only:
- `AGENTS.md` at the root: build and test commands, inner versus outer loop, platform limits, test conventions, folders not to touch. dotnet's instruction file covers exactly these and its author calls instruction files a large factor in outcomes [MS-CCA-DOTNET]. Point `.github/copilot-instructions.md` at it, so Autofix and Copilot read the same file.
- One **skill per class**, for example `.github/skills/dependency-update/SKILL.md` with our upgrade procedure and compatibility checks. Autofix reads skills from `.github/skills/` or `.agents/skills/` [MS-GHAZDO-AUTOFIX].
- **Review rules** as Agency skills, each with an ID and a `Why:` line (Appendix A4).

Step 2 adds the architecture layers in 3.5.

## 1.5 The trust ledger and the metrics

Every run writes one record. A run is one ticket going through the factory, whether it merges or not. Appendix A5 has the schema. The dashboard is a query over these records.

Five metrics apply to every agent in the guide. The parts add class-specific ones (2.7 and 3.7).

| Metric | Question it answers | Guardrail or goal |
|---|---|---|
| Run success rate | Did the run merge with no human code edits? | Goal |
| Escape rate | Did a merged change later cause an incident, rollback or revert? | **Guardrail** |
| Review precision | Of the findings posted, how many were real? (per reviewer) | Goal |
| Human time per change | Minutes of human review and edits per merged change | Goal |
| Cost per merged change | AI credits plus pipeline minutes | Goal |

**Guardrails come before throughput.** Anthropic's code review goal is fewer humans per merge "with no increase in reverts or incidents" [AN-CODE-REVIEW]. If escape rate rises, demote the action that let the defect through. Don't add a reviewer on top.

**How to hill-climb an agent:** keep an eval set per agent made of past runs, especially those that escaped or were rejected. Change one thing at a time (prompt, skill, model, tool), re-run the eval set, and keep the change only if the score improves. Anthropic runs its review eval daily from past incident and revert PRs [AN-CODE-REVIEW]. Spotify notes it had "yet to invest in evals" for its judge [SPOTIFY-HONK-3]. Don't repeat that gap.

## 1.6 The autonomy ladder

Autonomy is set **per action**, not per agent, and promoted one rung at a time on evidence from the ledger.

| Rung | The agent... | Example in this guide |
|---|---|---|
| Advise (L0) | investigates and suggests; a human acts | SRE Agent correlates an incident with a factory change |
| Prepare (L1) | drafts something a human edits and submits as their own | Spec agent drafts the spec |
| Act on approval (L2) | acts after an explicit human approval, such as a PR merge | Bump agent opens a PR a human merges |
| Act, then notify (L3) | takes pre-approved, reversible actions inside guardrails; humans review after | A blocking review thread; auto-complete of low-risk bumps; halting a rollout |
| Autonomous within budget (L4) | also takes non-routine actions inside a budget, with rollback and audit | Not in scope for Steps 1 and 2 |

Rules that hold at every rung:
- At "Act, then notify", the change lands because **deterministic gates pass**, not because the agent decided.
- A promotion is a PR to the factory config, approved by the team lead, citing the ledger numbers.
- Any escape demotes that action one rung until the cause is fixed.


# Part 2. Step 1: ticket to production for dependency patches

> **Takeaway:** Build the gates, the reviewers and the rollout first, and make the agent the smallest part. A dependency patch is the best first loop because "good" is already defined: the build passes, the tests pass, the vulnerability is gone, and production stays healthy.

Unless a sentence cites a source, it is this guide's recommendation for our environment: Azure Repos, Azure Pipelines, Ev2 with a pre-production stamp then production stamps, ECS for flighting, Agency for review agents, and Azure SRE Agent connected to IcM.

## 2.1 Focus and entry criteria

Step 1 covers one bug class end to end: **dependency patches**, meaning version bumps of third-party or internal packages, either to fix a vulnerability or to stay current. Accessibility bugs come second and reuse the same loop (see 2.9).

What is new in this step is not the coding. An agent can already write a version bump. What is new is the system around it:

1. **Gates** that decide, without a human, whether a change is correct enough to review.
2. **A gate-building agent** that adds the tests a bump needs when the repo does not have them, and a check that those tests really exercise the package.
3. **A review system** that blocks on real findings and leaves humans one decision.
4. **A ship system** that exposes the change gradually and rolls back on its own.

**A ticket is eligible for the factory when all of these hold.** The triage step checks them in code, not by judgment.

| Criterion | Rule for v1 | Why |
|---|---|---|
| Scope | One repo, one package (plus its lockfile changes) | No cross-repo or cross-service context needed |
| Version jump | Patch or minor version; major versions go to a human | Majors usually carry breaking changes |
| Source | A GitHub Advanced Security (GHAzDO) dependency alert, a Renovate PR, or a work item tagged `factory:dep-patch` | Known intake, known shape |
| Package risk | Not on the team's deny-list (for example auth, crypto, serialization, the RPC framework) | Keep high-blast-radius packages human-led until the trust record is good |
| Diff budget | Lockfile changes under a set limit (for example 30 transitive packages); code changes under 50 lines | Large diffs fail more often: in dotnet/runtime, Copilot coding agent PRs of 1 to 10 lines succeeded 80% of the time against 64% for 101 to 500 lines [MS-CCA-DOTNET] |

## 2.2 Today's process, no agents

This is the dependency-patch path through our PDLC as it runs today, with the Definition stage collapsed because the work item already says what "done" means.

```mermaid
flowchart TD
  subgraph S1["Build"]
    direction LR
    A(["Alert or<br/>request"]) --> B["DRI<br/>triages"] --> C["Engineer<br/>bumps"] --> D["Build,<br/>tests"]
  end
  subgraph S2["Review"]
    direction LR
    E["Create PR"] --> F["AI + human<br/>review"] --> G["Merge"]
  end
  subgraph S3["Ship"]
    direction LR
    H["Ev2: pre-prod<br/>stamp"] --> I["E2E, synthetics,<br/>manual check"] --> J(["Ev2: all prod;<br/>watch IcM"])
  end
  S1 --> S2 --> S3
```

The gates in today's process are mostly human: the DRI decides it is safe, the engineer decides the tests are enough, a reviewer approves, and someone decides pre-production looked fine. Build validation is the only fully automatic gate. Production exposure is all-at-once per stamp, and the only gradual mechanism, ECS flights, does not apply to a library version.

## 2.3 The agentified process

The pipeline stays deterministic. Agents write the inputs (the bump, the missing tests, review findings) and interpret the outputs (failures, incidents). Every arrow into a later stage passes a gate that is code, not an agent's opinion.

```mermaid
flowchart TD
  subgraph S1["Build and gate"]
    direction LR
    A(["Alert or<br/>Renovate"]) --> B["Eligibility"] --> C["Bump<br/>agent"]:::agent --> D["Gate<br/>builder"]:::agent
  end
  subgraph S2["Verify and review"]
    direction LR
    E["Verifier suite<br/>max 2 rounds"] --> F["Review agents"]:::agent --> G["One human<br/>approval"]
  end
  subgraph S3["Ship and watch"]
    direction LR
    H["Pre-prod stamp<br/>+ health gate"] --> I["Prod waves<br/>+ health gates"] --> J(["SRE Agent:<br/>repair item"]):::agent
  end
  S1 --> S2 --> S3
  classDef agent fill:#fde7c8,stroke:#d9822b,color:#111
```
*Orange nodes are agents. Everything else is a pipeline step, a branch policy or Ev2.*

| Agent role | What it does | Starting rung | Guardrail | Evidence to promote |
|---|---|---|---|---|
| Bump agent | Applies the version change, fixes compile and test breaks | Act on approval (L2): opens a PR a human merges | Runs in a pipeline job with a tool allow-list; cannot push to `main`; two CI rounds at most | 30 runs, merge rate above 80%, zero reverts |
| Gate builder | Finds the call sites of the package and adds tests where none exercise them | Act on approval (L2), inside the same PR | Its tests must pass on the old version and fail when the call is broken (2.4) | Gate validity above 90% on sampled runs |
| Review agents | Dependency reviewer, scope judge, security reviewer | Act, then notify (L3) for blocking: a blocking finding stays an open thread and the branch policy stops completion | Any human can resolve a thread with a reason; findings are logged | Review precision above 70% (2.5) |
| SRE Agent | On a new incident, checks whether a factory change reached the affected stamp, enriches the IcM card, opens a repair item | Advise (L0) in Review mode | Ev2 rollback stays a human or health-gate action at first | 10 correct correlations, no false blame |

No agent approves its own output, and no agent approval counts as a human approval. Anthropic's Claude Code team applies the same rule: "An agent's approval never counts as a person's" [AN-CODE-REVIEW].

## 2.4 The gate system

The gates are the product. Spotify found that without automatic feedback loops "the agents often produce code that simply doesn't work" [SPOTIFY-HONK-3], and the dotnet team saw Copilot coding agent success rise from 38.1% to 69% largely from fixing the agent's environment and build setup, not from better prompts [MS-CCA-DOTNET].

### Intake and eligibility (deterministic)

- **Security patches: GHAzDO dependency scanning.** Alerts already exist per repo. In public preview since November 2026, **Agentic Autofix** lets a user pick an alert and choose *Generate fix*: an Azure Pipelines job runs the Copilot coding agent under a dedicated Copilot identity and opens a PR labelled "Copilot Autofix" [MS-GHAZDO-AUTOFIX]. It reads `.github/copilot-instructions.md` and skills in `.github/skills/` or `.agents/skills/`, so a `dependency-update` skill can carry our procedure. Limits today: fixes are requested one alert at a time (batching is on the roadmap), and "Copilot Autofix never merges changes on its own."
- **Currency bumps: Renovate.** Renovate supports Azure DevOps as a platform and runs as a scheduled Azure Pipeline, authenticating with a PAT or an Entra workload identity [RENOVATE-AZURE]. The popular "Dependabot for Azure DevOps" extension (paklo) is archived and "no longer maintained", so do not build on it.
- **Eligibility check.** A small script in the factory pipeline reads the PR or alert, applies the table in 2.1, and either tags the work item `factory:accepted` or routes it to the DRI queue with the reason. Log every rejection reason; it becomes the backlog for widening scope.

### The bump agent and the blueprint

Use Stripe's "blueprint" shape: a fixed sequence that "intermixes deterministic code nodes and free-flowing agent nodes" [STRIPE-MINIONS-2]. For us:

1. **Deterministic:** Renovate or Autofix proposes the version change and lockfile update.
2. **Deterministic:** restore, build, run unit tests.
3. **Agent node, only if step 2 fails:** fix compile or test breaks caused by the upgrade. Runner options, in order of preference:
   - The Agency CLI (`agency copilot --profile dep-patch -p "..."`) if the Agency team supports headless pipeline runs, because it already shares our plugin and skill format.
   - Copilot CLI in programmatic mode (`copilot -p ... --allow-tool ...`) in a pipeline job [GH-COPILOT-CLI-PROG].
4. **Deterministic:** run the verifier suite. On failure, return the short error to the agent once more. Stop after two CI rounds; Stripe caps runs at two because more rounds give diminishing returns for their cost [STRIPE-MINIONS-2].

The agent never pushes to protected branches, never edits pipeline YAML or `.azuredevops/` policy files (enforce with a path filter on required human reviewers), and runs in a job with no production credentials.

### The verifier suite

Each verifier is a pipeline step that posts a PR status through the PR Status API, and each is a **required status check** in branch policy [ADO-BRANCH-POLICY]. Follow Spotify's design: verifiers switch on by repo contents (a `*.csproj` turns on the .NET verifier), and they return "only the most relevant error messages on failure" and "a very short success message otherwise", so the agent's context stays clean [SPOTIFY-HONK-3].

| Status check (`genre/name`) | Passes when | Why it matters for bumps |
|---|---|---|
| `factory/build` | Clean restore and build on every target platform the repo ships | dotnet's agent failed most on platform code it could not build [MS-CCA-DOTNET] |
| `factory/tests` | Full unit and integration tests pass; no test was deleted, skipped or marked flaky in the diff | Agents sometimes disable flaky tests to get green [SPOTIFY-HONK-3] |
| `factory/lockfile` | Only the intended package and its transitive closure changed; count under budget; no new package source | Catches drift and dependency confusion |
| `factory/vuln` | The GHAzDO alert closes on the PR branch scan and no new alert opens | Proves the fix fixed the thing |
| `factory/license` | No new license outside the allow-list | Compliance |
| `factory/gate-coverage` | Every changed call site is exercised by a valid test (next section) | Stops "CI green, nothing tested" |
| `factory/scope` | LLM scope judge says the diff matches the ticket (2.5) | The most common failure Spotify's judge catches is the agent going beyond the prompt [SPOTIFY-HONK-3] |

### The gate-building agent and gate validation

A bump is only as safe as the tests that touch the package. Most repos have thin coverage around third-party calls, so the factory adds it.

1. **Find the surface.** Deterministically list the call sites of the upgraded package in the repo, and diff the package's public API and release notes between the two versions.
2. **Write characterization tests.** The gate builder writes tests for each call site that lacks one, pinning today's behavior through our public API (dotnet asks the same of its agent: test through public APIs [MS-CCA-DOTNET]).
3. **Validate every new test.** A test counts only if it:
   - passes on the **old** version (it describes real current behavior),
   - passes on the **new** version, or fails and exposes a real break the bump agent must fix,
   - **fails on a mutant**: the pipeline breaks the call (for example, returns a default value) and the test must catch it.

This is the same idea as Meta's just-in-time tests, which generate tests per risky diff and keep only those that tell the change apart from its parent or kill an injected mutant [META-JITTEST]. For security patches where a proof-of-vulnerability test is practical, add the classic "fails before, passes after" test as well.

The `factory/gate-coverage` check fails if any changed call site has no valid test. The **gate validity rate** (valid new tests / new tests written) is the gate builder's main metric.

## 2.5 The review system

Review has two jobs: catch what the gates miss, and leave the human one clear decision.

### Agency Review as the reviewer platform

Our review agent runs on **Agency**, the 1ES agent platform. Public traces show how it is configured, and it fits the factory well:

- Agency Review is "the 1ES successor to PR Assistant". It runs a general review plus team rules, and a built-in critic re-checks each finding against the code and drops immaterial ones [AGENCY-PUBLIC].
- Teams add **domain reviewers** as custom agents (`agents/<name>.agent.md`) registered in `agency.toml`, with rules written as skills (`skills/<rule>/SKILL.md`), each rule carrying an ID and a `Why:` line. Triggers live in `.azuredevops/policies/agency-triggers.yml` [AGENCY-PUBLIC].
- One team posts "non-blocking/informational findings ... `Closed`; only blocking findings stay `Active`", with incremental re-review that de-duplicates threads [AGENCY-PUBLIC].

**That last pattern is our blocking mechanism.** With the ADO branch policy *Check for comment resolution* set to Required, an Active thread blocks completion [ADO-BRANCH-POLICY]. A human can still resolve it with a reason, which is exactly the "Act, then notify" rung: the block is reversible and logged.

[GAP: confirm with the Agency team the exact `agency.toml` and trigger schema, headless pipeline runs, and whether the critic can be tuned per domain reviewer. Public sources show file names but not full schemas.]

### The reviewers for dependency patches

| Reviewer | Definition | Blocks when |
|---|---|---|
| General review | Agency Review default | Its critic keeps a finding marked blocking |
| **Dependency reviewer** (`dep-reviewer.agent.md`) | Reads the release notes and API diff between versions, the call sites and the new tests | A behavior change in the notes touches a call site with no valid test; a deprecated API is still used; the upgrade crosses a documented breaking change |
| **Scope judge** | Spotify-style judge: gets "the diff of the proposed change and the original prompt" [SPOTIFY-HONK-3] | The diff contains anything beyond the bump and the fixes it needs (refactors, formatting churn, disabled tests) |
| Security reviewer | Existing security rules plus GHAzDO results | New secrets, new network calls, new package sources |

Copy three practices from Anthropic's Claude Code team [AN-CODE-REVIEW]:
- **Severity tags.** Every finding is Important, Nit or Pre-existing, "so a bug the PR didn't introduce doesn't look like the author's fault." Only Important blocks.
- **Fix at the source.** A finding that repeats becomes a rule, a skill update, or a lint check, not a comment forever.
- **Cap the rounds.** Three review rounds, then escalate to a human instead of looping.

### The human approval

Branch policy settings for factory PRs [ADO-BRANCH-POLICY]:
- Minimum one reviewer; **Prohibit the most recent pusher from approving their own changes**; **Reset all approval votes** when the source branch changes.
- Required human reviewer by path for `/.azuredevops/`, pipeline YAML, and the deny-listed packages' config.
- The human's question is narrow: "Do I accept this upgrade given these gates and findings?" The PR description, generated by the factory, gives the evidence: versions, release-note summary, call sites with their tests, verifier results, open findings. If the reviewer cannot say what the checks would miss, they should ask for a full review, not approve quickly [AN-CODE-REVIEW].

### Hill-climbing the reviewers

Measure each reviewer, not "the AI review" as a whole [AN-CODE-REVIEW]:
- **Precision:** findings fixed / findings posted. Sort every finding by the author's response: fixed, wrong, intentional, didn't matter.
- **False-alarm rate:** run reviewers on known-clean PRs and count blocking findings.
- **Escape eval:** keep every factory PR that was later reverted or linked to an incident. Run reviewers on that set after each prompt, rule or model change, and keep the change only if the score improves.
- **Rounds to pass:** Anthropic cut mean review rounds to pass from 2.08 to 1.32 with these practices [AN-CODE-REVIEW].

## 2.6 The ship system

### Today's constraint and the proposal

We deploy with Ev2 to a pre-production stamp, then to production stamps, and use ECS flights for gradual exposure. **ECS cannot flight a library version**: the new package is in the build, so it reaches every request on a stamp the moment the stamp deploys. Dependency patches therefore need gradual exposure **at the deployment layer**.

**Recommendation: split production into waves of stamps.** This is the Azure safe deployment practice of exposing a change to a small slice first, baking, and checking health before going wider. Microsoft's guidance puts bake time at about 24 hours, including a full business day for services that peak in business hours [MS-SDP-LEARN]:

| Wave | Stamps | Bake time (start) | Exit gate |
|---|---|---|---|
| 0 | Pre-production stamp | 4 h | E2E and synthetics green; no new error signatures |
| 1 | The smallest or lowest-traffic production stamp | 24 h | Health check below |
| 2 | 25% of the remaining stamps | 12 to 24 h | Health check below |
| 3 | The rest | n/a | Health check below |

Ev2 rollouts are built from ordered stages, so this is a change to the rollout definition rather than a new system. [GAP: our Ev2 rollout spec, how stages, waits and health checks are expressed in it, and who owns it. Ev2 is internal and not publicly documented; to fill from the team's Ev2 docs.]

Microsoft's controlled-rollout research supports pairing this with flights where possible: it "applies controlled experimentation to each ring of a traditional phased rollout", and "product teams experience most benefits when the two approaches are integrated" [MS-SAFE-VELOCITY]. For dependency patches the stamp waves are the rings. For accessibility fixes and features, ECS flights add a second, faster dial inside each stamp (2.9).

### The health gate

Use the same gate between every wave, whether it runs inside Ev2 or in an Azure Pipelines stage in front of it:
- **Azure Pipelines checks** on the environment: *Query Azure Monitor alerts* succeeds only "if no alert rules are activated at the time of evaluation", and *Invoke REST API* re-evaluates on an interval until it succeeds or times out [ADO-CHECKS]. A REST check can call a small health service that compares the new stamp with the baseline (error rate, latency, crash and exception signatures).
- **Hard stop on IcM:** any Sev 2 or worse incident on the service during the bake fails the gate.
- **Factory-specific signal:** new exception types whose stack contains the upgraded package's namespace. This is the cheapest high-precision signal for dependency regressions.

When a gate fails, the rollout halts and rolls back to the last known good build. Halting is automatic from day one: it is deterministic and reversible. Rolling back automatically is the next promotion, once halts have proven reliable.

### Closing the loop with SRE Agent

Today, SRE Agent runs when an IcM incident is created and enriches the card with details and a tag. Extend it with a **factory regression check**:

- **A custom agent** `factory-regression-checker`, defined in YAML with instructions, tools and handoffs [SRE-AGENT-CUSTOM]. Its job: list factory PRs deployed to the affected stamps in the last 48 hours (the ADO connector can "read repositories, create work items, and correlate code changes with incidents" [SRE-AGENT-ADO]), check whether the failing code path touches an upgraded package, and add the result and a `factory-change` tag to the IcM card.
- **A response plan** that routes incidents on our service to this agent, in **Review** mode: it "Proposes actions, waits for approval" [SRE-AGENT-CUSTOM]. Watch for the quickstart plan: it runs in fully autonomous mode and, if left on beside custom plans, "can cause incidents to be routed to the wrong custom agent or processed twice" [SRE-AGENT-PLATFORMS].
- **The repair loop:** when the agent links an incident to a factory change, it creates an ADO work item tagged `factory:repair` that references the PR, the incident and the evidence. That item enters the factory like any other, but always with a required human owner.

[GAP: how our SRE Agent is connected to IcM. Public docs list Azure Monitor, PagerDuty and ServiceNow as incident platforms, not IcM. Find the owner of our SRE Agent instance and confirm that response plans and custom agents are editable by the team.]

## 2.7 The trust ledger and metrics

Every factory run writes one record (a pipeline artifact plus work item fields), so the dashboard is a query, not a project.

| Metric | Definition | Starting target | Hill-climbs |
|---|---|---|---|
| Throughput | Eligible tickets merged per week | Track only | Intake and eligibility |
| Run success rate | PRs merged with no human code edits / PRs opened | 70% | Bump agent, skills, environment |
| Human edit distance | Lines a human changed before merge | Falls over time | Bump agent |
| Gate validity | Valid new tests / new tests written | 90% | Gate builder |
| Review precision | Findings fixed / findings posted, per reviewer | 70% | Review agents |
| Escape rate | Factory changes later linked to an incident or rollback | 0 in the first 30 runs | All gates |
| Rollback rate | Rollouts halted or rolled back / rollouts | Track; investigate each | Health gates |
| Lead time | Alert created to last production wave | Fall from today's baseline | Whole loop |
| Cost per merged change | AI credits plus pipeline minutes | Track | Runner choice, rounds cap |

Measure the guardrails before throughput. Anthropic frames the goal as merging with fewer humans "with no increase in reverts or incidents" [AN-CODE-REVIEW]. Escape rate and rollback rate are the guardrails here: if they rise, reduce autonomy.

## 2.8 Rollout plan for the team

| Weeks | Build | Autonomy |
|---|---|---|
| 1 to 2 | Eligibility script, verifier suite as required status checks, trust-ledger record, Renovate in one repo | Agents Advise only; humans make the bumps |
| 3 to 4 | Bump agent in the pipeline (Autofix for alerts, Agency or Copilot CLI for fixes), dependency reviewer and scope judge in Agency | Bump agent at Act on approval |
| 5 to 6 | Gate builder with mutant validation; stamp waves and health gates in Ev2 | Review agents block through Active threads |
| 7 to 8 | SRE Agent regression checker in Review mode; repair loop | Promote rungs only where the ledger shows the evidence in 2.3 |

The first promotion worth chasing is **auto-complete for low-risk bumps**: patch versions, a valid gate for every call site, zero blocking findings, after 30 clean runs. ADO auto-complete then merges once all policies pass [ADO-BRANCH-POLICY], and the human review moves from before the merge to an after-the-fact sample. That is "Act, then notify", and it is the first point where the factory saves real human time.

## 2.9 Accessibility bugs: what changes

Accessibility is the second class, and it reuses the same loop. Only these parts change:
- **Intake:** a11y bugs from the team's bug queue with a page or component and a violated rule.
- **Gate builder:** "fails before, passes after" works cleanly here. The test is an axe-core assertion on the component or page (through Playwright or the team's UI test framework), plus a keyboard-path test. It must fail on `main` and pass on the fix.
- **Reviewer:** an `a11y-reviewer` agent that checks the fix against the rule and the design system, not just the scanner.
- **Ship:** wrap visible UI changes in an ECS flight, so exposure can go from internal users to a few percent to everyone inside each stamp.

[GAP: which accessibility tools and standards our org mandates (for example Accessibility Insights and internal compliance tooling). Fill before writing the a11y annex.]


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


# Appendix A. Templates

These are starting points to copy into the `factory` repo and product repos. Anything marked *illustrative* follows a schema we could not verify from public sources. Check it against the internal docs before use.

## A1. Work item template: dependency patch

```text
Title:        [factory:dep-patch] Bump <package> <from> -> <to> in <repo>
Tags:         factory:dep-patch
Source:       GHAzDO alert <id> | Renovate PR <id> | manual
Repo:         <repo>          Package: <name>          Ecosystem: nuget | npm | ...
Reason:       Security (CVE-..., severity) | Currency
Definition of Done:
  - Package at <to>; lockfile changes limited to its closure
  - Build and all tests green on every shipped platform
  - Every changed call site covered by a valid test (factory/gate-coverage)
  - GHAzDO alert closed on the PR branch scan; no new alerts
  - Deployed to all prod stamps with health gates green
Owner (human approver): <alias>
```

## A2. Factory pipeline skeleton (Azure Pipelines YAML)

The agent step is a placeholder until the runner POC (1.2) settles on Agency or Copilot CLI.

```yaml
# factory/pipelines/dep-patch.yml
trigger: none
parameters:
  - name: workItemId
    type: string
  - name: repo
    type: string

extends:
  template: templates/factory-run.yml        # shared: checkout, verifiers, status, ledger
  parameters:
    class: dep-patch
    workItemId: ${{ parameters.workItemId }}
    repo: ${{ parameters.repo }}
    maxCiRounds: 2
    steps:
      - script: ./factory/eligibility/dep-patch.sh "${{ parameters.workItemId }}"
        displayName: Eligibility check (deterministic)
      - script: ./factory/bump/apply.sh        # Renovate branch or Autofix PR already holds the bump
        displayName: Apply version change (deterministic)
      - script: ./factory/verifiers/run.sh --quick
        displayName: Build and unit tests
        continueOnError: true
      - script: |
          # Agent node: runs only if the previous step failed. Replace with the POC runner.
          agency copilot --profile dep-patch -p "$(cat factory/prompts/fix-bump.md)"
        displayName: Bump agent (fix breaks)
        condition: failed()
      - script: |
          agency copilot --profile gate-builder -p "$(cat factory/prompts/gate-builder.md)"
        displayName: Gate builder
      - script: ./factory/verifiers/run.sh --all --post-status
        displayName: Verifier suite (posts factory/* PR statuses)
```

Posting a PR status from a verifier, so that branch policy can require it [ADO-BRANCH-POLICY]:

```bash
curl -s -X POST \
  -H "Authorization: Bearer $SYSTEM_ACCESSTOKEN" -H "Content-Type: application/json" \
  "$ORG_URL/$PROJECT/_apis/git/repositories/$REPO_ID/pullRequests/$PR_ID/statuses?api-version=7.1" \
  -d '{"state":"succeeded","description":"All call sites covered by valid tests",
       "context":{"genre":"factory","name":"gate-coverage"}}'
```

## A3. Dependency-update skill (read by Autofix and our runner)

```markdown
---
name: dependency-update
description: How we upgrade a package in this repo and prove it is safe. Use for any version bump or vulnerable-dependency fix.
---
1. Change only the target package and the lockfile. Never edit unrelated files, disable tests, or change formatting.
2. Restore and build with: <exact command>. Run tests with: <exact command>.
3. Read the release notes between <from> and <to>. List behavior changes and removed or deprecated APIs.
4. Find call sites with: <search command>. For each call site touched by a listed change, make sure a test exercises it through a public API.
5. If the build breaks, make the smallest fix at the call site. If the fix needs more than 50 lines, stop and explain why in the PR description.
6. The PR description must include: versions, release-note summary, call sites with their tests, and anything you were unsure about.
```

## A4. Agency domain reviewer (illustrative)

Public traces show reviewers as `agents/<name>.agent.md`, registered in `agency.toml`, with rules as skills that each carry an ID and a `Why:` line [AGENCY-PUBLIC]. Confirm the exact front matter and registration with the Agency docs.

```markdown
---
name: dep-reviewer
description: Reviews dependency-upgrade PRs from the factory.
---
You review PRs tagged factory:dep-patch. Read the release notes between the old and new versions,
the call sites of the package, and the tests added by the gate builder.

Post a BLOCKING finding (leave the thread Active) only when:
- DEP-001: a documented behavior change touches a call site with no valid test.
  Why: the bump can change production behavior without any test noticing.
- DEP-002: a removed or deprecated API is still called.
  Why: it will break at runtime or on the next bump.
- DEP-003: the diff changes anything beyond the package, the lockfile and the fixes the bump needs.
  Why: scope creep is the most common agent failure in upgrade work.
Everything else is informational: post it Closed, tagged Nit or Pre-existing.
```

## A5. Trust-ledger record

```json
{
  "runId": "dep-patch-2026-12-07-0042",
  "class": "dep-patch",
  "workItem": 123456, "repo": "contoso-api", "pr": 7890,
  "runner": "agency|copilot-cli|autofix", "promptVersion": "fix-bump@a1b2c3",
  "eligibility": "accepted",
  "ciRounds": 1,
  "verifiers": {"build": "pass", "tests": "pass", "lockfile": "pass", "vuln": "pass",
                "license": "pass", "gate-coverage": "pass", "scope": "pass"},
  "gateBuilder": {"testsWritten": 4, "testsValid": 4},
  "review": [{"reviewer": "dep-reviewer", "finding": "DEP-001", "blocking": true, "outcome": "fixed"}],
  "humanEditLines": 0, "humanMinutes": 6,
  "merged": true, "autonomyRung": "L2",
  "rollout": {"waves": ["preprod", "w1", "w2", "w3"], "halted": false, "rolledBack": false},
  "linkedIncidents": [], "reverted": false,
  "costCredits": 38, "pipelineMinutes": 22
}
```

## A6. SRE Agent custom agent: factory regression checker

This uses the YAML fields shown in the public docs (name, system_prompt, handoff_description, tools, connectors) [SRE-AGENT-CUSTOM]. Tool and connector names are placeholders. Set the response plan to **Review** mode, and turn off the autonomous quickstart plan [SRE-AGENT-PLATFORMS].

```yaml
name: factory_regression_checker
system_prompt: |
  When an incident arrives for <service>, check whether a factory change reached the
  affected stamps in the last 48 hours. Use the Azure DevOps connector to list PRs tagged
  factory:* that were deployed there, and compare the failing code path and exception
  stacks with the packages or files those PRs changed.
  Report: the suspected PR (or "none found"), the evidence, and a confidence level.
  If confidence is high, propose a work item tagged factory:repair that links the PR and
  the incident. Never roll back or change flights yourself.
handoff_description: Correlates new incidents with recent factory changes
tools:
  - execute_kusto_query
connectors:
  - azure_devops
enable_skills: true
```


## Appendix B. Open gaps for the team to fill

- Ev2 rollout spec: how to express stamp waves, waits and health checks; owner.
- Agency: full `agency.toml` and trigger schema, headless pipeline runs, critic tuning.
- SRE Agent to IcM connection, and who can edit response plans and custom agents.
- Whether GHAzDO is enabled on our repos (needed for alerts and Autofix).
- Internal dependency tooling (for example Component Governance) that may replace or feed Renovate.
- Accessibility tools and standards mandated by our org.
- Service catalog source and API for generating `docs/service.md`.
- ECS automation API for flight stages and treatment-vs-control metrics.
- Whether our `/write-spec`, `/review-spec`, `/implement`, `/review-design`, `/code-review` and `/ship` commands already exist as Agency skills, and where.


## Appendix C. Sources

| ID | Source |
|---|---|
| ADO-BOARDS-COPILOT | Use GitHub Copilot with Azure Boards, Microsoft Learn: https://learn.microsoft.com/en-us/azure/devops/boards/github/work-item-integration-github-copilot |
| ADO-BRANCH-POLICY | Branch policies and settings, Microsoft Learn: https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies |
| ADO-CHECKS | Define approvals and checks, Microsoft Learn: https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals |
| ADO-MCP | Azure DevOps Remote MCP Server, GA since August 2026 (Azure DevOps Blog, 2026-11) |
| AGENCY-PUBLIC | Public traces of Agency Review: Azure/azure-messaging-ai-context PR 21; microsoft/vscode-dotnettools issue 3282; microsoft/FluidFramework PR 28506 |
| AIE-SPECS-HAVE-BUGS | Specs have bugs too, Rajath Kotyal (AWS), AI Engineer CODE 2026 |
| AN-CODE-REVIEW | How the Claude Code team does code review, Anthropic, 2026-10: https://claude.dev/blog/solving-code-review-at-anthropic/ |
| CM-ANTHROPIC-LARGE-CB | Cole Medin on Anthropic's guidance for large codebases (video transcript), 2026-05 |
| GH-COPILOT-APP-ADO | Manage Azure DevOps work in the GitHub Copilot app, GitHub Docs: https://docs.github.com/en/copilot/how-tos/github-copilot-app/manage-azure-devops-work |
| GH-COPILOT-CLI-PROG | Running GitHub Copilot CLI programmatically: https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically |
| META-JITTEST | Catching bugs before they land: JiTTesting, Meta, 2026-10 |
| MS-CCA-DOTNET | Ten months with Copilot Coding Agent in dotnet/runtime, .NET Blog, 2026-03 |
| MS-ENTRA-AGENTID | What are agent identities? (Entra Agent ID), Microsoft Learn |
| MS-GHAZDO-AUTOFIX | Agentic Autofix for GitHub Advanced Security for Azure DevOps, Azure DevOps Blog, 2026-10 and 2026-11 |
| MS-SAFE-VELOCITY | Safe Velocity: software deployment at scale using controlled rollout, Microsoft Research, ICSE SEIP 2020 |
| MS-SDP-LEARN | Safe deployment practices, Microsoft Learn |
| MS-SPEC | Spec-driven development with GitHub Spec Kit, Microsoft for Developers, 2025 |
| OAI-HARNESS | Harness engineering, OpenAI, 2026-02 |
| RENOVATE-AZURE | Renovate Azure DevOps platform docs: https://docs.renovatebot.com/modules/platform/azure |
| SPOTIFY-HONK-1 | Spotify background coding agent part 1, Spotify, 2025-11 |
| SPOTIFY-HONK-3 | Feedback loops for background coding agents (Honk part 3), Spotify, 2025-12 |
| SRE-AGENT-ADO | Azure SRE Agent: Azure DevOps connector, Microsoft Learn |
| SRE-AGENT-CUSTOM | Azure SRE Agent: custom agents, Microsoft Learn |
| SRE-AGENT-PLATFORMS | Azure SRE Agent: incident platforms, Microsoft Learn |
| STRIPE-MINIONS-2 | Minions part 2, Stripe, 2026 |
| STRIPE-PM-FACTORY | Stripe's Payment Method Factory, Stripe, 2026-09 |
