---
id: "MS-DEVOPS-PLAYBOOK"
title: "DevOps Playbook for the Agentic Era"
speaker_org: "Microsoft (David Sanchez)"
date: "2026-04-15"
url: "https://devblogs.microsoft.com/all-things-azure/agentic-devops-practices-principles-strategic-direction/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Author: David Sanchez (Microsoft). All things Azure blog, Apr 15, 2026. Strategy/opinion; partly AI-assisted (disclosed).

## Principles
- DevOps foundations are prerequisites; agents amplify existing practices.
- Engineer roles: system designer, agent operator, quality steward.
- Repositories become the primary interface; conventions explicit and machine-readable.
- From ad hoc prompts to versioned specifications.
- Agent governance: consistency, auditability, scope control.
- Pipelines shift from gatekeepers to active verifiers.
- Metrics emphasize outcomes over volume.

## Practices
- Audit six foundations before scaling: CI/CD, automated testing, IaC, security scanning, branch protection, observability.
- Four collaboration zones: IDE, PR, CI/CD pipeline, production.
- Three verification layers: structural, semantic, provenance.
- Pipeline safeguards: path-based restrictions, dependency allowlists, prompt-injection scanning.
- Four specification stages: ad hoc prompts, template prompts, structured specs, living specs.

## Maturity model
- L1 Reactive: manual deployments, inconsistent testing, no agent-specific governance.
- L2 Foundation: automated CI/CD and IaC, shared instruction files, basic AI tool policies.
- L3 Structured: custom agents, spec-driven development, formal governance, delegation chains tracked.
- L4 Optimized: living specs, collaborative remediation loops, continuous governance, attestation standards.
- "Most organizations today are between Levels 1 and 2."

## Quotes
1. "agents do not magically fix broken engineering practices. They scale them."
2. "The future of DevOps is not about replacing humans with agents."

## Limitations
- No empirical data; promotes GitHub Copilot and Azure.
