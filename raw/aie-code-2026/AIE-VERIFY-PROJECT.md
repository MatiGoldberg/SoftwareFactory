---
id: "AIE-VERIFY-PROJECT"
title: "Choose the project you can verify"
speaker_org: "Jarred Sumner, Anthropic (Bun)"
date: "2026-11-12"
url: "https://ai.engineer/code/2026/talks/jarred-sumner"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/jarred-sumner.md"
full_transcript: "AIE-VERIFY-PROJECT-TRANSCRIPT.md"
full_transcript_note: "Gemini transcript of the standalone YouTube upload (https://www.youtube.com/watch?v=TvsF67C2F54); timestamps there differ from the livestream timestamps used here."
---
**Video:** https://www.youtube.com/watch?v=y9JtCCZP2MQ, Day 2, 5:19:16 to 5:41:24. Speaker: Jarred Sumner, Anthropic (founder of Bun). Main stage, Nov 12, 2026.

## Section account
- **Introduction:** goal: make Claude Code use less memory and run faster. A Rust rewrite was considered, but Claude Code's tests would have to be ported, so implementation and "source of truth" would change together. Bun's tests are TypeScript and runtime-independent, so he built an ahead-of-time (AOT) compiler for Bun instead. Guiding question: what evidence lets you trust a project written at agent scale.
- **Move compilation out of the running app:** JIT vs AOT; roughly half of CPU time in a typical JS app goes to on-demand compilation (transcript). TypeScript types treated as predictions; monomorphic access becomes direct field access; otherwise checks kept, limited inline caching.
- **Reuse tests that predate the implementation:** checked against existing Bun, WebKit, test262 and Claude Code test suites; Bun's test runner can run in AOT mode. Results split into matching, refused, different. Differential testing: run an app under JIT, AOT and a no-types build; agreement is evidence. Fuzzer generates more cases; a fuzzer reporting no bugs may just not exercise the behavior, so check the tests.
- **Different phases need different parallelism:** several rewrites (too much memory; brittle special cases; compile time too slow). Large initial code-writing batch (one build, not per edit) vs repair phase with many focused agents on individual failures. Favors long-lived subagents that keep code context.
- **Keep measuring while the agent improves:** hourly scorecard vs previous version to catch regressions. AOT not uniformly faster (eval/new Function fall back to interpreter; uglify.js case). Bans some prototype-pollution patterns. Daily work: leading questions, challenging estimates, pushing the model. Rejects generated design-doc volume as a substitute for understanding.

## Numbers
- ~4x less memory, ~2x faster startup; early version "a gigabyte"; with type checker 2x startup, ~3x less memory. Compile time 50 s for Claude Code in v4; under 20 s in v5. 900,000 lines of code; 140 agents at once; "several million line of code PR". Two breaking changes (mostly security). JetStream 3: outperforms JSC JIT and V8 "in most". "a little bit over a month"; five rewrites.

## Quotes
1. "but the tests changed the decision."
2. "it's really easy to fool yourself that it's finding bugs when it's not finding bugs"
3. "The independence of the oracle is the important property."
4. "the tests that predate the project work"

## Limitations
- Own workloads; not a guarantee for all JS. Possibly a sixth rewrite. Multithreading not done. Agent tends to size changes wrongly and talk itself out of them.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/jarred-sumner.md
