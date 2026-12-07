---
id: "AIE-HARNESS-DELETE"
title: "I deleted 90% of my harness (And It Got Better)"
speaker_org: "Philipp Schmid, Google DeepMind"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/philipp-schmid"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/philipp-schmid.md"
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, 2:21:16 (t=8476s) to 2:36:45. Speaker: Philipp Schmid, Member of Technical Staff, Google DeepMind. Main stage (excerpt), Nov 11, 2026.

## Mechanisms
- **Task reward and tool sequence:** model gets only outcome feedback from a verifier, not instructions on which tools to use. Each tool call costs a model turn: "around 10 turns" for a multi-tool path vs "two" for a single inline script; "around 10x" more tokens.
- **One-tool harness (bash):** single bash tool in a clean subshell, with a description parameter and background handoff after timeout; files as plans and memory; agent can invoke itself as a subagent. Exception: terminal images are bytes, so a media-view variant was tested.
- **Evaluation:** ~350 coding, terminal and office tasks across four harnesses; scores within "about six points"; tokens/task, cache hit rate and dollar cost differ more; bash-only "almost 2x cheaper".
- **Model generation effect:** Gemini 4 Carbon averaged 2.2 to 3.7 commands per bash call vs 1.3 to 1.8 for 3.5 Flash; up to 3x fewer tokens. Revisit the harness with each model; consider code-mode interfaces with structured outputs.

## Quotes
1. "accuracy alone is an incomplete way to choose a harness"
2. "remove scaffolding in an evaluation environment, give the model room to use the computer"

## Limitations
- Each task run once (gaps may be noise); opening audio missing; fewer tools does not solve security; an evaluation experiment, not production policy.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/philipp-schmid.md
