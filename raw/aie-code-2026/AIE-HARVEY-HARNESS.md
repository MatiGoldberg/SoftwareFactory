---
id: "AIE-HARVEY-HARNESS"
title: "The harness has to finish the job"
speaker_org: "Joey Wang, Harvey"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/online-harvey-agent-platform"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-harvey-agent-platform.md"
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, from 1:37:50. Speaker: Joey Wang, Harvey. Online track, Nov 11, 2026.

## Section account
- **Introduction:** Harvey's internal platform Spectre runs agents (not a coding tool competitor). Use grew beyond code to data questions in Slack and a marketing prototype.
- **Own what happens after the code is written:** overnight alerts become fixes validated on a real stack with proof attached to the PR. Follow-up loop reads CI failures and retries. Human review and automerge stay separate steps. Projects store team knowledge and trusted skills.
- **Make every action callable:** if a person can click it, an agent can call it via CLI.
- **Deduplicate, then make capacity fair:** repeated alerts join open investigations. Fair-launch queue reserves room for interactive work and limits per-person concurrency.
- **Fix one bottleneck, meet the next:** local repo copies replaced slow checkouts. Rising PR volume lengthened merges (unsolved). Automations get budgets, expiry dates, and auto-disable after failures.

## Numbers (transcript)
- More than one agent started per minute on average; 10,000 PRs (page says "thousands"); ~460 users last month; 5 to 10 agents per laptop; ~6,500 CLI tasks/month by October; ~900 agents on one bug vs ~50 tasks/day normally; ~950 tests in ~3 h; queue latency ~2 s to 70 ms on a 300-task synthetic burst; 4 of 5 agent PRs merged after the follow-up loop; 1 merge in 20 carries proof; ~110 people ran automations; disabled after 5 consecutive failures.

## Quotes
1. "The difficult part was not persuading a model to write code."
2. "More agents were not more independent evidence. They were duplicate demand."
3. "Human approval remains distinct from generating a patch or enabling automatic merging."

## Limitations
- Merge coordination unfinished; can't isolate which fix produced improvements; 300-task figure is synthetic. Machine transcript.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-harvey-agent-platform.md
