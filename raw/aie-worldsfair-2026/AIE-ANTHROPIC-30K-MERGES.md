---
id: "AIE-ANTHROPIC-30K-MERGES"
title: "How Anthropic Merges 30,000 Code Changes a Day"
speaker_org: "Manish Kapur (Sonar), Addy Osmani (Anthropic)"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/AnsXWH2_EBU-anthropic-merges-30-000-code-changes-day"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Not in the approved list; found while searching the ai.engineer library. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=youtube-f156355e599d3988254b&format=json"
---
Not in the approved list; found while searching the library. Event edition and date not stated on page (related article dated 2026-08-21).

**Video:** https://www.youtube.com/watch?v=AnsXWH2_EBU (18:52). Speakers: Manish Kapur (Sonar), Addy Osmani (Member of Technical Staff, Anthropic).

## Mechanisms
- Generation outpaces review: output grows faster than teams can review line by line.
- Light and dark factories: "lights-on" process with human judgment vs "dark" process with less intervention; Anthropic described as "light factories with some dark corners".
- First-pass agent review: Claude consults team guidance in CLAUDE.md and AGENTS.md, then tries the result with browser tests, linting and other checks.
- Verification evidence: screenshots or video let humans inspect what the agent exercised.
- Layered checks: deterministic analysis, agentic review, supply-chain security target different failure classes.
- Controls: agent identity, telemetry, permissions, sandboxing.
- Labeling and ownership: agent-written PRs labeled by author, but a named human owner stays accountable.

## Numbers
- 30,000 merged changes/day (vs roughly 2,500 in May); ~3,000 PRs for a claude.ai refresh; "threefold" performance improvement (metric unspecified); CircleCI analysis: 59% throughput rise, 28 million CI workflows, three in ten merge attempts fail; Sonar survey 76%, 85%, >1,000 developers; Sonar/Faros slide figures 84%, 51%, 31%; autonomous-factory projections 5%, 34%, 39%; "six to nine months"; "end of 2027".

## Quotes
1. "Fast to write is not fast to ship."
2. "light factories with some dark corners."
3. "Agent authorship does not transfer ownership: a named person remains responsible for the change and for fixing failures."

## Limitations
- Many statistics from Sonar slides or second-hand (CircleCI, Faros, no baselines); threefold metric unspecified; not independently verified.
