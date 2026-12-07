---
id: "OAI-PERSISTENT-AGENTS"
title: "Securing persistent agents like OpenClaw at OpenAI"
speaker_org: "OpenAI (Kevin S Lin)"
date: "2026-11-12"
url: "https://developers.openai.com/blog/securing-persistent-agents-like-openclaw-at-openai"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Author: Kevin S Lin. OpenAI Developers blog, Nov 12, 2026.

## Context
- Persistent agents run 24/7 with broad scope and act without user input. OpenAI has persistent agents company-wide, including hundreds of OpenClaw agents; over 500 run proactively in the background.
- Threat model partly internal: agents can change their own configuration and write arbitrary code. "Attacks come from the inside when agents take misaligned actions."

## Mechanisms
- **Trusted vs untrusted execution:** gateway (configures the agent) is trusted deterministic code; harness, environment and generated code are untrusted. Gateway runs in a separate container (at OpenAI, a separate cluster) via remote harness execution.
- **Sandbox boundaries:** network allowlist with explicit denials (incl. 169.254.169.254 metadata endpoint); writes limited to agent working dirs; process isolation via Codex Linux sandbox; credential broker keeps secrets out of view; danger-full-access mode removed; only cached web search.
- **Model-based safeguards:** auto-review, a second agent monitors and approves the primary agent's actions; enforced on all OpenClaw agent actions; reserves human attention for high-value approvals.
- **Agent identity:** unique identity per agent tied to a ChatGPT Service Account: own inference credential, auditing, ability to turn inference off.
- **Observability:** all control-plane config changes and agent turns logged; logs restricted to a few security team members.

## Limitations
- Real-world deployment limited; no established best practices; model-based reviewer is itself a model; env-var exclusion doesn't hide credentials in files; OpenClaw Enterprise in pilot.
