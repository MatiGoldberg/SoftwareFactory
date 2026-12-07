---
id: "GOOG-ANTIGRAVITY-SWARM"
title: "How agents are reshaping software engineering"
speaker_org: "Google (interview with Varun Mohan)"
date: "2026-11-30"
url: "https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Interview with Varun Mohan, lead of Google Antigravity; credited "News from Google Team". blog.google, Nov 30, 2026. Promotional.

## Key points
- Mohan uses Antigravity to build and monitor Antigravity itself.
- More than 100,000 Googlers use Antigravity and Gemini 4 daily on large production repos; five weeks of internal testing (multi-package migrations) shaped /swarm.
- Orchestrator switches between Carbon and Hydrogen models within one task rather than a static router (cited separately: near-Carbon success, 19% faster, 24% less quota; Terminal-Bench 4.0).
- /swarm runs parallel agents in isolated workspaces, with verifier agents that run tests and challenge diffs.
- Remote Agents run in cloud VMs, progress viewable in a browser.
- Plugin Marketplace: context from 50+ developer tools, cloud services and MCP servers.
- Codebases should be built for agent verification (fast, deterministic tests); a 45-minute test suite can stop agents from self-correcting.

## Quotes
1. "more than 100,000 Googlers build with Antigravity and Gemini 4 every day"
2. "no single model is right for every turn of a long task."
3. "an agent is only as reliable as the feedback loops you give it to verify its own work."

## Limitations
- Company-reported, no methodology on this page.
