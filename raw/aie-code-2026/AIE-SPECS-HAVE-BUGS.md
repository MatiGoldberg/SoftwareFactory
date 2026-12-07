---
id: "AIE-SPECS-HAVE-BUGS"
title: "Specs have bugs too"
speaker_org: "Rajath Kotyal, AWS"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/online-aws-specification-analyzer"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Verbatim machine transcript available at transcript_url; download it into raw/inbox/ to upgrade to full."
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/online-aws-specification-analyzer.md"
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, 1:50:46 to 1:58:35. Speaker: Rajath Kotyal, AWS (automated reasoning group). Online track, Nov 11, 2026.

## Section account
- **Introduction:** backorder example: two individually sensible rules conflict when combined. Better code generation cannot determine which rule the author meant. Proposal: inspect the specification before the coding agent implements it, combining an LLM's translation with a solver's checking.
- **Find the problem before it becomes code:** three defect kinds: conflicts across sentences; single-sentence problems (vague verb, unstated condition, inconsistent detail); gaps (rules cover submitted and completed orders but not idle ones). Automates part of the design review engineers already do.
- **Let the LLM translate and the solver check:** pipeline (slide): 1) LLM refine wording; 2) LLM formalize requirements into SMT formulas; 3) SMT solver analyzes for conflicts, gaps, scenarios. Solver precision does not prove the translation captured intent; an LLM can produce a consistent but wrong reading.
- **Sample interpretations, then compare meaning:** translate the same requirement several times ("seven or 10 times"); cluster outputs by logical equivalence to reveal distinct assumptions. Next action: accept a clear interpretation, ask the author to resolve ambiguity, or abstain. Example "remove the record": delete vs retain-and-hide (differs in retention, recovery, future queries); tool surfaces the choice instead of resolving it in code.
- **The author still owns the intended behavior:** no automatic oracle for spec meaning; a consistent spec can describe the wrong product. LLM translates, solver checks, human makes the consequential choice. Evidence described as emerging.

## Numbers (transcript, citing public research)
- "20 to 40%" accuracy drop of LLM code with unclear prompts; "60 to 90%" of valid code still wrong; "two times" more regressions in deployment.

## Quotes
1. "Better code generation cannot settle which business rule the author actually meant."
2. "There is no automatic oracle for what a specification should mean."
3. "Formal checking is useful precisely when its scope stays clear."

## Limitations
- Cannot establish business intent; translation consistency is not faithfulness; no thresholds for accept/ask/abstain; evidence "thin". Project called "KO specification analyzer" in machine transcript (likely misrecognized).

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/online-aws-specification-analyzer.md
