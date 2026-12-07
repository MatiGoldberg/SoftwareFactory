---
id: "AIE-META-ONCALL-CODE"
title: "From answering the page to sharing the on-call rotation"
speaker_org: "Chinmay Gandhi, Swaapnika Motapothula, Vlad Tsvang, Meta"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/online-meta-oncall"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "dup"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-meta-oncall.md"
---
CODE 2026 version of the talk already noted as AIE-META-ONCALL (file 14). Check for additions.

**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, 1:58:35 to 2:14:14 (key section 2:01:49). Speakers: Chinmay Gandhi, Swaapnika Motapothula, Vlad Tsvang, Meta. Online track, Nov 11, 2026.

## Mechanisms
- One AI teammate per on-call rotation, a continuing loop across alerts, tickets, deploys, incident history.
- Team-owned memory: retrieve entries, score whether they helped, promote or retire them.
- Autonomy ladder: investigate only, then draft fixes for approval, then handle lower-criticality work alone.
- Trust granted per action, based on mistake cost, detectability, track record.
- Maintenance automation retries or repairs stuck runs and escalates when it cannot.
- Decision queue with a daily digest and one-click next steps.

## Numbers
- Page numbers are mostly illustrative scenario values (12 alerts, three tickets, etc.); time savings not measured.

## Quotes
1. "The unit of trust is the action, not the agent's general reputation."
2. "The agent should not preserve a mistaken instruction merely because someone once wrote it confidently."

## Limitations
- Time savings unmeasured (rigorous study planned); illustrative examples; machine transcript.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-meta-oncall.md
