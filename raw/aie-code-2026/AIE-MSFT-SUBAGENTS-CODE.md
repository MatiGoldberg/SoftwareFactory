---
id: "AIE-MSFT-SUBAGENTS-CODE"
title: "Sub-Agents Are a Distributed System (And Nobody Gave You a Consistency Model)"
speaker_org: "Girish Konda, Microsoft"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/online-subagent-distributed-systems"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "dup"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-subagent-distributed-systems.md"
---
CODE 2026 version of the talk already noted as AIE-MSFT-SUBAGENTS (file 14).

**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, from 6:37:54 (failure model 06:41:02, SAFE 06:47:48, concurrency 06:54:37). Speaker: Girish Konda, principal software engineer, Microsoft (views his own). Online track, Nov 11, 2026.

## Mechanisms
- Failure as a value: workers report done, not done, evidence, side effects. "Could not check" distinct from "checked and found no".
- Timeouts as suspicions: recorded as unknown; real cause kept; initialization gets its own timeout.
- SAFE model: Sourced reads (provenance and freshness checked at decision time); At-most-once effects (identities and read-back); Fan-out budgets (gates and refusals); Explicit outcomes (stale, unknown).
- Fencing-style approval: approval binds to one exact action and is checked at the execution gate.
- Concurrency limits: cold-start gate, session cap, capacity reserved before work starts.
- Code-side checks: orchestrator verifies schema, evidence, freshness, arithmetic.

## Numbers
- 80%; "ten to six"; "one thousand to six hundred"; 1%; "five-minute" freshness (context per transcript).

## Quotes
1. "Could not check" is different from "checked and found no."
2. Provenance makes a fact checkable, not necessarily true.
3. Submission is not confirmation.

## Limitations
- No exactly-once delivery; no automatic rollback of partial work; no global ordering; assumes a single orchestrator; overhead may be unnecessary for draft-only agents.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-subagent-distributed-systems.md
