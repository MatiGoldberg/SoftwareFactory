---
id: "AIE-FACTORY-ENGINEERING"
title: "Software Engineering Is Becoming Factory Engineering"
speaker_org: "Zach Lloyd, Warp"
date: "2026-11-12"
url: "https://ai.engineer/code/2026/talks/zach-lloyd"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/zach-lloyd.md"
full_transcript: "AIE-FACTORY-ENGINEERING-TRANSCRIPT.md"
full_transcript_note: "Gemini transcript of the standalone YouTube upload (https://www.youtube.com/watch?v=nKjPBAw_N_0); timestamps there differ from the livestream timestamps used here."
---
**Video:** https://www.youtube.com/watch?v=y9JtCCZP2MQ, Day 2, 1:01:22 to 1:19:24 (t=3682s). Speaker: Zach Lloyd, Founder & CEO, Warp. Main stage, Nov 12, 2026.

## Section account
- **Introduction:** a software factory is a system whose behavior can be measured, changed and tested like other infrastructure. Limits of local agents: human prompting throughput, inconsistent cost/productivity, fragmented governance. Cloud agents solve only part; next step is a system that learns from its own work.
- **Put the factory under version control (01:04:38):** code-defined, closed-loop system for measuring and improving cloud coding agents. Requirements: (1) declarative description of the work (which agents exist, triggers, repos and tools allowed, how an issue moves through triage, spec, implementation, verification, monitoring), Terraform-like; (2) a feedback path so run evidence informs the next workflow version.
- **Record the material needed to diagnose a run (01:09:40):** stack figure layers: factories-as-code, data and context, compute, inference, improvement, orchestration, access. Records: conversations, artifacts, screenshots, videos. Sandboxes make runs repeatable and constrain access. Models/harnesses (Claude Code, Codex, Pi, Warp, internal) are variables to test. Orchestration moves work through stages; APIs and MCP expose the factory in issue trackers and chat. Central records allow longitudinal study without instrumenting laptops.
- **Measure the defect you want to remove (01:14:07):** metrics beyond output: cycle time, throughput, cost, human interactions per PR. Online evaluations: agents scoring saved sessions (example: redundant tests written by agents). Score is a diagnostic signal.
- **Make improvement a proposed change, then test it (01:16:12):** an agent reviews failed scores, finds recurring causes, proposes a PR against the factory definition. Changes tested with replayable benchmarks built from the team's own tasks, against competing configurations (model, harness, skills, workflow); results as cost vs quality tradeoff. Warp uses this cycle continually.

## Numbers
- Warp: ~65,000 GitHub stars, used by almost a million developers. No cost/throughput improvement figures given.

## Quotes
1. "A code representation can be branched, compared, tested, and rolled back."
2. "The factory being code-defined turns process advice into an inspectable artifact."
3. "The score is a diagnostic signal."
4. "A cheaper configuration that loses important behaviors is not necessarily an improvement"
5. "keep the improvements that survive contact with the workload."

## Limitations
- Code-defined factory doesn't by itself prove a change helps; benchmarks needed. No universal gains claimed; Warp gains qualitative only. Acceptance rate of agent-proposed factory PRs not given. Governance beyond sandboxing not addressed. Vendor talk.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/zach-lloyd.md
- Stack figure: https://ai.engineer/reading/code-2026/images/zach-lloyd-4180.jpg
