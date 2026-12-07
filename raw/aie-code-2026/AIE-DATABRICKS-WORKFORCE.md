---
id: "AIE-DATABRICKS-WORKFORCE"
title: "The Rise of the Agent Workforce: Rethinking Agent Infrastructure"
speaker_org: "Ankit Mathur, Databricks"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/ankit-mathur"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/ankit-mathur.md"
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, 2:46:35 to 3:03:11. Speaker: Ankit Mathur, Member of Technical Staff, Databricks. Main stage, Nov 11, 2026.

## Section account
- **Introduction:** give agents a faithful copy of the relevant environment so they test ideas before reporting back; return "tested findings", not theories.
- **Exploration needs somewhere realistic:** agent search over decisions compared to chess. Invest in realistic simulations over a growing set of isolated tests (post-merge verification, 02:50:41). A source branch alone omits data, service state, permissions, local files.
- **Branch the pipeline, not just the fix:** a partly broken pipeline may already have written data; direct production repair is risky. Branch tables, compute and governance so several hypotheses run in parallel. Evidence is only as useful as the reality the branch reproduces.
- **Conversation, memory and files need isolation:** branches inherit conversation history without altering the original; memory consolidated offline, proposed memories stay local until tested (2:58:30); copy-on-write storage; local/remote cache sync keeps notes and plans available.
- **Security investigations are parallel search:** agents branch from a shared incident timeline to test theories (3:00:00).

## Quotes
1. "Branch the data and working state, let several investigations run, and bring back tested findings"
2. "Branching lets a proposed memory remain local while it is still being explored"

## Limitations
- Copying an agent does not make arbitrary actions harmless; shared external systems can still change. Machine transcript.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/ankit-mathur.md
