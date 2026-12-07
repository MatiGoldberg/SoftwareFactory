---
id: "AIE-JUDGE-HALLUCINATES"
title: "Your Judge Is Hallucinating Too"
speaker_org: "Brian Kennedy, ZoomInfo"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/brian-kennedy"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/brian-kennedy.md"
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY&t=22303s (from 6:11:43). Speaker: Brian Kennedy, Principal Engineer, ZoomInfo. Main stage, Nov 11, 2026.

## Section account
- **Introduction:** an agent reported a scheduled email; the LLM judge accepted it although the tool result showed a failed Salesforce record creation. The evaluator "can believe the agent's account instead of the evidence."
- **The reassuring story beats the failed tool call:** reference set of 500 production steps, regraded by a larger frontier model and hand-checked. Existing judge ~65% correct, 118 false accepts.
- **Ask narrower questions about the evidence:** replaced one general "is this good?" judge with fixed yes/no checks answered from tool calls and results. Decision model "Jev" outputs accept/redo/stop probabilities plus seven bounded checks. Email case: ~0% accept, 97% redo, 3% stop; ~0.2 s vs 2.5 s for the LLM judge. Thresholds: accept at >=30%; redo/stop at <=5%; otherwise defer to the LLM.
- **Offline result is not permission to take over:** confident on ~70% of the reference set; caught 74 of 82 bad accepts there. Shadow mode: ~37,000 verdicts; 728 tool-failure cases, LLM judge caught 294, Jev 623. Email step: 1,081 runs; LLM judge caught 1, Jev 876. Reported 10x speed and 40x cost reduction.
- **Judge the postcondition, not the promise:** next step (not done): per-tool postconditions (was the message delivered; does the record exist).

## Limitations
- Seven checks not enumerated; thresholds dataset-specific; offline and shadow only; machine transcript.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/brian-kennedy.md
