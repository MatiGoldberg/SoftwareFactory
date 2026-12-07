---
id: "OAI-PROD-MONITORING"
title: "Production monitoring with Codex"
speaker_org: "OpenAI (Anke Hao, Tony Loehr, Tony Alaniz)"
date: "2026-11-24"
url: "https://developers.openai.com/blog/production-monitoring-with-codex"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
---
Subtitle: "Investigate production failures with Codex using telemetry, deployment history, and code." Authors: Anke Hao, Tony Loehr, Tony Alaniz (Codex deployment engineers). OpenAI Developers blog, Nov 24, 2026. Includes a demo video (Grafana, Kubernetes, Codex Security).

## Sections
- **Intro:** paged on-call engineer manually searches logs, metrics, code; Codex sorts through these when an alert fires, using existing tools.
- **Incorporating Codex, eight-step flow:** 1) trigger (alert, incident, operator request); 2) collect evidence (logs, traces, metrics, runtime state); 3) correlate context (code, deployments, config, incident history); 4) form hypotheses (evidence-backed causes, discriminating tests); 5) propose a bounded action ("Specific, reversible, and linked to evidence"); 6) human approval ("A named approver authorizes the action"); 7) verify recovery ("Check trusted, agreed recovery signals"); 8) document outcome. Failure branches: denied, revise proposal; not recovered, investigate further.
- **Give it the right access:** relevant context and instructions on where sources live; typically read-only, start small, widen when needed; dedicated service accounts. Three layers: observability platform, Codex execution environment, model inference layer.
- **Proposing a fix:** root-cause hypotheses with evidence and citations for every judgment; optional executor (RCA) plus reviewer agent challenging hypotheses; proposal includes a rollback plan, delivered as report or PR.
- **Reviewing and verifying recovery:** human approver gatekeeps; Codex helps check recovery signals and write the postmortem.
- **Creating a repeatable workflow:** rehearse on past incidents; convert runbooks into skills; refine by (1) listing connectors used and retrying with fewer, (2) revising instructions where a human corrected Codex, (3) comparing single agent vs agent+reviewer on time to root cause/mitigation and correction frequency. Package as skill or plugin.

## Quotes
- "Codex can be the first one to wake up."

## Limitations
- Recommended practice, no measured results; failure modes not discussed beyond citations and approval; no definition of when broader access is justified; depends on codified runbooks.
