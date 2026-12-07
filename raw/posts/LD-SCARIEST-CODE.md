---
id: "LD-SCARIEST-CODE"
title: "Stories from the Factory Floor: Building a software factory on our scariest code"
speaker_org: "LaunchDarkly (Alexis Georges)"
date: "2026-08-03"
url: "https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/"
source_type: "blog"
retrieved: "2026-12-07"
retrieval_method: "WebFetch structured extract (site not reachable by direct download from this environment; tool will not return verbatim text)"
completeness: "extract"
priority: "P1"
---
Full title: "Stories from the Factory Floor: Building a software factory on our scariest code". Author: Alexis Georges, LaunchDarkly. Aug 3, 2026.

## Sections
- **Intro:** contrasts the "dark factory" ideal with real legacy codebases; found no one applying factory patterns to enterprise legacy code, so tested it.
- **The haunted codebase:** flag-targeting UI, the oldest and most business-critical frontend: ~66,000 lines of React across 400+ files, Redux and Immutable.js patterns over a decade. A rollout-menu change had previously stalled a team.
- **The bet:** two senior engineers, Claude Code, six weeks, $10K inference budget. Goal: 100% functional and visual parity, not a redesign. Constraints: no scope creep, fixed timebox, budget ceiling, zero customer disruption.
- **Getting the line ready:** context for agents, faster feedback loops (builds, lint, type checks), guardrails, agentic code review early, Meticulous for visual regression testing.
- **Plan vs reality:** agents missed behavior; team repeatedly asked them to re-check against the legacy implementation as ground truth. By week six ~36,000 lines written and far from done.
- **Remodeling room by room:** abandoned one continuous autonomous build; worked phase by phase (22 phases, grew to 34), each a feature of thousands of lines, human in the loop.
- **The dark factory is a trap:** "autonomy trap" / "Rube Goldberg development": over-engineering agent-checking-agent systems; argues for human steering; friction shows where agents get stuck.
- **The control layer:** whole rewrite behind feature flags, agentic code review behind each flag, internal dogfooding before customers, rollback when drifting.
- **Lessons:** ambition over velocity; vague intent yields vague results; bottlenecks move (to code review); trust the existing code as the spec, skip upfront ceremony.

## Numbers
- Final ~39,000 lines of TypeScript and CSS across 380+ files; ~$7K of $10K spent; ~5,000 customers touch the UI daily.

## Quotes
- "The old code is ground truth."
- "Friction is signal, not noise."
- "Human steering is a force multiplier."
- "If I did it again, I'd trust the old code more."

## Limitations
- Did not finish in planned time; customer rollout pending at publication; single-team first-person report.
