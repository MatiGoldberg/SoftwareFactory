---
id: "AIE-ROBINHOOD-REVIEW"
title: "Who reviews the bots?"
speaker_org: "Chetas Joshi, Robinhood"
date: "2026-11-12"
url: "https://ai.engineer/code/2026/talks/online-robinhood-review"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-robinhood-review.md"
---
**Video:** https://www.youtube.com/watch?v=MQiojLnK-E0 (official replacement recording, 0:00 to 0:28:00). Speaker: Chetas Joshi, Robinhood data platform team. Online track, Nov 12, 2026.

## Section account
- **Introduction:** schema change widening an integer column to bigint; CI passes and registered consumers look fine, yet it may break downstream. Answer: hybrid reviewer. Scripts check authoritative facts, an agent searches code and reasons about risk, people keep decisions needing authority or information neither layer has.
- **Layer one, deterministic scripts against systems of record:** column exists in schema registry; table has an owner; PII tags present; registered consumers tolerate the change; production-scale staging test with mock data meets the freshness target. Failure turns CI red and blocks the PR. Limit: lineage knows only recorded relationships.
- **Layer two, agent searches for relationships the catalog missed:** gets the diff, author's explanation, repo tools; follows changes into pipeline definitions and access grants; cannot query production state or the live catalog. Example: found an unregistered job reading the widened column and writing into a downstream integer column. Reports "none found" only for places searched. Human confirmed the job was live; remedy was sequencing (widen downstream first, then merge).
- **Protected decisions never become automatic approvals:** sensitive-data grants, migrations that change meaning (not mechanics), low-confidence verdicts always go to a person. Escalations carry specific comments, an evidence chain, and a reason.
- **Improve rules from explained corrections:** reviewers reply agree/disagree with reasons. Weekly, the on-call engineer updates review rules by hand; nothing retrains automatically. Encryption case: PII column encrypted before landing; human accepted non-sensitive label for that pipeline only (warns against a general rule). Retagging miss: downstream reader still used the open copy; new rule: on re-tag to sensitive, search for consumers still reading the copy.
- **Review got lighter, not human-free.**
- **Blind spot:** layers run independently in parallel; neither sees the other's state; agent tools are read-only repo search; if one side can't finish, system waits for a person (no automatic fallback).
- **Proposed shared entry point (not built):** one entry point sees the whole PR; a classifier decides grouping; agent gets callable layer-one checks.

## Numbers (speaker-reported, as of Aug 31, 2026)
- 2% miss rate (mostly rule gaps, not judgment failures). ~60% of data-pipeline PRs merge without human review. ~75% less manual review effort. ~132 engineering hours saved/month. Incidents tied to those PRs down ~30%. No clean false-escalation rate.

## Quotes
1. "Finding no consumers in the searched code is not evidence that no consumers exist."
2. "Merge still requires both passing checks and an approving review."
3. "let the agent flag the risk but never clear it on its own."
4. "Scripts prove what can be proven."

## Limitations
- Speaker-reported, no independent causal evaluation; data-pipeline PRs only. Manual rule updates. Proposal not built.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-robinhood-review.md
