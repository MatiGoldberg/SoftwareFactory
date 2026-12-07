---
id: "AIE-WHY-FACTORIES-FAIL"
title: "Why Software Factories Fail"
speaker_org: "Dex Horthy, HumanLayer"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/Ib5GBkD555M-why-software-factories-fail"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Not in the approved list; found while searching the ai.engineer library. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=harness-engineering-is-not-enough-why-software-factories-fail&format=json"
full_transcript: "AIE-WHY-FACTORIES-FAIL-TRANSCRIPT.md"
full_transcript_note: "Gemini transcript of the standalone YouTube upload (https://www.youtube.com/watch?v=Ib5GBkD555M); timestamps there differ from the livestream timestamps used here."
---
Not in the approved list; found while searching the library.

**Video:** https://www.youtube.com/watch?v=Ib5GBkD555M (19:18). Speaker: Dex Horthy, HumanLayer. World's Fair 2026.

## Mechanisms
- Production as feedback: dev loops run through PR review, deployment, user reports, monitoring; review and implementation each take hours or days.
- Bottleneck shift: agents shorten implementation; human review stays limiting; "lights-off" removes code reading.
- Training signal: RL rewards attempts that pass held-out tests (fastlane Ruby fix example); passing tests do not penalize poor design or later maintenance cost.
- Earlier alignment: product review, then architecture, then program design (types, signatures, call graphs), then vertical-slice planning, so human review checks agreed decisions.

## Numbers
- 10 to 100x (claimed promise, not measured); 75%; 20% (illustrative rework); 30 minutes planning; 9 programming languages; 20 long-horizon tasks.

## Quotes
1. "a harness cannot by itself repair a missing training objective"
2. "This reward procedure measures passing behavior, not the future cost of changing the implementation."
3. "Maintainability means being able to change one part of a system without unexpectedly breaking others."

## Limitations
- Experience-based; cannot prove quality claim with benchmarks; promotional.
