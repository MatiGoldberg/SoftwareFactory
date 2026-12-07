---
id: "MS-FUNCTIONS-INCIDENTS"
title: "From Coding Agents to Cloud Automation: AI-Assisted Customer Related Incidents in Azure Functions"
speaker_org: "Microsoft Azure Functions team (Tsuyoshi Ushio)"
date: "2026-05-19"
url: "https://techcommunity.microsoft.com/blog/appsonazureblog/from-coding-agents-to-cloud-automation-ai-assisted-customer-related-incidents-in/4516112"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Author: Tsuyoshi Ushio (Microsoft). Microsoft Community Hub, Apps on Azure Blog ("Customer Zero" series), May 19/20, 2026, 10-min read. First in a planned series.

## Stages
- **Early RCA agents (~May 2024):** internal agent built with a Microsoft Research colleague, first a personal tool; "could run multiple queries, explore different hypotheses, and narrow the solution space."
- **Structured agentic workflows:** fixed Kusto queries exposed as tools; predictable but rigid and costly to maintain.
- **Coding agents (~end of 2025):** internal GitHub Copilot-based tool letting teams share VS Code workspaces with agents, skills, repositories; engineers contributed assets readily.
- **Cloud automation:** headless coding-agent service compared with Azure SRE Agent; within a few weeks Azure SRE Agent quality "consistently exceeded" the headless baseline; team focused on it.

## Motivations for cloud automation
- Less dependence on engineers starting investigations; managed identity instead of user credentials; sandboxed, durable execution; avoid user-linked token limits.

## Lessons
1. Prefer guidance over over-specification. 2. Manage context deliberately. 3. Files as durable memory. 4. References over inline knowledge. 5. Make the right repositories visible. 6. Domain knowledge matters most. 7. Streamline domain knowledge updates.

## Quotes
- "Modern coding agents are capable enough that they do not need every step spelled out."
- "the agent needs to reach the right knowledge at the right time without carrying unnecessary context all the time."

## Limitations
- Qualitative only (no error rates, sample sizes); LLM-as-judge results only in charts; evaluation framework deferred to later post.
