---
id: "UBER-SKILL-EVALS"
title: "How Uber Evals 1 Million Agent Skill Invocations a Month"
speaker_org: "Uber (Andrew Mager, Jason Varbedain, Uday Kiran Medisetty)"
date: "2026-11-23"
url: "https://www.uber.com/blog/optimizing-ubers-agent-skills/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
---
Authors: Andrew Mager (Staff Engineer), Jason Varbedain (Sr Staff Engineer), Uday Kiran Medisetty (VP, Distinguished Engineer). Uber Engineering, Nov 23, 2026.

## Sections
- **Skills at enterprise scale:** a skill is a Markdown file that teaches an agent one job; shared marketplace grew quickly.
- **What is a skill:** directory with SKILL.md (name, description, instructions) plus optional scripts/references; three-stage loading (name+description always, body on run, scripts on demand).
- **Distributing skills:** in a Git repo (ownership, review, history).
- **Organizing the marketplace:** three tiers. Domain: any team publishes after one peer approval and a CI check. Core: widely used, platform team reviews every change. Always-on: curated default set (~100).
- **One install for every agent:** aifx CLI defines and installs skills across Claude Code, Codex, OpenCode; config merges in six layers; manages personas for roles.
- **Discovery:** find-skills skill; ranking by evals, run counts, quality score; internal context graph for peer-based discovery.
- **Measuring usage:** OpenTelemetry events from agent hooks record skill, version, agent vs user invocation; no prompt text or file contents. 12 per-skill measures in "Skill Workshop".
- **Skill quality:** Skill Workshop covers lifecycle; skills compiled from a spec file, recompiled when models/agents change; linter with pass/fail rules (numbered single-objective steps, error-recovery table; "Try again" doesn't count).
- **Evals:** ~5% golden cases, 80% real prompts graded on trajectory, 15% author-judged; run in Minion, AES, devpods, with a clean-room environment to catch laptop-specific dependencies. Evals passing 70% to 90% judged more useful than 100%.
- **Ablation:** test with parts removed; blind judging on replayed real prompts.
- **Efficiency:** cost per invocation from cumulative session-cost snapshots; levers: code over LLMs, cheaper subagent workers, scripts at load time, polling moved to a background agent.
- **Code mode:** deterministic tool flows as utility scripts calling tools through a gateway.
- **Continuous improvement:** log-papercut skill lets agents file structured bug reports; grouped, triaged, root-caused, fixed, evaluated, regression-checked. Human PR signals from "Fawkes" feed improvement.
- **Next:** A/B testing skills, per-model compiling, trace collection, recommendations, a task router.

## Numbers
- 1 skill (Oct 2025) to more than 5,000 in a year (chart: 200+ in March to 5,300+ by November); >1 million invocations in one month.
- Descriptions ~100 tokens; bodies <500 lines.
- Warehouse-query ablation without the skill: 13% more tool calls, 6x tool errors, 31% longer; skill-assisted answer won 87%.
- Tracing skill cost/invocation down 46% after moving to a worker; search skill 4 to 3 turns, mean cost down 32%. Top-20 spend sessions: notification turns ~a third of spend.
- MCP definitions 50,000 to 70,000 tokens with >100 tools; code-mode estimate 1.4M vs 900 tokens for a 50-row query.
- "thousands" of papercuts in three months, "hundreds" fixed.

## Quotes
- "Evals are still part art and part science when working with non-deterministic LLMs."
- "A 100% pass rate may mean an eval is missing meaningful changes in the answer."
- "Events carry no prompt text and no file contents."

## Limitations
- Evaluating rare high-stakes judgment workflows is an "open problem"; LLM-judge needs human-annotated sets; cost-per-skill is windowed; uneven results; self-reported. Page has editorial oddities (name spelling, a "SpaceXSI Cursor" mention) to verify.
