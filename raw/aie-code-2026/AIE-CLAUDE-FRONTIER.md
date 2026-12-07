---
id: "AIE-CLAUDE-FRONTIER"
title: "Exploring Claude's Frontier"
speaker_org: "Lance Martin, Anthropic"
date: "2026-11-12"
url: "https://ai.engineer/code/2026/talks/lance-martin"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/lance-martin.md"
---
**Video:** https://www.youtube.com/watch?v=y9JtCCZP2MQ&t=13711s, Day 2, 3:48:31 to 4:06:52. Speaker: Lance Martin, Member of Technical Staff, Anthropic. Main stage, Nov 12, 2026.

## Part 1: multi-agent coordination
- Formalized Fermat's Last Theorem in Lean (existing proof, first established by Andrew Wiles).
- Team of 1,000 agents: one lead and 999 helpers, each in its own sandbox. Shared only Git and a SQL database; no domain-specific harness; no human steering of the solution.
- Safety layers: restricted network access, real-time monitoring of every tool call, offline review of runs every 10 minutes.
- Lead agent created coordination tables on its own (announcements, assignments, notes, subtasks, landed work). Run ~30 hours (Anthropic-reported).

## Part 2: memory
- Separates writing memory during a task from later "dreaming", which reorganizes and corrects memory.
- Benchmark: 40 questions about a database, each in a fresh session with a persistent notes directory; newer models used memory better.
- Pokemon example: stronger models kept smaller, more strategic memory directories; dreaming corrected a wrong landmark note that trapped the agent in a loop.
- Company-corpus test: wiki built from 25 questions; search-only baseline 53%; more dreaming compute improved results; wiki plus search best.

## Quotes
1. "Formalizing a mathematical proof is different from writing a convincing explanation."
2. "Durable notes do not automatically become durable knowledge."
3. "The important distinction is between forgetting and correcting."

## Limitations
- Self-reported, not independently verified; "simple primitives" excludes the safety infrastructure and Lean checker; memory examples illustrative.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/lance-martin.md
