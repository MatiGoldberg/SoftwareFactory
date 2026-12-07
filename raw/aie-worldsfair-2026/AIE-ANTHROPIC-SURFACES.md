---
id: "AIE-ANTHROPIC-SURFACES"
title: "Anthropic's Applied AI team on the Evolution of Agentic Surfaces"
speaker_org: "Gagan Bhat, Isabella Kai He, Anthropic"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/K0X9QDRkIdg-anthropics-applied-ai-team-on-evolution-agentic"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Upgrades an abstract-only entry in sources/14. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=anthropic-s-applied-ai-team-on-the-evolution-of-agentic-surfaces&format=json"
---
**Video:** https://www.youtube.com/watch?v=K0X9QDRkIdg (31:24). Speakers: Gagan Bhat, Isabella Kai He, Anthropic Applied AI. Full essay.

## Mechanisms
- Progression: "Answer a question" to "Complete a task" to "Own an outcome".
- Messages API: tokens in, text out; developer builds the loop and infrastructure.
- Claude Agent SDK: embeds the Claude Code harness; developer handles hosting, scaling, credentials.
- Claude Managed Agents: Anthropic runs the "brain" (model and loop) and "hands" (sandbox); sessions are durable logs. Four session states: idle, running, rescheduling, terminated.
- Harness assumptions: context resets built for Sonnet 4.5 became overhead with Opus 4.5.
- Atlas demo: SRE investigator using Bash, Grep, Glob, MCP; logs, then metrics and deployments, then code diff.
- Credentials: vaults decrypt secrets only at tool runtime.
- Latency: decoupling container startup cut TTFT ~60% (P50) and >90% (P95).
- Execution control: self-hosted sandboxes and MCP tunnels.
- Dreaming: batch process updates memory from transcripts between runs (no weight retraining).
- Outcomes: grader agent checks work against a rubric, with iteration limits.

## Quotes
1. "Harnesses encode assumptions about what the model cannot do on its own."
2. "Reducing the active context need not erase the session's memory of what happened."

## Limitations
- Latency figures lack workload and sample details; dreaming research preview; outcomes/multi-agent/memory public beta; Atlas semi-interactive demo.
