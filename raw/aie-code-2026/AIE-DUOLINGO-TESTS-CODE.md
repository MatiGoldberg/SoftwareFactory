---
id: "AIE-DUOLINGO-TESTS-CODE"
title: "Duolingo's Test-Writing Agent Is a Pull-Request Lifecycle, Not a Prompt"
speaker_org: "Kush Agrawal, Duolingo"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/online-duolingo-tests"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "dup"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-duolingo-tests.md"
---
CODE 2026 version of the talk already noted as AIE-DUOLINGO-TESTS (file 14).

**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, from t=16974s (4:42:54); PR lifecycle at 04:50:40. Speaker: Kush Agrawal, Duolingo. Online track, Nov 11, 2026.

## Mechanisms
- Coverage reports uploaded to S3; a selector ranks files (MVVM files 2.5x boost, legacy files pushed down, UI code skipped, large files penalized).
- Temporal runs one child workflow per file; an agent writes tests and opens a labeled PR.
- Recurring lifecycle workflow takes at most one action per PR per pass.
- Failing CI triggers repair, capped at five attempts; green CI leads to reviewer assignment via git blame.
- Rejected files enter a 30-day cooldown.
- Layered shortcut defenses: deterministic file-type rules, AI review, LLM judge.

## Numbers (article)
- ~1.8M lines of code; >200,000 lines of tests. Coverage moves: 11% to 72%; 9% to 58%; 5% to 41% (also 24%, 59%, 30.6%, 62% cited). Early batches: 17 PRs with 8 merged; 40 with 19 merged (~50%). 700 human-approved merged PRs; 225,000 lines.

## Quotes
- "Automation supplies work; it does not make the human approval disappear."
- "No single prose instruction carries the whole safety boundary."

## Limitations
- Self-reported; agent not shown as sole cause of coverage gains; classifier replacement is a proposal.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-duolingo-tests.md
