---
id: "AIE-MAERSK-MAINTAIN-CODE"
title: "Agents Made Code Free. Maintaining It Didn't Get Cheaper."
speaker_org: "Dmitry Buykin, Maersk"
date: "2026-11-12"
url: "https://ai.engineer/code/2026/talks/online-dmitry-maintenance"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "dup"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-dmitry-maintenance.md"
---
CODE 2026 version of the talk already noted as AIE-MAERSK-MAINTAIN (file 14).

**Video:** https://www.youtube.com/watch?v=oeknLUsN_GE (order example 0:01:34; evidence 0:13:08). Speaker: Dmitry Buykin, Maersk. Online track, Nov 12, 2026.

## Mechanisms
- Experts define "correct" for business instructions that tests cannot check; prose and structured blocks share one document.
- Repeated agent paths become workflow tools; decisions stay in an expert-owned table; a person takes over when no row fits.
- Runtime selects facts for the model, passes handles for large data, validates writes, uses a journal to prevent duplicate execution.
- Instruments such as blast radius flag abrupt changes so the architect reads only where needed.
- Every outcome goes into a ledger; memory split into "what happened" and "what is true now".
- Evidence ranked by what it proves, replay of real tasks at the top; new checks must fail once on purpose before trusted.
- Retired variants lose their tests; pruning in small weekly amounts.

## Numbers
- 110 countries; ~10,000 scenarios; "three quarters"; "less than 1%"; "several thousand past sessions"; "10 to 20" open loops; "about a quarter"; "Over 6 months"; two gauges run today, six more next. (Some figures garbled in transcript.)

## Quotes
- "Verification speed is the limit."
- "Experts own the decision table and the model only picks a row."

## Limitations
- Self-reported; several gauges planned not built; figure conflicts in transcript.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-dmitry-maintenance.md
