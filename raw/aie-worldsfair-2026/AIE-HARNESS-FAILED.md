---
id: "AIE-HARNESS-FAILED"
title: "Your Agent Didn't Fail. Your Harness Did."
speaker_org: "Vinoth Govindarajan"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/BInpv7lGp1o-your-agent-didnt-fail-your-harness-did"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Upgrades an abstract-only entry in sources/14. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=your-agent-didn-t-fail-your-harness-did&format=json"
---
**Video:** https://www.youtube.com/watch?v=BInpv7lGp1o (18:26). Speaker: Vinoth Govindarajan (page describes work on core data and AI infrastructure at OpenAI; earlier Apple, Uber). Full essay, 10 sections. Examples drawn from public OpenClaw issues.

## Mechanisms
- **01 Refund remembered until next turn (0:32):** a reply can succeed while the durable record is missing.
- **02 Model proposes, harness commits, receipt proves (2:01):** own state, order mutations, prove actions. Transcripts record what was said; receipts record what was allowed, attempted, confirmed.
- **03 Assembled working set (4:11):** each turn rebuilt from transcript, session state, memory, policy, tools.
- **04 State ownership (6:18):** each fact needs a system of record that can replay it.
- **05 Ordered mutations (8:11):** whole-snapshot saves cause lost updates; one ordered commit path per mutable state boundary.
- **06 Bounded waits (9:55):** deadlines, timeouts, terminal outcomes for runs, tools, channels.
- **07 Scoped approval (11:19):** approval binds to the exact action and expires.
- **08 Edge evidence (13:00):** tool success is not delivery; receipts preserve absence of confirmation.
- **09 Production audit (14:08):** trace trigger, inherited state, authority, execution, verified outcome.
- **10 Across turns (16:18):** better models do not repair missing persistence.

## Quotes
1. "Delivery can succeed while persistence fails"
2. "Approval is scoped execution state."
3. "A successful send proved transport, not future context."

## Limitations
- Not an OpenClaw maintainer; Agents SDK only "a starting point".
