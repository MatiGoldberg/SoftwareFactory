---
id: "AIE-ATLASSIAN-SDLC"
title: "The SDLC You Build Yourself"
speaker_org: "Andy Wong, Andrei Bocan, Shane Wolf, Atlassian"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/ojJXgXLUQFc-sdlc-you-build-yourself"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Not in the approved list; found while searching the ai.engineer library. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=youtube-9a3275dac7d508a432ff&format=json"
---
Not in the approved list; found while searching the library. Hands-on session.

**Video:** https://www.youtube.com/watch?v=ojJXgXLUQFc (57:48). Speakers: Andy Wong, Andrei Bocan, Shane Wolf, Atlassian. World's Fair 2026.

## Mechanisms
- Jira coding agent starts from a work item, drawing on Confluence, email and Slack context ("left and right of code").
- AI Reviewer checks bugs, standards and requirements; resolution rate ~40% vs human baseline 45%.
- Context engine: graph databases and agentic search across Jira, Confluence, Bitbucket, Notion, Slack.
- Verification: agent checks acceptance criteria in a hosted, Docker-enabled container.
- Standards: repository-scoped rules applied during PR review.
- AutoDev: selects backlog work, opens PRs, pauses for missing requirements and review (initial-release plan).
- AI Planner: checks feasibility against current code and historical decisions.
- Orchestration: epic decomposition plus Jira automation; no built-in dependency scheduler.

## Numbers
- ~40% vs 45% resolution; ~15,000 repositories; ten thousand services; 3 to 5 assigned PRs per person/week; 50 small PRs/day.

## Limitations
- 40/45 comparison lacks defined population; AutoDev not demoed live; code-context early access. Vendor talk.
