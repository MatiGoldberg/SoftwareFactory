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
