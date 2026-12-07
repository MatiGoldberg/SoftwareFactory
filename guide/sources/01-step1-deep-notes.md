# Deep notes for Step 1 (fetched 2026-12-07)

Practical detail pulled from full pages. Quotes are verbatim; the rest is paraphrase. Used by guide Part 1 and Part 2.

## [SPOTIFY-HONK-3] Feedback loops (Honk part 3)
URL: https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3
- Three failure modes: no PR; PR fails CI; PR passes CI but is functionally wrong, "the most serious error".
- Verifiers activate by repo contents ("a Maven verifier activates if it finds a pom.xml file in the root of the codebase"). Agent sees them as one MCP tool, never the build system directly.
- Verifiers parse output with regexes to "extract only the most relevant error messages on failure" and "return a very short success message otherwise".
- All verifiers run before PR opens (Claude Code stop hook). "If one of the verifiers fails, the PR isn't opened".
- LLM judge: "uses the diff of the proposed change and the original prompt". Main catch: agent going outside the prompt (refactors, disabling flaky tests). Vetoes about a quarter of sessions; agent course-corrects about half the time. "We have yet to invest in evals for our judge."
- Sandbox: "runs in a container with limited permissions, few binaries, and virtually no access to surrounding systems". Push, Slack, prompt authoring live in surrounding infra.

## [SPOTIFY-HONK-1] Background coding agent (part 1)
URL: https://engineering.atspotify.com/2025/11/spotifys-background-coding-agent-part-1
- Fleet Management: containerized transformation jobs open PRs across repos; about half of Spotify PRs automated since mid-2024.
- Before agents the Maven dependency updater script grew "to over 20,000 lines of code"; agent replaced the transformation step only, rest of pipeline unchanged.
- 1,500+ agent PRs merged; 60 to 90% time saved on migrations. Worked for: breaking-change upgrades (Scio), language modernization, UI component migration, schema-bound YAML/JSON config.

## [STRIPE-MINIONS-2] Minions part 2
URL: https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2
- Blueprints: state machine that "intermixes deterministic code nodes and free-flowing agent nodes". Agent nodes: "Implement task", "Fix CI failures". Deterministic: "Run configured linters", "Push changes".
- Local lint subset before push; max two CI rounds (CI + autofix, then one agent fix attempt, then second CI). More rounds have diminishing returns.
- Isolated devbox in QA env, no prod data or arbitrary egress; ready in about 10 s from a warm pool.
- Context: rule files scoped to directories, attached as agent traverses; shared by Cursor, Claude Code and minions.
- Toolshed MCP: ~500 tools, small default subset per minion.
- Human reviews every PR; "no human writes it". 1,300+ PRs merged per week.

## [META-JITTEST] JiTTesting at full scale
URL: https://engineering.fb.com/2026/10/29/security/catching-bugs-before-they-land-jittestings-human-on-the-loop-approach-at-full-scale/
- Runs overnight on risky diffs. Two generators: "dodgy diff" (treat diff as mutant; tests that distinguish diff from parent) and intent-aware (LLM infers intent, lists risks, builds mutants, generates tests to kill each).
- Failing tests = "weak catches"; ranked by an LLM-judge ensemble plus RubFake, a deterministic rule-based false-positive killer.
- Human-on-the-loop: engineer only confirms whether a behaviour change was intended.
- 60% engineer-reported true-positive rate; 74 privacy SEVs caught in H1 2026; privacy SEVs down 20%.

## [AN-CODE-REVIEW] How the Claude Code team does code review
URL: https://claude.dev/blog/solving-code-review-at-anthropic/
- Goal: most PRs merge with at most one human, "with no increase in reverts or incidents". Guardrail metrics: revert and incident rate.
- Passes: pre-PR verification with evidence; AI review vs repo and stated intent; separate security review ("A PR can't merge while any finding ... is still open"); required CI; human approval scaled by risk (low none, medium one, high two); merge queue, flags, gradual release.
- False-positive control: parallel finders, then a voting group; drop style-only findings (A/B tested); severity tags Important/Nit/Pre-existing; every finding answered; repeated flags fixed at source (CLAUDE.md, REVIEW.md, skill, lint rule); depth setting per repo.
- Quality measurement: comment outcomes (fixed, wrong, intentional, didn't matter); clean-PR runs for false alarms; daily eval set from past incident and revert PRs; prompt/model changes kept only if score rises.
- Convergence: one-round pass 65% to 78%; mean reviews to pass 2.08 to 1.32; cap three rounds.
- Humans keep: direction, risky code (any CI workflow file always needs a person), pattern-setting architecture. "An agent's approval never counts as a person's." Person directing the agent counts as one required reviewer. Approvals bind to a commit.

## [MS-CCA-DOTNET] Ten months with CCA in dotnet/runtime (full read to 100k chars)
URL: https://devblogs.microsoft.com/dotnet/ten-months-with-cca-in-dotnet-runtime/
- Success by category: Removal/Cleanup 84.7%, Testing 75.6%, Refactoring 69.7%, Bug fix 69.4%, Update/Upgrade 67.4% ("often involve complex dependency chains"), Feature 64.5%, Performance 54.5%.
- 1-10 line changes 80% success; 101-500 lines 64%.
- Setup mattered most: sandbox firewall blocked NuGet feeds; after setup fixes success rose 38.1% to 69%.
- Instructions file content: exact build commands, inner vs outer loop, test conventions, platform limits ("runs on Linux"), skip full baseline build for quick questions.
- "Vague bug reports produce vague fixes." Issues with repro, expected, actual; hypotheses help.
- Review burden: median 10 comments vs 7 for humans; "One person with good judgment and a phone can generate PRs faster than a team can review them."
- Failure modes: platform-specific code, unvalidated perf claims, architecture, tests that "validate existing incorrect behavior", scope.

## [MS-FUNCTIONS-INCIDENTS]
Fetch returned metadata only. Retry later from a browser. [GAP]

## Microsoft internal review platform: Agency Review (public traces only)
- Azure/azure-messaging-ai-context PR 21: Agency Review is "the 1ES successor to PR Assistant". General review plus rule-based review; a built-in critic re-checks each finding and drops immaterial ones (not configurable). Rules have an ID and a "Why:" line. Repo config: `agency.toml` plus trigger config; strict-rules agent as `agents/strict-rules-review.agent.md`; rules as skills (`skills/<name>/SKILL.md`). CLI pipeline `agency review` prepare, validate, consolidate, publish. Internal docs at eng.ms (not reachable).
- microsoft/vscode-dotnettools issue 3282: Agency Review runs a custom `Change-Reviewer` agent as a domain reviewer via `agency.toml`, dispatched by `.azuredevops/policies/agency-triggers.yml`; incremental re-review de-duplicates threads; "non-blocking/informational findings are posted `Closed`; only blocking findings stay `Active`".
- microsoft/FluidFramework PR 28506 (not merged): Agency plugins live under `.agency/plugins/<name>/` with `agency.json`, `.claude-plugin/plugin.json`, `skills/<skill>/SKILL.md`; profile registered in `agency.toml`; run as `agency copilot --profile <name> -p "..."`.
- Implication: in ADO, an Active (unresolved) comment thread blocks completion when the "check for comment resolution" branch policy is on. So Agency Review findings posted Active can act as a gate. To confirm with Mati.

## Controlled rollout at Microsoft [MS-SAFE-VELOCITY]
URL: https://www.microsoft.com/en-us/research/publication/safe-velocity-a-practical-guide-to-software-deployment-at-scale-using-controlled-rollout/
- Controlled rollout "applies controlled experimentation to each ring of a traditional phased rollout"; evaluated on hundreds of Office rollouts; "product teams experience most benefits when the two approaches are integrated". Covers rollout duration, metric choice, per-ring pass criteria.
