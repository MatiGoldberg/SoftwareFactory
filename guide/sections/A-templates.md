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

## Sources cited in this appendix

| ID | Source |
|---|---|
| ADO-BRANCH-POLICY | Branch policies and settings, Microsoft Learn |
| AGENCY-PUBLIC | Public traces of Agency Review (see Part 2 sources) |
| SRE-AGENT-CUSTOM | Azure SRE Agent: custom agents, Microsoft Learn |
| SRE-AGENT-PLATFORMS | Azure SRE Agent: incident platforms, Microsoft Learn |
