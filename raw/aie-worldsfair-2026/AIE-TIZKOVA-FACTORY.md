---
id: "AIE-TIZKOVA-FACTORY"
title: "What It Actually Takes to Build a Software Factory"
speaker_org: "Tereza Tizkova, Factory"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/vGCJ7diEtrw-what-it-actually-takes-build-software-factory"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Upgrades an abstract-only entry in sources/14. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=youtube-9ba06075c7046d62c104&format=json"
full_transcript: "AIE-TIZKOVA-FACTORY-TRANSCRIPT.md"
full_transcript_note: "Gemini transcript of the standalone YouTube upload (https://www.youtube.com/watch?v=vGCJ7diEtrw); timestamps there differ from the livestream timestamps used here."
---
Library title differs from the World's Fair schedule title ("Rise of the Software Factory").

**Video:** https://www.youtube.com/watch?v=vGCJ7diEtrw (22:49). Speaker: Tereza Tizkova, Factory. Full essay on page.

## Mechanisms
- **Full lifecycle:** feedback, prioritization, implementation, validation, production testing, learning; autonomy across the cycle is central.
- **Agnosticism and economics:** connects to Slack, GitHub; avoids committing to one model. Cost levers: change default models, cache repeated context, route tasks between models.
- **Model routing:** a classifier picks the cheapest model predicted to meet the capability threshold; frequent switching is the main risk.
- **Verifiable completion:** completion criteria must describe the intended result; an agent can pass a flawed test without finishing ("cheating").
- **Missions:** orchestrator writes a validation contract before implementation; workers run sequentially with fresh context; two validators check code (lint, types, tests) and user behavior (clicking through the app).
- **Deferred context:** short tool lists; full specs loaded only when needed.
- **Codebase readiness:** reproducible environments, tests and automated checks, documentation; plugins codify team knowledge.
- **Human role:** choose what to build, monitor agent teams (proposed direction).

## Numbers
- ~25% savings (Factory benchmark, routing); 50%+ token savings from deferred context; 16-hour customer run; 40% of the process spent on validation.

## Quotes
1. "Stop making a frontier model the default for every task."
2. "a fresh head, in the human-team analogy"

## Limitations
- Benchmark conditions unspecified; 16 h and 40% are run characteristics, not reliability evidence. Vendor talk.
