---
id: "META-JITTESTING"
title: "Catching Bugs Before They Land: JiTTesting's Human-on-the-Loop Approach at Full Scale"
speaker_org: "Meta (Thummala, Zeng, Harman, Liu, Liu)"
date: "2026-10-29"
url: "https://engineering.fb.com/2026/10/29/security/catching-bugs-before-they-land-jittestings-human-on-the-loop-approach-at-full-scale/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
---
Authors: Sreeja Thummala, Sophie Zeng, Mark Harman, Weini Liu, Eric Liu. Engineering at Meta, Oct 29, 2026 (modified Nov 3). Paper: "Just-in-Time Catching Test Generation at Meta" (arXiv 2601.22832).

## Sections
- **Intro:** Catching Just-in-Time Tests (JiTTests) use LLMs to catch bugs in code changes before they land; now part of Meta's infrastructure, not a prototype.
- **Advantage:** most AI review tools review like a human; JiTTests generate executable tests showing a concrete behavioral difference introduced by a change. More compute, but catches bug classes LLM review may miss (Table 1 compares).
- **Implementation, two tandem workflows:** intent-aware (infer change intent and risks, build mutants for plausible bugs); dodgy diff (treat every diff as a mutant, generate tests exposing behavior differences). False positives filtered by rules plus an LLM-as-Judge ensemble. Human review kept, aiming to reduce load.
- **How it works:** 1) Targeting/triggering: overnight on spare capacity, targeting the previous day's "risky" diffs using a mechanism similar to Diff Risk Score; 2) two workflows generate tests that kill mutants; failing tests on the real diff harvested as "weak catches"; 3) LLM-as-Judge ensemble classifies weak catches using test code, execution outcome, diff, inferred intent; 4) deterministic Rule-Based Assessor ("RubFake") filters false positives; together they rank candidates; 5) Human-on-the-loop: system decides whether to contact engineers; humans set criteria and review outcomes in aggregate, not every output (Table 2).
- **Why it matters:** AI-generated testing can scale technologically and socially; engineers rarely need to read test code. Pattern: define success criteria, let AI run tests, monitor in aggregate, intervene at policy level.

## Numbers
- 589 engineers engaged ("64% of our outreach"); engineers report "60% rate of true positives"; 74 serious (SEV) privacy bugs caught at diff stage in H1 2026; privacy SEVs reduced by 20% over that period; "hundreds of millions of lines of code".

## Quotes
1. "Rather than a human-in-the-loop approach, where a human engineer reviews every output"
2. "its judgements are non-deterministic and challenging to verify"
3. "Engineers define success criteria early, let AI execute the testing, monitor the outcomes at an aggregate level"

## Limitations (implied)
- ~40% of reported findings not true positives; LLM judge non-deterministic; more compute; no baseline for the 20% figure.
