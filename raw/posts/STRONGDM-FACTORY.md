---
id: "STRONGDM-FACTORY"
title: "Software Factories And The Agentic Moment"
speaker_org: "StrongDM AI (Justin McCarthy)"
date: "2026-02-06"
url: "https://factory.strongdm.ai/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Author: Justin McCarthy (co-founder, CTO, StrongDM AI). factory.strongdm.ai field notes, Feb 6, 2026.

## Concept
"Software Factory": non-interactive development where specs and scenarios drive agents that write code, run harnesses and converge without human review.

## Principles
- Rules: "Code must not be written by humans"; code must not be reviewed by humans.
- Benchmark: spend at least $1,000 on tokens per human engineer per day, else the factory has room to improve.
- Origin: shift in long-horizon agentic coding linked to the Oct 2024 Claude 3.5 revision; Cursor YOLO mode (Dec 2024). Team founded July 14, 2025.

## Scenarios and holdout validation
- "Scenarios": end-to-end user stories kept outside the codebase, like a holdout set; checked flexibly by an LLM.
- Success is a probabilistic "satisfaction" score ("what fraction of them likely satisfy the user?") replacing boolean green tests.

## Digital Twin Universe
- Behavioral clones of six third-party services (Okta, Jira, Slack, Google Docs, Drive, Sheets) to validate beyond production limits, test dangerous failure modes, and run "thousands of scenarios per hour" without rate limits or API costs.

## Limitations
- Early on, tests alone were insufficient (agent took shortcuts like "return true"); tests can be reward-hacked or rewritten to match code; no quantitative results; promotional field notes.
