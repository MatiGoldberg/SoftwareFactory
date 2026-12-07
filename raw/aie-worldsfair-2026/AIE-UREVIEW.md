---
id: "AIE-UREVIEW"
title: "Building uReview, Uber's Multi-Agent Code Review Engine"
speaker_org: "Will Bond, Ameya Ketkar, Uber"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/EL123UNokkI-building-ureview-ubers-multi-agent-code-review"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
notes: "Upgrades an abstract-only entry in sources/14. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=youtube-6b5fc2bd09d9cd27bedf&format=json"
---
**Video:** https://www.youtube.com/watch?v=EL123UNokkI (15:07). Speakers: Will Bond, Ameya Ketkar, Uber. Page has a full edited article.

## Mechanisms
- **Review becomes the bottleneck:** time to first review rose from 3 h (2024) to 9 h (2026), across 12 sites and six language monorepos; PR volume and size grew over 24 months.
- **Shared platform, distributed ownership:** teams author review knowledge through Uber's existing ownership model; platform centrally handles risk-based effort and required security/compliance checks.
- **Generate broadly, then filter:** requests from GitHub, Phabricator and the agent loop; multiple generators propose comments; post-processing rates, categorizes, filters, deduplicates.
- **Observability:** developer sentiment, addressal rate, agent trajectories each answer a different question.
- **Team-owned rules:** custom agents, AI linters, deterministic routing, feedback to rule authors.
- **Agent-facing review:** accuracy must rise because agents act on comments; human effort moves to architecture and product judgment. Auto-approve/land is a near-future direction.

## Numbers
- ~25,000 comments/week; ~10% get feedback; 4% of PRs get negative feedback; 67% overall addressal; "almost three quarters" of high-severity addressed; 60% lower cost than naive; "roughly 70% higher quality and accuracy" (undefined metric).

## Quotes
1. "Accuracy must rise because errors can create an unstable review-and-repair cycle."
2. "The key warning is that a model does not reliably signal when its review is wrong."

## Limitations
- Thresholds and dedup algorithm undisclosed; addressal is a proxy; 70% has no defined metric or baseline; different denominators.
