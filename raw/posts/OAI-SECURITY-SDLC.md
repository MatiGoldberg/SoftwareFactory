---
id: "OAI-SECURITY-SDLC"
title: "Building security review into your SDLC with Codex Security"
speaker_org: "OpenAI (Vanessa Sauter)"
date: "2026-11-23"
url: "https://developers.openai.com/blog/building-security-review-into-your-sdlc-with-codex-security"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Author: Vanessa Sauter, Cyber Deployment Engineer, OpenAI. OpenAI Developers blog, Nov 23, 2026.

## Core argument
AI-accelerated development outpaces manual security review; deploy agentic security workflows matching agentic development speed (Codex Security and CLI).

## Four principles
- **Give agents system-specific context:** assets, trust boundaries, security requirements via threat models, security policies, architecture docs, kept current.
- **Integrate review into development:** local work, PRs, CI, with clear triggers.
- **Set scope and reporting thresholds deliberately:** diff scan, component assessment or full repo scan; stricter thresholds for sensitive areas (auth, billing).
- **Make findings inspectable:** code locations, reasoning, severity, confidence, remediation, and what was reviewed, excluded or deferred.

## Mechanisms
- Threat model in a committed file (e.g., docs/security/threat-model.md) referenced during PR reviews and scans.
- SECURITY.md defines evaluation/reporting; auto-review defaults to High, manual to Medium; path overrides lower thresholds for sensitive paths (e.g., Low for superset/security/).
- CLI modes: --working-tree, --diff (not with --path), --path. Outputs: report.md, scan-manifest.json, findings.json, coverage.json.
- GitHub Actions: weekly scan (Mondays 07:23 UTC); dependency-change scan with 45-minute timeout.

## Quotes
1. "To keep up, we must now deploy agentic security workflows that match the speed of agentic SDLC."
2. "Reports should explain the relevant code locations, reasoning, severity, confidence, and remediation guidance."

## Limitations
- Agents cannot infer assumptions code can't establish (compensating controls, shared responsibilities); diff scan is partial; monorepo scope mapping is org-maintained; without a threat model, Codex regenerates one each review.
