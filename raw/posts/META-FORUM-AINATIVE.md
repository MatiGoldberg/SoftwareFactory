---
id: "META-FORUM-AINATIVE"
title: "How Meta Built Forum With AI-Native Engineering"
speaker_org: "Meta (Shengbo Guo et al.)"
date: "2026-10-15"
url: "https://engineering.fb.com/2026/10/15/ml-applications/how-meta-built-forum-ai-native-engineering/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Authors: Shengbo Guo, Bohou Luo, Shubhojeet Sarkar, Vivian Qu, Max (Xiangjun) Fan, Prerna Jain, Mike Plumpe, Chinmay Abhyankar, Rish Tandon. Engineering at Meta, Oct 15, 2026.

## Overview
Forum, a standalone Facebook Groups app, built by a small team treating an AI agent "as a participant in the engineering process rather than a faster way to type." Success measured by production-ready outcomes, not code volume.

## Mechanisms
- **Human-in-the-loop to human-on-the-loop:** agent runs plan, implement, build, test, correct, repeat; engineer sets goals and approves results. "Compiling isn't the finish line, a task is complete only once automated tests and visual checks have passed."
- **Operating model:** five components: rules, skills, agents, commands, hooks. A rule is added when the agent repeats a mistake "more than twice".
- **Four capabilities:** planning as technical specification; automated verification in the loop; simulated user testing with navigation agents; agentic production operations incl. RCA of user feedback.
- **Adapting the environment:** tools to inspect the live view hierarchy; a separate sandbox build flavor keeps prototype code out of production.
- **Stress testing:** repeatable stress scenarios found a memory issue during development ("roughly halving" memory).
- Core feature parity with Facebook Groups in eight weeks.

## Limitations
- Human-on-the-loop is a target; autonomy limited by verifier trust; every shipped change needs engineer sign-off; single case study.
