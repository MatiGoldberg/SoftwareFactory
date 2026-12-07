---
id: "UBER-EFFICIENT-FACTORY"
title: "Running a Software Factory Efficiently at Uber Scale"
speaker_org: "Uber (Uday Kiran Medisetty)"
date: "2026-08-27"
url: "https://www.uber.com/blog/efficient-software-factory/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
---
Author: Uday Kiran Medisetty, VP, Distinguished Engineer, Uber. Uber Engineering blog, Aug 27, 2026.

## Sections
- **Introduction:** agents in every phase of development. Over 70% of PRs attributed to local or cloud agents; 3,600+ agent skills; 30K+ skill executions/day. Managed agents increasingly start sessions without a human.
- **Four layers of agent usage:** from most specialized to most general; control over cost, quality and model selection rises per layer.
- **The cost equation:** spend = users x sessions/user x turns/session x requests/turn x tokens/request x price/token. First two are adoption; middle three are the main optimization targets.
- **How we measure:** weekly/monthly portfolio, per-tool unit economics, model economics, driver decomposition (adoption, engagement, input/output workload), managed-agent outcomes (cost per merged PR, revert rate).
- **Optimizing price/token:** most Pareto-efficient model per workload (cost per completed task, quality, reliability): build a benchmark from real work, run through a model-agnostic harness, move to the Pareto-optimal choice. uReview benchmark: real PRs with known bugs graded easy to hard, scored on F1, cost/review, latency, timeouts, noise. Subagents default to a cheaper model; primary model handles decomposition and evaluation.
- **Optimizing tokens/request:** automatic compaction at 400k tokens (even on 1M-context models); Medium reasoning default; prompt-cache TTL from 5 min to 1 h for interactive sessions (subagents keep 5 min).
- **MCP via the shell:** all MCP traffic through a gateway covering 1,000+ servers; CLI tool resolution (1K+ tools as CLI commands) and on-demand tool search replace preloaded schemas.
- **Code-mode:** batched scripts instead of one turn per action; five SQL queries saved 55% to 71% (small results), ~100% on a wide table; 25+ code-mode skills.
- **SaaS MCPs:** routed via gateway, exposed as CLIs (vendor example: 49 tools at ~22K tokens).
- **Optimizing requests/turn:** AI Context Graph (24M nodes, 80M edges, 86 node types, 117 edge types, 30+ source systems) queried in natural language; grounded run 38 s and correct vs ungrounded 20 min 9 s and wrong. Continuous skill optimization.
- **Visibility and education:** live status-line cost counter, shared harness spend pool, Slack alerts at 50/80/100% of expected spend, manager-approved tier upgrades, session analysis dashboard flagging 16 anti-patterns (suboptimal routing, context bloat, cache expiry, prompt initialization overhead).
- **What's next:** more managed agents, dynamic model routing, deeper context-graph integration, real-time session guidance, automated skill improvement.

## Numbers
- WAU on agentic offerings 7x and weekly agentic requests 9.4x (Feb to Aug 2026); total AI spend "relatively stabilized" since April.
- Cost per 1,000 model requests down almost 34% from peak (model held constant, Feb to Jul); cost per session down 52% from June peak.
- MCP schema overhead ~50K to 70K tokens/session with 100+ tools.
- Cache writes 1.25x (5 min) vs 2x (1 h); reads 0.1x input rate.
- Dashboard example: $4,162.07 spend, 433 sessions, 95% cache hit, $1,097.82 miss cost, $1,213.87 savings.

## Quotes
1. "Rather than producing an aggregate metric, it flags 16 distinct anti-patterns across sessions."
2. "Providing richer information upfront remains the single most powerful lever to reduce this search overhead."
3. "Your mileage may vary depending on your codebase, team size, and agent workflows."

## Limitations
- Environment-specific; gains isolated by holding one model fixed; dynamic routing needs broader benchmark coverage; analytics batch-based; skill auto-update WIP; no quality metrics for code-mode/compaction defaults.
