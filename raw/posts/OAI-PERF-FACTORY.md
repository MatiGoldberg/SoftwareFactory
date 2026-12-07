---
id: "OAI-PERF-FACTORY"
title: "How OpenAI's Performance Factory keeps ChatGPT fast"
speaker_org: "OpenAI (Okay Zed, Cyrus Forbes)"
date: "2026-11-19"
url: "https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Authors: Okay Zed, Cyrus Forbes (Members of Technical Staff), OpenAI. Nov 19, 2026. (Turned out more relevant than expected: an agentic regression workflow with human merge gate.)

## Mechanisms
- Four parts: task service with configurable Markdown workflows; dispatch loop assigning ready tasks; Codex running in the cloud via an internal API; subscriptions waking waiting tasks.
- Regression Workflow: opens a task when a performance alert fires; moves through detection, root cause, fix proposal, engineer review and deployment, recovery verification.
- Agents investigate root causes, propose fixes, verify recovery; a separate Codex session runs an adversarial review of diagnoses and fixes.
- Gating: an engineer reviews each PR and decides whether to merge (can edit or write own fix).

## Numbers
- 30+ performance tools; 1,700+ investigations; over 600 cases; 17 automated investigations/day; just over three months; manual review of 100 root-cause suggestions: 70% accurate, 30% needing refinement.

## Quotes
- "The staggering pace of agentic development has made traditional approaches to performance engineering unsustainable."
- "An engineer reviews the PR and decides whether to merge it."

## Limitations
- Self-reported accuracy; only one workflow detailed; unattended shipping of low-risk fixes is work in progress.
