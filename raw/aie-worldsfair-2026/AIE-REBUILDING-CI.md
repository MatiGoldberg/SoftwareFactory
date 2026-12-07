---
id: "AIE-REBUILDING-CI"
title: "Rebuilding CI for AI-Scale Commit Volume"
speaker_org: "Gautam Korlam, Sonar"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/7b9tov5Uc5s-rebuilding-ci-ai-scale-commit-volume"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Not in the approved list; found while searching the ai.engineer library. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=youtube-b8ddd21e366910598188&format=json"
---
Not in the approved list; found while searching the library. Event: AI Engineer NYC 2026 Online Talks.

**Video:** https://www.youtube.com/watch?v=7b9tov5Uc5s (19:18). Speaker: Gautam Korlam (formerly Uber build and merge infrastructure; Gitar co-founder; now Sonar).

## Mechanisms
- Individually green changes can still break main: SubmitQueue tests likely combinations in parallel; Uber's serial merging created a backlog that "could take twenty days to clear".
- Agents increase arrivals faster than queues drain.
- Every failure adds another CI trip; levers: shorter CI runs, earlier review signals, checks moved earlier.
- Make unchanged work reusable (incremental/warmed CI).
- Route approval by risk, keep authorship separate: low-risk (docs, routine dependency updates) may be auto-approved; payments or authentication need a human; agents must not approve their own work.
- Bind the decision to the code that actually merges: preserve tested commit, test report, finding resolutions, approval independence, override reasons.

## Numbers
- Gitar commit rate up almost 10x over ~2 years; ~25% month-over-month PR growth; at least 13% of PRs had one or more required-check failures; ~10-minute CI to under a minute for warmed incremental steps.

## Quotes
1. "A change could pass CI on its own and still fail when combined with another change."
2. "A passing build alone cannot establish that an agent followed a regulatory requirement."

## Limitations
- Team observations; sub-minute result only for warmed incremental runs.
