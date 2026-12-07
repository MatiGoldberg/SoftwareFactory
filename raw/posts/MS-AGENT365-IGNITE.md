---
id: "MS-AGENT365-IGNITE"
title: "What's new in Microsoft Agent 365: Ignite 2026"
speaker_org: "Microsoft (Agent 365 team)"
date: "2026-11-17"
url: "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P3"
---
Author: carolinestanford (Microsoft). Microsoft Tech Community, Agent 365 blog, Nov 17, 2026 (updated Dec 2). Product announcements.

## Identity
- Connected platform agents automatically receive a Microsoft Entra Agent ID (rollout completing December).
- Local agents get their own Entra Agent ID, starting with GitHub Copilot CLI and Claude Code (preview). Entra Agent ID extends to Microsoft Autopilot (preview).
- Secretless authentication via Entra workload identity federation for supported connections.

## Governance
- Plugins and skills governance GA. MCP server governance via Azure AI Gateway and LiteLLM (preview); admins see dependent agents and plugins before blocking a server.
- Action center (preview) surfaces inactive and ownerless agents. Local and shadow agent governance (preview).

## Permissions
- Conditional Access evaluated at the point of action, not only at sign-in. Separate access policies for agents acting on a user's behalf.

## Audit
- Export Agent Activity syncs agent traces into Azure Monitor and Application Insights; filter by agent/platform; choose which prompts/responses are included.

## Numbers
- "more than 50 million agents" since May 2026 launch; "more than 60 local AI agents"; "over 80% of AI spend".

## Quotes
1. "Those boundaries are enforced outside the agent's control, so the agent cannot grant itself more access."
