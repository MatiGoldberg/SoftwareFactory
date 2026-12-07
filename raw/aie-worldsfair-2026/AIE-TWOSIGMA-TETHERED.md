---
id: "AIE-TWOSIGMA-TETHERED"
title: "Tethered: Our Agents Are Us"
speaker_org: "Shu Fang, Two Sigma"
date: "2026 (World's Fair, exact date not on page)"
url: "https://ai.engineer/talks/wCIYViPd4SU-tethered-our-agents-are-us"
source_type: "conference talk (AI Engineer World's Fair 2026, library essay)"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract of the ai.engineer library essay (tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
notes: "Upgrades an abstract-only entry in sources/14. Verbatim transcript JSON at transcript_url."
transcript_url: "https://ai.engineer/api/data/transcript?slug=youtube-8acee04c409cbd23da4e&format=json"
---
**Video:** https://www.youtube.com/watch?v=wCIYViPd4SU (21:09). Speaker: Shu Fang, Two Sigma (own views). Full essay, six sections.

## Mechanisms
- **Remote agents force an identity decision:** cloud agents reachable from mobile, Slack, browsers, running under each employee's identity. Separate per-user agent identities rejected (permission drift, duplicate licensing, shared-data incompatibility).
- **Wrong boundary:** running as the user removes sync problems but collapses human/agent distinction in identity logs. Per-user Kubernetes namespaces; a sidecar mounts identity from a separate identity service.
- **Two dangers:** attribution (logs can't show agent-initiated actions); web access (exfiltration, hostile input, licensing).
- **Propagated header:** an agent marker moves through calls like a trace ID, preserving the route of multistep work. Not authentication.
- **One controlled web path:** "Web Grounding for Enterprise" provides search/fetch inside existing network controls; native search/fetch tools denied.
- **Shipped vs remaining:** personal agents self-service; team or company-wide promotion still needs normal production review.

## Numbers
- Indexed data available within ~24 h; frequently updated sites ~6 h (time-bound observation).

## Quotes
- "Authentication establishes who is acting; a propagated agent marker records whether an agent initiated the work"
- "The provenance header is not authentication."

## Limitations
- Curation can fail; self-managed model direction is personal view.
