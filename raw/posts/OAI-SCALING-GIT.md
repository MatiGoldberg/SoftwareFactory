---
id: "OAI-SCALING-GIT"
title: "Scaling Git at OpenAI"
speaker_org: "OpenAI (Aaron Friel, Taylor Blau, Ted Nyman)"
date: "2026-11-02"
url: "https://openai.com/index/scaling-git-at-openai/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P2"
---
Authors: Aaron Friel, Taylor Blau, Ted Nyman. OpenAI Engineering, Nov 2, 2026. System name: Pando.

## Motivation
- Codex increased parallel work: more branches, pushes, merges and fetches from dev environments, research jobs and CI; each push can trigger several jobs fetching the same commit. Slow fetch/push, failed merges, reliability "at times falling below 90%". Kept Git client and protocol.

## Design decisions
- Per-branch coordination (unrelated branches update in parallel).
- Causal consistency: each ref version records new tip, its pack and dependencies; no repo-wide point-in-time snapshot.
- Packfile reuse: stored packs served to many clients.
- Trunk advertisement: pushes advertise only trunk.
- Compaction: background merging into levels L0 to L4.
- Delivery: packfile-uri through regional caches.
- Agent-driven load: designed for many simultaneous writers/readers; simulations model 100 to 1,000 writers. Pando built with Codex and agents.

## Numbers
- Median push latency "nearly 5x" reduction (also stated "nearly 80%"); nearly a petabyte of Git data/day; >57 TB of packs in one hour; >99% from local disk cache; saturates 10 Gbps links; median packfile <20 KiB, p99 <3 MiB; ref advertisement can exceed 100 MiB with millions of branches; built in 10 weeks.

## Quotes
1. "Pando now powers all development in OpenAI's monorepo."
2. "Pando can deliver a petabyte of Git data per day with just a handful of CPU cores."

## Limitations
- No cross-ref point-in-time view; side-branch pushes resend non-trunk history; simulations synthetic.
