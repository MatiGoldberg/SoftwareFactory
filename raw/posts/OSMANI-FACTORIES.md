---
id: "OSMANI-FACTORIES"
title: "Software Factories, Light and Dark"
speaker_org: "Addy Osmani"
date: "2026-07-20"
url: "https://addyosmani.com/blog/software-factories/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P3"
---
Author: Addy Osmani. Blog, Jul 20, 2026.

## Frameworks
- Loop: one agent cycling gather context, act, check, repeat until a condition. Harness: sandbox, tools, memory, gates around a loop. Software factory: many harnessed loops fed by a work queue and drained through a human review gate.
- Light factory: humans stay in the loop, judgment moves upstream to design and architecture. Dark factory: code ships without a human reading it, verified only by machines.
- Comprehension debt: gap between how much code exists and how much humans understand.
- Back pressure: autonomy should not exceed what can be cheaply and reliably verified; verification is the bottleneck.
- Automation rule: loops earn full automation only when checks are cheap, fast and hard to fake; keep humans where a wrong call is expensive.
- Predefined control-flow graphs keep agents on sanctioned paths. Engineers own the "outer loop" of judgment, approval, consequences.
- Mentions agent reliability across "three to ten steps" vs "twenty"; enterprise systems "a decade or more" old.

## Quotes
1. "Verification, not generation, is the real constraint on a factory."
2. "A dark factory doesn't pay it down; it takes it on as fast as it can, with the tests green the whole way."
