---
id: "AIE-PROD-CODE-ACCESS"
title: "We Gave an Agent Production Code Access and Then Tried to Sleep at Night"
speaker_org: "Moritz Johner"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/LqLoYksJ6do-we-gave-agent-production-code-access-then"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Upgrades an abstract-only entry in sources/14. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=we-gave-an-agent-production-code-access-and-then-tried-to-sleep-at-night&format=json"
---
**Video:** https://www.youtube.com/watch?v=LqLoYksJ6do (21:57). Speaker: Moritz Johner (employer not stated on page; library lists the Form3 org). Full essay, 13 sections.

## Mechanisms
- **A version bump is not a finished patch:** dependency patching is an ongoing backlog; the vulnerable component may sit outside manifests (base image, binary URL).
- **Useful access creates a supply chain actor:** guardrails should match those for an engineer.
- **Predictable controller around a reasoning agent:** deterministic Go controller maps OCI images to repositories; agents run only where diagnosis is needed.
- **Assessment to local change:** agent makes the smallest change set and verifies locally; does not commit or push.
- **PR lifecycle outside the agent:** controller publishes, watches CI, retries up to a limit; repairs aim for "minimum forward fixes".
- **Each invocation explains its friction:** agents file retrospectives surfacing infra failures and repo complexity.
- **Useful patch removes an override:** finance example removed obsolete package pins after a base image update.
- **Separate application capabilities from agent credentials:** write access and CI triggering stay in the controller.
- **Repository context as attack surface:** source, READMEs, issues, advisories, CI logs are untrusted; mitigations are steering and end-to-end evals.
- **Docker socket and microVM:** host Docker socket can grant host authority; run Docker inside a Firecracker microVM with host-side egress control over vsock. Sandbox lifecycle (e.g., Kubernetes Agent Sandbox) is separate from isolation runtime.

## Numbers
- "ten issues", "twenty more", ~70,000 changed lines (one remediation diff, not agent-authored).

## Quotes
1. "a useful coding agent is a supply chain actor."
2. "The application can be powerful without making every part equally powerful."
3. "An agent's blast radius is an architectural decision."

## Limitations
- microVM design "still in its infancy"; unknown prompt-injection vectors; agent observability open; TLS interception not developed.
