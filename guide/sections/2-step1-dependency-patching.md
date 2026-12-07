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

## Sources cited in this part

| ID | Source |
|---|---|
| ADO-BRANCH-POLICY | Branch policies and settings, Microsoft Learn: https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies |
| ADO-CHECKS | Define approvals and checks, Microsoft Learn: https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals |
| AGENCY-PUBLIC | Public traces of Agency Review: Azure/azure-messaging-ai-context PR 21; microsoft/vscode-dotnettools issue 3282; microsoft/FluidFramework PR 28506 |
| AN-CODE-REVIEW | How the Claude Code team does code review, Anthropic, 2026-10: https://claude.dev/blog/solving-code-review-at-anthropic/ |
| GH-COPILOT-CLI-PROG | Running GitHub Copilot CLI programmatically: https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically |
| META-JITTEST | Catching bugs before they land: JiTTesting, Meta, 2026-10 |
| MS-CCA-DOTNET | Ten months with Copilot Coding Agent in dotnet/runtime, .NET Blog, 2026-03 |
| MS-GHAZDO-AUTOFIX | Agentic Autofix for GitHub Advanced Security for Azure DevOps, Azure DevOps Blog, 2026-10 and 2026-11 |
| MS-SAFE-VELOCITY | Safe Velocity: software deployment at scale using controlled rollout, Microsoft Research, ICSE SEIP 2020 |
| MS-SDP-LEARN | Safe deployment practices, Microsoft Learn |
| RENOVATE-AZURE | Renovate Azure DevOps platform docs: https://docs.renovatebot.com/modules/platform/azure |
| SPOTIFY-HONK-3 | Feedback loops for background coding agents (Honk part 3), Spotify, 2025-12 |
| SRE-AGENT-ADO | Azure SRE Agent: Azure DevOps connector, Microsoft Learn |
| SRE-AGENT-CUSTOM | Azure SRE Agent: custom agents, Microsoft Learn |
| SRE-AGENT-PLATFORMS | Azure SRE Agent: incident platforms, Microsoft Learn |
| STRIPE-MINIONS-2 | Minions part 2, Stripe, 2026 |

### Open gaps
- Ev2 rollout spec: how to express stamp waves, waits and health checks; owner.
- Agency: full `agency.toml` and trigger schema, headless pipeline runs, critic tuning.
- SRE Agent to IcM connection, and who can edit response plans and custom agents.
- Whether GHAzDO is enabled on our repos (needed for alerts and Autofix).
- Internal dependency tooling (for example Component Governance) that may replace or feed Renovate.
- Accessibility tools and standards mandated by our org.
