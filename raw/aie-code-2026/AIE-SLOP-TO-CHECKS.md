---
id: "AIE-SLOP-TO-CHECKS"
title: "All Code Is Slop (Except Mine)"
speaker_org: "Lauren Tan, SpaceXSI"
date: "2026-11-11"
url: "https://ai.engineer/code/2026/talks/lauren-tan"
source_type: "conference talk (AI Engineer CODE 2026, reading edition)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the reading-edition page (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
transcript_url: "https://ai.engineer/api/code/reading-download/transcripts/lauren-tan.md"
full_transcript: "AIE-SLOP-TO-CHECKS-TRANSCRIPT.md"
full_transcript_note: "Gemini transcript of the standalone YouTube upload (https://www.youtube.com/watch?v=O_zcc6Xl12g); timestamps there differ from the livestream timestamps used here."
---
**Video:** https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 1, 1:01:02 to 1:18:38 (trust pyramid at 1:03:55). Speaker: Lauren Tan, Principal Engineer, SpaceXSI. Main stage, Nov 11, 2026.

## Section account
- **Introduction:** goal is trust: raise generated-code volume without multiplying defects; six-month investment in the agent environment.
- **Put the strongest constraints in the code:** deterministic layers (API design, architecture, lint rules, types, tests) ranked above prose rules (trust pyramid). The codebase is a major agent input; workarounds and deprecated patterns get copied.
- **Eliminate a class of mistake instead of reviewing it forever:** restrict React useEffect to framework internals ("Dune" framework); enforce separate electron-main and electron-renderer directories via dependency analysis and lint.
- **Comments can preserve the workaround you wanted to remove:** agents used comments to justify timer-based patches; team restricts comments and uses lint errors pointing to root cause.
- **Review behavior and evidence, not only the diff:** runtime verification, feature maps, reusable CLI drivers, TLA+ model checking, Lean proofs, Bombadil property-based UI testing.
- **Automate the outer loop after improving the inner one:** improve constraints first, then automate; a release routine fuzzes the app and auto-merges fixes.

## Numbers
- "11,000 pull requests" last month; "about half a percent" relative revert rate. Transcript only: 300 PRs per engineer in 2026 vs 3 in 2024; 99% of comments banned; 70% of daily tokens; stable releases about once a day; 227 contributors in October.

## Quotes
1. "Improve the code agents learn from."
2. "Adding an outer loop to an unreliable inner loop would generate more unreliable work."
3. "A factory does not rescue a bad process by running it faster."

## Limitations
- Team's own outcomes, not controlled. Formal verification "not a silver bullet". useEffect restriction is local. Machine transcript.

## Links
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/lauren-tan.md
