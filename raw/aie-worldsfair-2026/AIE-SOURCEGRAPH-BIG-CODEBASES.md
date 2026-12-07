---
id: "AIE-SOURCEGRAPH-BIG-CODEBASES"
title: "AI Coding Agents Are Breaking Big Codebases"
speaker_org: "Dan Adler, Sourcegraph"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/Bdrs3uAX0_M-ai-coding-agents-are-breaking-big-codebases"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Upgrades an abstract-only entry in sources/14. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=youtube-90cf2172f3deeeb0ffd0&format=json"
---
Library title differs from the schedule title ("The Enterprise Agentic Gap: When Developer-Level AI Tools Hit Millions of Lines").

**Video:** https://www.youtube.com/watch?v=Bdrs3uAX0_M (12:23). Speaker: Dan Adler, CEO, Sourcegraph. Full article, six sections.

## Mechanisms
- **Maintenance problem:** long-lived systems in banking, insurance, logistics, payroll need reliable upkeep ("unglamorous but load-bearing"). 72% of software industry employment is in companies with >500 people (employment, not repo size).
- **Faster generation:** more review and coherence work; four risks: duplicated functionality, drifting standards, brittle service dependencies, security upkeep.
- **Scale:** a top-10 US bank has 90,000 repositories to update after an npm supply-chain vulnerability; completion requires finding all affected repos.
- **Search and code graph:** agents need codebase-wide visibility; code graph combining search with compiler-accurate analysis.
- **Agentic Batch Changes (public beta):** agents for judgment-heavy edits, deterministic scripts for repeatable ones, CI and PR feedback drive revision, coverage tracking records progress (goal 100%).
- **Mercari example:** from two known repos with a GitHub code-injection issue, broader search found 80 potential vulnerabilities across hundreds of microservices.

## Quotes
- "You can't grep what you literally cannot see."
- "Visibility is infrastructure"

## Limitations
- Anecdotes, not measured failure rates; 80 findings are "potential"; code graph schema unspecified. Vendor talk.
