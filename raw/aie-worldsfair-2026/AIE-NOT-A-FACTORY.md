---
id: "AIE-NOT-A-FACTORY"
title: "No, That's Not a Software Factory"
speaker_org: "Ryan Cooke, WorkOS"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/HvboD89DyQ8-no-thats-not-software-factory"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Not in the approved list; found while searching the ai.engineer library. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=youtube-57277d978a7148abbd0c&format=json"
full_transcript: "AIE-NOT-A-FACTORY-TRANSCRIPT.md"
full_transcript_note: "Gemini transcript of the standalone YouTube upload (https://www.youtube.com/watch?v=HvboD89DyQ8); timestamps there differ from the livestream timestamps used here."
---
Not in the approved list; found while searching the library. Complements WorkOS "Project Horizon" blog (in the awesome-software-factories list).

**Video:** https://www.youtube.com/watch?v=HvboD89DyQ8 (18:59). Speaker: Ryan Cooke, WorkOS. World's Fair 2026.

## Mechanisms
- A PR is an output: PR counts and AI-attributed percentages measure activity, not customer outcomes.
- TARS: coding-agent interface in Slack, Linear, GitHub, subscribed to webhooks. Horizon: infrastructure orchestration in front of an internal MCP gateway.
- Linear ticket dependencies set execution order; completion webhooks trigger the next ticket; reevaluation checks the plan for missing work between steps.
- PM agent drafts a "Hilltop" document and tickets from a Slack brief; approval in Linear starts the project.
- MCP gateway supplies system prompts explaining tools and where data lives (e.g., Snowflake semantic tables).
- TARS handles Slack bug triage and support inspection; company-wide memory layer proposed.
- Proposed measures: customer impact, defect rate, time to recovery, voluntary adoption.
- Authorization for the factory is an open question.

## Quotes
1. "A pull request is an output. What did it change?"

## Limitations
- No numeric results; outcomes "pretty indistinguishable" from engineers driving agents on laptops; drafts overestimate scope.
