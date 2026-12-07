---
id: "AIE-RECOVERY-TESTED"
title: "An Agent's Change Is Not Safe Until Its Recovery Has Been Tested"
speaker_org: "Tanmay Sah, Dolly Sah"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/online-undo-button"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-undo-button.md"
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, 4:26:17 to 4:42:54. Speakers: Tanmay Sah, Dolly Sah (no affiliation given). Online track, Nov 11, 2026. Research: UndoBench and EvoUndo.

## Section account
- **Introduction:** an agent patches a repo, passes tests, produces a release; a downstream integration fails. Git revert does not cover external effects (API-created tickets, runtime settings, notifications). Question: can an agent recover after partial success?
- **A timeout is not proof nothing happened:** service creates ticket 781, ack lost; agent retries, creates duplicate. Right response depends on timing: before mutation, retry may be safe; during, inspect partial state; after a committed mutation with lost ack, discover the committed effect first.
- **Recovery needs pre-change evidence:** repo snapshots insufficient for tools, middleware, deployment systems, databases, runtime config; also for self-modifying agents (prompts, tools, listeners, routing). Example timeout 30 to 60: needs a pre-state witness (original value) and a recovery language expressive enough to reverse or compensate.
- **Capability improvements can introduce recovery defects:** EvoUndo experiment.
- **Make recovery an admission test:** propose, record, test, independently verify, then admit or repair/reject. Candidates come with an effect contract and recovery plan; system captures pre-state, applies mutation in a test environment, executes recovery, independent verifier checks recovered state. Admit only if capability and recovery criteria both pass.
- **Retry, restore, compensate or stop:** retry when state verified unchanged; restore when prior state known and reversal exists; compensate when an external effect committed and can't be reversed; stop/escalate when safe recovery can't be verified.

## Numbers
- UndoBench: 2,880 paired trials (normal vs injected failure). Normal success 84%. Recovery: 47% of normally successful trials (different denominators). Duplicate effects in 54% of relevant retry trials.
- EvoUndo: 600 self-evolution tasks; 478 capability improvements; 197 of those had recovery defects (~42%). Four verifier-guided repair strategies under the original recovery language recovered 0 of 197. Precise changed-state info: 0 to 38 of 48. Richer undo operations: 0 to 142 of 143. Richer recovery language: 180 of 197 (~92%). Admissible improvements 281 to 461 of 600.

## Quotes
1. "A timeout tells us that the response didn't arrive, not that the operation failed."
2. "An agent can become more capable while becoming less recoverable."
3. "A verifier can establish something meaningful without establishing everything."
4. "The missing undo button is not a button."

## Limitations
- Speakers' own evaluation, not a universal failure rate. Different denominators. State-equivalence checks cover evaluated effects and sampled states only. Some effects need compensation or escalation. Machine transcript errors. Papers and repo not linked on the page.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-undo-button.md
