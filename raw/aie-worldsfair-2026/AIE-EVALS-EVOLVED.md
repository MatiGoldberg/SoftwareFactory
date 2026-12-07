---
id: "AIE-EVALS-EVOLVED"
title: "Your Agent Evolved. Your Evals Didn't."
speaker_org: "Ameya Bhatawdekar, Braintrust"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/nxokqOq1imY-your-agent-evolved-your-evals-didnt"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Upgrades an abstract-only entry in sources/14. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=your-agent-evolved-your-evals-didn-t&format=json"
---
**Video:** https://www.youtube.com/watch?v=nxokqOq1imY (24:13). Speaker: Ameya Bhatawdekar, VP Field CTO, Braintrust. Full essay, 11 sections. (Schedule abstract described an SRE incident agent through six architecture generations.)

## Mechanisms
- Evaluation expands with architecture: single model calls, fixed chains, ReAct tool loops, workflow graphs, agents with memory, sandboxes and MCP connections.
- Chains get intermediate evals (parsing, retrieval, context construction, generation).
- Graph workflows get evals for branch behavior, inter-node contracts, classifier accuracy, retries.
- Repeated trials measure distributions via pass@k = 1-(1-p)^k and pass^k = p^k (no k given).
- Production data feeds a flywheel; "Topics" clustering surfaces new failure categories.

## Quotes
1. "Architecture follows model capabilities; evaluations must follow architecture."
2. "A single successful trace is insufficient evidence of repeatable behavior."
3. "Discovering a new category changes the definition of what must be evaluated."

## Limitations
- Qualitative; no thresholds or k; vendor talk.
