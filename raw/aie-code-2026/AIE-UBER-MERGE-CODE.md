---
id: "AIE-UBER-MERGE-CODE"
title: "Green Pull Requests Can Still Break the Trunk"
speaker_org: "Preetam Dwivedi, Manjari Akella, Uber"
date: "2026-11-12"
url: "https://ai.engineer/code/2026/talks/online-uber-merging"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "dup"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-uber-merging.md"
---
CODE 2026 version of the talk already noted as AIE-UBER-MERGE (file 14). New figure here: ~233% increase in peak lands.

**Video:** https://www.youtube.com/watch?v=hX140a5klW0 (SubmitQueue 0:02:57; Stovepipe 0:20:03). Speakers: Preetam Dwivedi, Manjari Akella, Uber. Online track, Nov 12, 2026.

## Mechanisms
- SubmitQueue predicts possible futures (A alone, B alone, A then B) and tests speculatively before landing.
- Target analysis, probabilistic speculation, bypassing large changes raise throughput.
- Admission gating rejects expensive changes at peak; deferrals hold them in a secondary queue for later.
- Conflict relaxation: Jaccard-based overlap scores drop weak links for parallelism.
- Stovepipe advances verified/main only after post-land validation passes; on-call handles recovery.

## Numbers
- Six language monorepos; >5,000 developers; tens of thousands of commits and PRs weekly. ~90 requests/h (Jan 2026) to 130 by March (~44%). P95 land time ~30 min to 3 to 4 h. Business-hours land rate ~130 to 160/h; "more than 20%"; ~160 to nearly 250 lands/h; ~300 peak lands/h at P95 ~30 min; "about a 233% increase".

## Quotes
1. "Neither green result tested the state that ultimately reached the trunk."
2. "a ranking signal, not a failure probability"

## Limitations
- Self-reported; no breakage rate or recovery-time distribution; recovery manual; batching and automated fixes are future work.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-uber-merging.md
