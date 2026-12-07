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
