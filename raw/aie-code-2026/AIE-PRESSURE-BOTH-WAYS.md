---
id: "AIE-PRESSURE-BOTH-WAYS"
title: "A software factory needs pressure in both directions"
speaker_org: "Dexter Horthy, Factory"
date: "2026-11-12"
url: "https://ai.engineer/code/2026/talks/dexter-horthy"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/dexter-horthy.md"
full_transcript: "AIE-PRESSURE-BOTH-WAYS-TRANSCRIPT.md"
full_transcript_note: "Gemini transcript of the standalone YouTube upload (https://www.youtube.com/watch?v=-NFMsM2y0Vk); timestamps there differ from the livestream timestamps used here."
---
**Video:** https://www.youtube.com/watch?v=y9JtCCZP2MQ&t=29748s, Day 2, 8:15:48 to 8:36:03. Speaker: Dexter Horthy, Member of Technical Staff, Factory (previously CEO/co-founder of HumanLayer). Main stage, Nov 12, 2026.

## Section account
- **Introduction:** software factories predate coding agents: identify a problem, turn it into work, build, test, review, release, observe. Replacing the builder does not make the rest optional. Maintainability = behavior under future work, not style (cites a code-evolution evaluation).
- **Replace one stage, preserve the loop (8:19:55):** "an agent builds the thing" replaces "someone builds the thing". Pre-agent factory has intent, implementation, verification, controlled rollout, user feedback; the agent does not supply product understanding, release safety or evidence of value. Forward pressure: what starts work (feature requests, incidents routed to the factory so on-call gets a proposed PR, not only a stack trace). Backpressure: checks output must meet (agentic code review, agentic testing, CI, linters, formal verification); agents iterate against these before human review.
- **Spend planning effort where rework hurts:** expected pain = likelihood of rework x cost to change. Visual tweaks need little planning; schema decisions more. Tools: a "show me" skill producing HTML mockups/tables/charts (~40,000 installs), screenshots, browsers, videos, curl so agents test their own work. Deterministic lint rules enforce recurring conventions (cites a Cloudflare principal engineer's anti-slop rule repo and a Factory ESLint plugin).
- **Keep experiments cheap and decisions recoverable:** rough prototypes behind feature flags ok. Centralize plans, decisions, execution, feedback. Some infrastructure must be built per company (verification, control surfaces, dev environments).
- **Slop transfers cost to the reader:** long docs/large PRs cheap to produce, expensive to review; poor output compounds as agents imitate it. Response: responsibility, not AI ban (understand problem, own intent and consequences, review what you send, push back on slop). Review depth by stakes. Throughput measures (lines, merged PRs, parallel agents) are intermediate.

## Numbers
- Slop Code Bench: "GPT 5.5 got a 15%"; another model ~16% (transcript/page disagree: 16.3 vs 16%).
- Pharos study cited: "30% of PRs merging without review".
- Factory code-quality rules: "200 custom rules", "50" based on long-standing practice. Cloudflare repo "100-ish rules".
- Planning examples: 6 h on a spec; 5 h detailed spec with ~10% changed; "50% chance" a two-sentence prompt suffices; 20 h hand-coding with 0% agent rework.

## Quotes
1. "replacing the builder does not make the rest of that system optional."
2. "More forward pressure without useful backpressure creates a larger pile of output."
3. "A successful text response is not evidence that a UI works."
4. "Understanding it is not becoming cheap at the same rate."
5. "Lines generated, pull requests merged, and agents running in parallel are at best intermediate measures."
6. "A factory succeeds when it delivers a useful outcome without exhausting the people around it."

## Limitations
- Machine transcript; names/numbers may be misrecognized. Benchmarks ongoing. Says no one has the process "figured out". Referenced tools/studies not linked. Anti-Slop Manifesto: slopmanifesto.com (named, not linked).

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/dexter-horthy.md
