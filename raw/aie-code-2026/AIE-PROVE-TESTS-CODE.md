---
id: "AIE-PROVE-TESTS-CODE"
title: "Give the PR writer an evidence packet, not another context dump"
speaker_org: "Stephen Chin (Neo4j), Cassandra Chin"
date: "2026-11-12"
url: "https://ai.engineer/code/2026/talks/online-stephen-cassandra"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "dup"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-stephen-cassandra.md"
---
CODE 2026 version related to AIE-PROVE-TESTS (file 14), now framed around an evidence packet for PR writers.

**Video:** https://www.youtube.com/watch?v=y9JtCCZP2MQ, Day 2, 6:57:39 to 7:20:36 (architecture comic 7:11:05). Speakers: Stephen Chin (Neo4j), Cassandra Chin (independent). Online track, Nov 12, 2026.

## Mechanisms
- Tracetune gathers agent session traces; separate writer and reviewer steps draft PR descriptions.
- Relate, an embedded Rust graph database, records relationships among changes, commands and checks and returns a connected "neighborhood brief"; local compute, not LLM inference.
- Higher-quality writer model kept; cheaper reviewers cross-check the draft against the evidence packet.
- Evaluation with PR Bench: audit traces, code, LLM judges, human review.

## Numbers
- Judge scores "74 to 76" vs "82 to 86" (1 to 100 scale, transcript); "71 tests"; roughly halved token use.

## Quotes
1. "A pull request can contain good code and still give its reviewer a bad account of what happened."
2. "A diff can show what changed. It cannot by itself establish why a command was run"

## Limitations
- Team-reported; cost excludes collection/storage; promotes own tools; revision loop can still produce unsupported claims.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-stephen-cassandra.md
