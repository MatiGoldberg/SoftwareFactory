# New source candidates (Phase 1d, enumeration only)

**Status 2026-12-07:** Mati approved the list. Retrieval done: raw materials are in `../raw/` (see `raw/INDEX.md`); Gemini items and gaps are in `raw/inbox/README.md`. Analysis into notes is the next step.

Compiled 2026-12-07. Nothing below has been read in full or analyzed yet. Titles, dates and one-line summaries come from index pages, listings and search results, so treat every line as unverified until retrieval. Proposed IDs follow the SOURCES.md style and are not yet in `references.md`.

**Already covered and excluded:** everything in SOURCES.md (93 notes), the 15 AIE talks in file 14, and the World's Fair 2026 abstracts listed at the end of file 14. Where a new item is a re-run of a covered talk, it is listed under "Possible duplicates" rather than as a new source.

**Priority key.** **P1** = likely to change or strengthen a section of the book (enterprise, brownfield, verification, merge, trust, deployment, cost). **P2** = useful supporting evidence or a second example. **P3** = background or opinion; read only if time allows.

**Retrieval key.** **Text** = a written page exists, web fetch is enough. **Reading edition** = ai.engineer page with a written essay of the talk (how the existing AIE notes were made), no transcript needed. **KB transcript** = transcript already published in Cole Medin's open knowledge base (`github.com/coleam00/cole-medin-knowledge-base`, `raw/` folder, covers uploads up to 2026-07-15). **Gemini** = video only; needs the Gemini prompt at the end.

**Did Mati supply transcripts earlier?** No. Nothing in the project files is a transcript Mati provided. The 15 existing AIE notes were made from the written essays on ai.engineer talk pages (file 14 says so), and the World's Fair entries are schedule abstracts only.

---

## A. AI Engineer CODE 2026 (San Francisco, Nov 10 to 12, 2026)

Index of reading editions: https://ai.engineer/code/2026/talks (50 sessions). Full livestreams: Day 1 https://www.youtube.com/watch?v=ZZ19zhYnDKY, Day 2 https://www.youtube.com/watch?v=y9JtCCZP2MQ. This event happened just before the Nov 14 collection, and none of its new talks are in the notes. Only software-factory-relevant sessions are listed; the rest are product talks or off-topic.

| Proposed ID | Title | Speaker, org | Date | URL | Relevance | Pri | Retrieval |
|---|---|---|---|---|---|---|---|
| AIE-BROWNFIELD-FACTORY | Brownfield factories keep the promises you already made | Justin McCarthy, Diffusion (ex-StrongDM) | Nov 12 | https://ai.engineer/code/2026/talks/justin-mccarthy | Running a factory on an existing product with existing contracts; the book's core scenario | P1 | Reading edition |
| AIE-SAFE-FACTORY | Building a Safe Software Factory | Andrew Finch, Sonar | Nov 11 | https://ai.engineer/code/2026/talks/andrew-finch | Four verification loops around a factory; maps to II.5 to II.8 | P1 | Reading edition |
| AIE-EARNING-AUTONOMY | Earning Autonomy: From Missions to Workstreams | Luke Alvoeiro, Factory | Nov 11 | https://ai.engineer/code/2026/talks/luke-alvoeiro | Autonomy earned per workstream, ~800 merged PRs a week; feeds the trust ladder (III) | P1 | Reading edition |
| AIE-RECOVERY-TESTED | An Agent's Change Is Not Safe Until Its Recovery Has Been Tested | Tanmay Sah, Dolly Sah | Nov 11 | https://ai.engineer/code/2026/talks/online-undo-button | Rollback/undo tested before agent changes ship; II.9 and Act-then-notify rung | P1 | Reading edition |
| AIE-PRESSURE-BOTH-WAYS | A software factory needs pressure in both directions | Dexter Horthy, Factory | Nov 12 | https://ai.engineer/code/2026/talks/dexter-horthy | Forward pressure vs backpressure; match planning to rework cost; turn repeat mistakes into deterministic checks | P1 | Reading edition |
| AIE-FACTORY-ENGINEERING | Software Engineering Is Becoming Factory Engineering | Zach Lloyd, Warp | Nov 12 | https://ai.engineer/code/2026/talks/zach-lloyd | Seven-layer model of a software factory; candidate cross-check for the uber chart | P1 | Reading edition |
| AIE-SPECS-HAVE-BUGS | Specs have bugs too | Rajath Kotyal, AWS | Nov 11 | https://ai.engineer/code/2026/talks/online-aws-specification-analyzer | Automated analysis of specs before agents build; II.2/II.3 | P1 | Reading edition |
| AIE-ROBINHOOD-REVIEW | Who reviews the bots? | Chetas Joshi, Robinhood | Nov 12 | https://ai.engineer/code/2026/talks/online-robinhood-review | Review of agent PRs in a regulated fintech; II.6 | P1 | Reading edition |
| AIE-VERIFY-PROJECT | Choose the project you can verify | Jarred Sumner, Anthropic (Bun) | Nov 12 | https://ai.engineer/code/2026/talks/jarred-sumner | How to trust a large agent-written codebase; verifiability as the selection criterion | P1 | Reading edition |
| AIE-DATABRICKS-WORKFORCE | The Rise of the Agent Workforce: Rethinking Agent Infrastructure | Ankit Mathur, Databricks | Nov 11 | https://ai.engineer/code/2026/talks/ankit-mathur | Agent infrastructure at an enterprise, memory cleanup jobs; V.2 | P2 | Reading edition |
| AIE-HARVEY-HARNESS | The harness has to finish the job | Joey Wang, Harvey | Nov 11 | https://ai.engineer/code/2026/talks/online-harvey-agent-platform | Agent platform in a regulated domain; harness responsibilities | P2 | Reading edition |
| AIE-SLOP-TO-CHECKS | All Code Is Slop (Except Mine) | Lauren Tan, SpaceXSI | Nov 11 | https://ai.engineer/code/2026/talks/lauren-tan | Turning agent corrections into deterministic checks; II.5 verifiers | P2 | Reading edition |
| AIE-TRASH-MOUNTAIN | Software Factories: Escape from Trash Mountain | Steve Yegge | Nov 11 | https://ai.engineer/code/2026/talks/steve-yegge | Why agent-built code degrades and how to slow it; maintenance cost | P2 | Reading edition |
| AIE-JUDGE-HALLUCINATES | Your Judge Is Hallucinating Too | Brian Kennedy, ZoomInfo | Nov 11 | https://ai.engineer/code/2026/talks/brian-kennedy | Measured LLM-judge accuracy on production steps; limits of LLM verifiers | P2 | Reading edition |
| AIE-CLAUDE-FRONTIER | Exploring Claude's Frontier | Lance Martin, Anthropic | Nov 12 | https://ai.engineer/code/2026/talks/lance-martin | Many agents on Git and SQL, agent memory; same author as the Rust post | P2 | Reading edition |
| AIE-CC-BEST-PRACTICES | Rethinking Claude Code Best Practices | Lydia Hallie, Anthropic | Nov 11 | https://ai.engineer/code/2026/talks/lydia-hallie | Updates AN-BESTPRACTICES | P2 | Reading edition |
| AIE-HARNESS-DELETE | I deleted 90% of my harness (And It Got Better) | Philipp Schmid, Google DeepMind | Nov 11 | https://ai.engineer/code/2026/talks/philipp-schmid | Harness minimalism as models improve | P2 | Reading edition (excerpt only) |
| AIE-COGNITION-NEW-AGE | A New Age of Software Engineering | Walden Yan, Cognition | Nov 12 | https://ai.engineer/code/2026/talks/walden-yan | Vendor view of team-level agent work | P3 | Reading edition |
| AIE-COMPANY-AROUND-AGENT | Build the company around the agent, not a pilot project | Quinn Slack, Amp | Nov 12 | https://ai.engineer/code/2026/talks/quinn-slack | Org adoption (VI/VII) | P3 | Reading edition |
| AIE-JUDGEMENT-LAST | Judgement is the last job | Ishaan Dey, Google DeepMind | Nov 12 | https://ai.engineer/code/2026/talks/ishaan-dey | Human role in a factory | P3 | Reading edition |
| AIE-CLINE-LOOP | The Improvement Loop Is the Product | Ara Khan, Cline | Nov 11 | https://ai.engineer/code/2026/talks/online-cline-rsi | System-evolution loop | P3 | Reading edition |
| AIE-SKILL-BEHAVIOR | A Skill's Instructions Are Not Its Behavior | Roey Ben Chaim, Zenity | Nov 11 | https://ai.engineer/code/2026/talks/online-zenity-skills | Security of agent skills; SEC requirements | P3 | Reading edition |
| AIE-RAMP-CULTURE | How to build an agent that builds the culture | Zach Bruggeman, Ramp | Nov 11 | https://ai.engineer/code/2026/talks/zach-bruggeman | Ramp's internal agent adoption | P3 | Reading edition |

**Possible duplicates of covered talks** (CODE 2026 versions; check for new numbers only): Meta on-call ("From answering the page to sharing the on-call rotation", AIE-META-ONCALL), Microsoft sub-agents (AIE-MSFT-SUBAGENTS), Duolingo tests (AIE-DUOLINGO-TESTS), Maersk maintenance (AIE-MAERSK-MAINTAIN), Uber "Green Pull Requests Can Still Break the Trunk" (AIE-UBER-MERGE), Neo4j evidence packet (AIE-PROVE-TESTS).

**World's Fair 2026 follow-up (P2, cheap):** file 14 holds 12 World's Fair sessions as abstracts only (uReview, Rise of the Software Factory, production code access, Sourcegraph enterprise gap, governance bottleneck, and others). Check whether ai.engineer/talks now has reading editions for them; if so, upgrade them from abstract to full note.

---

## B. Frontier-lab and big-tech posts

### Anthropic

| Proposed ID | Title | Date | URL | Relevance | Pri | Retrieval |
|---|---|---|---|---|---|---|
| AN-RUST-MIGRATION | Migrating our Messages API to Rust | 2026-11-25 | https://www.anthropic.com/research/migrating-api-to-rust | Live production service used as the verifier; shadow traffic, checkpoints and fingerprints; nested agent loops; ~70% less CPU, ~20% lower median TTFT, no downtime. Closest public match to "transform an existing high-scale service" | P1 | Text |
| AN-CODE-REVIEW | Solving code review at Anthropic (title from URL slug) | ~Nov 2026 (InfoQ coverage 2026-11-15) | https://claude.dev/blog/solving-code-review-at-anthropic/ | Layered checks, AI reviewers, risk-based human sign-off; merged PRs more than doubled while reverts fell over 40%; review capped at three rounds; CI changes always need a human | P1 | Text |
| AN-SOURCE-CONTROL | Redesigning source control at Anthropic | 2026-10-13 | https://www.anthropic.com/research/redesigning-source-control | Source control and merge under agent load; II.7 | P1 | Text |
| AN-PRAGMATIC-LESSE | How Anthropic builds software in 2026 (Katelyn Lesse, Pragmatic Engineer podcast) | 2026-11-25 | https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in (video https://youtu.be/9oNvKMd7xJo) | Platform lead on the five-month Rust rewrite, shadow mode, AI code review, agent-first on-call triage, hiring changes | P1 | Gemini (newsletter text may be partly paywalled) |
| AN-CONTAIN | How we contain Claude across products | 2026-05-25 | https://www.anthropic.com/research/how-we-contain-claude | Sandboxing and containment; IDN/SEC requirements | P2 | Text |
| AN-HONEYTOKENS | Containing AI agents with honeytokens | 2026-12-03 | https://www.anthropic.com/research/honeytokens | Detecting agents that exceed scope; SEC | P2 | Text |
| AN-MANAGED-AGENTS | Scaling Managed Agents: decoupling the brain from the hands | 2026-04-08 | https://www.anthropic.com/research/managed-agents | Agent runtime architecture; V.2 | P2 | Text |
| AN-AUTO-MODE | How we built Claude Code auto mode | 2026-03-25 | https://www.anthropic.com/research/claude-code-auto-mode | Permission classifier as a guardrail; autonomy rungs | P2 | Text |
| AN-C-COMPILER | Building a C compiler with a team of parallel Claudes | 2026-02-05 | https://www.anthropic.com/research/building-c-compiler | Parallel agents with a test-suite oracle | P2 | Text |
| AN-POSTMORTEM-APR | An update on recent Claude Code quality reports | 2026-04-23 | https://www.anthropic.com/research/april-23-postmortem | Real postmortem of harness/config regressions; II.10 | P2 | Text |
| AN-AGENT-MEMORY | The components of agent memory | 2026-11-06 | https://www.anthropic.com/research/components-of-agent-memory | Context layer and team memory | P3 | Text |
| AN-IDC-VALUE | Understanding the business value of Claude Code (IDC, Anthropic-sponsored) | 2026-12-03 | https://claude.com/resources/articles/understanding-the-business-value-of-claude-code | Four enterprises across the SDLC; vendor-sponsored | P3 | Text |

### OpenAI

| Proposed ID | Title | Date | URL | Relevance | Pri | Retrieval |
|---|---|---|---|---|---|---|
| OAI-MAINTAIN-GPT6 | Maintaining software with the GPT-6 family | 2026-10-14 | https://developers.openai.com/blog/maintaining-software-with-the-gpt-6-family | Agents on maintenance of existing code; brownfield | P1 | Text |
| OAI-PROD-MONITORING | Production monitoring with Codex | 2026-11-24 | https://developers.openai.com/blog/production-monitoring-with-codex | Agents in post-deploy monitoring; II.10/II.11 | P1 | Text |
| OAI-SECURITY-SDLC | Building security review into your SDLC with Codex Security | 2026-11-23 | https://developers.openai.com/blog/building-security-review-into-your-sdlc-with-codex-security | Security verifier in the pipeline; SEC | P2 | Text |
| OAI-CODEX-SANDBOX | Inside the Codex sandbox | 2026-11-18 | https://openai.com/index/inside-the-codex-sandbox/ | Sandbox isolation design | P2 | Text |
| OAI-SCALING-GIT | Scaling Git at OpenAI | 2026-11-02 | https://openai.com/index/scaling-git-at-openai/ | Repo and merge infrastructure under agent load; II.7 | P2 | Text |
| OAI-PERSISTENT-AGENTS | Securing persistent agents like OpenClaw at OpenAI | 2026-11-12 | https://developers.openai.com/blog/securing-persistent-agents-like-openclaw-at-openai | Identity and controls for always-on agents | P2 | Text |
| OAI-PERF-FACTORY | How OpenAI's Performance Factory keeps ChatGPT fast | 2026-11-19 | https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/ | Performance regression gating at scale; check if agents are involved | P3 | Text |

### Google

| Proposed ID | Title | Date | URL | Relevance | Pri | Retrieval |
|---|---|---|---|---|---|---|
| GOOG-ANTIGRAVITY-SWARM | How agents are reshaping software engineering (Varun Mohan interview) | 2026-11-30 | https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/ | 100,000+ Googlers daily on production repos; five weeks of internal multi-package migration testing shaped /swarm; product-leaning | P2 | Text |

### Microsoft and GitHub (Microsoft first, but little new internal evidence found)

| Proposed ID | Title | Date | URL | Relevance | Pri | Retrieval |
|---|---|---|---|---|---|---|
| GH-UNIVERSE-2026 | GitHub Universe 2026: evolving every layer of the stack | ~2026-10-28 | https://github.blog/news-insights/company-news/github-universe-2026-evolving-every-layer-of-the-stack | Copilot app, Fusion model routing, Azure migration; product, not internal practice | P2 | Text |
| MS-DEVOPS-PLAYBOOK | DevOps Playbook for the Agentic Era (David Sanchez) | 2026-04-15 | https://devblogs.microsoft.com/all-things-azure/agentic-devops-practices-principles-strategic-direction/ | Four-level maturity model; strengthen DevOps before agents; guidance | P2 | Text |
| MS-FUNCTIONS-INCIDENTS | From Coding Agents to Cloud Automation: AI-assisted customer incidents in Azure Functions | ~May 2026 | https://techcommunity.microsoft.com/blog/appsonazureblog/from-coding-agents-to-cloud-automation-ai-assisted-customer-related-incidents-in/4516112 | Azure Functions team's own use of agents for incident RCA; II.11 | P2 | Text |
| MS-AGENT365-IGNITE | What's new in Microsoft Agent 365 (Ignite 2026) | Nov 2026 | https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753 | Agent governance and identity product updates; IDN/GOV | P3 | Text |

Gap: no new Microsoft internal engineering post on coding agents was found since Nov 14 (searched devblogs, Tech Community, GitHub engineering tag, Ignite coverage). A targeted pass on Ignite 2026 session recordings could fill this if Mati wants it.

### Meta, Uber, Stripe, Spotify, Airbnb and other companies

| Proposed ID | Title | Org, date | URL | Relevance | Pri | Retrieval |
|---|---|---|---|---|---|---|
| UBER-EFFICIENT-FACTORY | Running a Software Factory Efficiently at Uber Scale | Uber (Medisetty), 2026-08-27 | https://www.uber.com/blog/efficient-software-factory/ | Agent use up 7x to 9.4x while spend stabilized; cost per session down 52%; concrete COST levers | P1 | Text |
| UBER-SKILL-EVALS | How Uber Evals 1 Million Agent Skill Invocations a Month | Uber, 2026-11-23 | https://www.uber.com/np/en/blog/optimizing-ubers-agent-skills/ | 5,000+ shared skills, evaluation and cost, agents filing bugs on broken skills; context layer governance | P1 | Text |
| META-JITTESTING | Catching Bugs Before They Land: JiTTesting's human-on-the-loop approach at full scale | Meta, 2026-10-29 | https://engineering.fb.com/2026/10/29/security/catching-bugs-before-they-land-jittestings-human-on-the-loop-approach-at-full-scale/ | Just-in-time generated tests at diff time; extends META-ACH for II.5 | P1 | Text |
| META-FORUM-AINATIVE | How Meta Built Forum With AI-Native Engineering | Meta, 2026-10-15 | https://engineering.fb.com/2026/10/15/ml-applications/how-meta-built-forum-ai-native-engineering/ | A product built AI-native end to end | P2 | Text |
| META-ADS-AGENTS | How Meta Uses AI Agents to Scale ML Innovations Across Ads Ranking Models | Meta, 2026-11-18 | https://engineering.fb.com/2026/11/18/ml-applications/ai-agents-to-scale-ml-innovations-across-ads-ranking-models/ | Agents propagating changes across many models (LSC-like) | P2 | Text |
| STRIPE-PM-FACTORY | Stripe's Payment Method Factory: orchestrating agents for repeated, custom integrations | Stripe, 2026-09-30 | https://stripe.dev/blog/stripes-payment-method-factory-orchestrating-agents-for-repeated-custom-integrations | A second Stripe factory beyond Minions | P1 | Text |
| SHOPIFY-RIVER | Under the River | Shopify, May 2026 | https://shopify.engineering/under-the-river | Shopify's background agent; complements SHOPIFY-PLAYBOOK | P2 | Text |
| LD-SCARIEST-CODE | Building a software factory on our scariest code | LaunchDarkly, Aug 2026 | https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/ | Factory on high-risk legacy code; brownfield and flags | P1 | Text |
| CF-ASTRO-FACTORY | How we built a software factory to drive Astro's GitHub issue count to zero | Cloudflare, Aug 2026 | https://blog.cloudflare.com/astro-issue-triage/ | Issue triage to merged fix | P2 | Text |
| VERCEL-AISDK-FACTORY | Building a software factory for AI SDK | Vercel, Aug 2026 | https://vercel.com/blog/building-a-software-factory-for-ai-sdk | Factory for a widely used library | P2 | Text |
| RAMP-BACKGROUND-AGENT | Why We Built Our Own Background Agent | Ramp, 2026 | https://engineering.ramp.com/post/why-we-built-our-background-agent | Build vs buy for background agents | P2 | Text |
| STRONGDM-FACTORY | Software Factories and the Agentic Moment | StrongDM (McCarthy), Feb 2026 | https://factory.strongdm.ai/ | Origin of the "dark factory" hold-out validation pattern | P2 | Text |
| AIRBNB-CHESKY | Interview: Brian Chesky of Airbnb (Economist "Boss Class") | Economist, 2026-11-16 | https://www.economist.com/podcasts/2026/11/16/interview-brian-chesky-of-airbnb | "Almost nobody at Airbnb writes code"; no layoffs; org claim, paywalled | P3 | Gemini or skip |
| OSMANI-FACTORIES | Software Factories, Light and Dark | Addy Osmani (Google), Jul 2026 | https://addyosmani.com/blog/software-factories/ | Framing essay by a Google engineering lead | P3 | Text |
| SHAPIRO-FIVE-LEVELS | The Five Levels: from Spicy Autocomplete to the Dark Factory | Dan Shapiro, Jan 2026 | https://danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/ | Widely cited autonomy levels; compare with our rungs in III | P3 | Text |

Further reading list (not enumerated item by item): https://github.com/varun1505/awesome-software-factories has about 50 more field reports and essays.

---

## C. Cole Medin (YouTube, @ColeMedin)

Cole Medin publishes an open knowledge base with full transcripts of 198 long-form videos up to 2026-07-15 (`github.com/coleam00/cole-medin-knowledge-base`, `raw/` and `sources/`). That means most of the relevant videos need no Gemini step. Videos after mid-July need Gemini. His material is practitioner guidance (grade C), useful mostly for Appendix D (the kit) and for the dark-factory contrast in III.

| Proposed ID | Title | Date | URL | Relevance | Pri | Retrieval |
|---|---|---|---|---|---|---|
| CM-SW-FACTORY | AI Software Factories Are the Next Big Thing (And I'm Building You One) | 2026-09-03 | https://www.youtube.com/watch?v=DcLj_SO8JNk | Open-source factory on Archon; a year of building an app without reading its code | P1 | Gemini |
| CM-FACTORY-BREAKDOWN | How to Build the Most Powerful System for AI Coding (Full Breakdown) | 2026-08-18 | URL not found; confirm on channel | Spec-to-ship factory: issue queue, separate builder and validator, hidden hold-out tests, blue-green deploy | P1 | Gemini |
| CM-DARK-FACTORY | I'm Building an AI Dark Factory That Ships Its Own Code (Public Experiment) | 2026-04-15 | https://www.youtube.com/watch?v=6woc6ii-zoE | Governance files (mission, factory rules), triage then implement then separate validate, merge with no human review | P1 | KB transcript |
| CM-DARK-FACTORY-LIVE | Shipping the AI Dark Factory's First Real Application Live | 2026-04-27 (stream) | https://www.youtube.com/watch?v=qSs8hC2Cz8k | 122 PRs merged without his review (self-reported) and the failure points seen | P2 | Gemini (streams may not be in the KB) |
| CM-AUTONOMY-SWEETSPOT | The Best AI Coding Setup Isn't the Most Autonomous One (Here's Why) | 2026-07-03 | https://www.youtube.com/watch?v=muwRbfuKbR4 | Argues level 3 (human plans and validates) is the reliability sweet spot; supports our per-action trust model | P1 | KB transcript |
| CM-HARNESS-ENG | Harness Engineering: What Separates Top Agentic Engineers Right Now | 2026-05-27 | https://www.youtube.com/watch?v=ulNsa0sD8N0 | Harness patterns | P2 | KB transcript |
| CM-HARNESS-ARCHON | The Next Evolution of AI Coding Is Harnesses: Here's How to Build Them | 2026-04-08 | https://www.youtube.com/watch?v=qMnClynCAmM | Deterministic YAML workflows around agents ("deterministic core, agentic edges" in practice) | P2 | KB transcript |
| CM-PRINCIPLED | FULL Guide to Becoming a Principled Agentic Engineer | 2026-04-29 | https://www.youtube.com/watch?v=luBkbzjo-TA | Ideation to PRD, PIV loop (plan, implement, validate), system evolution; matches D1 PRD template | P2 | KB transcript |
| CM-ADVERSARIAL | Coding Agent Reliability EXPLODES When They Argue | 2026-03-30 | https://www.youtube.com/watch?v=HAkSUBdsd6M | Separate adversarial evaluator agent; II.6 | P2 | KB transcript |
| CM-ANTHROPIC-LARGE-CB | Anthropic Just Dropped a Masterclass on Building Agent Harnesses (for Large Codebases) | 2026-05-20 | https://www.youtube.com/watch?v=efRIrLXoOVA | Commentary on an Anthropic large-codebase guide; find and cite the primary Anthropic source instead | P2 | KB transcript |
| CM-GOOGLE-MASTERCLASS | Google Just Dropped a Masterclass on Agentic Engineering | 2026-06-24 | https://www.youtube.com/watch?v=zbmuiaPuiNM | Commentary on a Google guide; again, cite the primary source | P3 | KB transcript |
| CM-STRIPE-MINIONS | Stripe's Coding Agents Ship 1,300 PRs EVERY Week | 2026-03-11 | https://www.youtube.com/watch?v=NMWgXvm--to | Commentary on STRIPE-MINIONS (already covered); skip unless for the kit | P3 | KB transcript |
| CM-WORKTREES | Parallel Claude Code + Git Worktrees | 2026-04-22 | https://www.youtube.com/watch?v=rFGlJ4oIlhw | Parallel agents with isolated validation; kit | P3 | KB transcript |
| CM-HOOKS | Watch This If Your Coding Agent Is Ignoring Your Rules (You Need Hooks) | 2026-08-27 | URL to confirm | Hooks as deterministic guardrails; kit | P3 | Gemini |

**Gap:** I could not list Cole Medin's uploads from October to December 2026 (YouTube blocks automated listing from here). One third-party article (Oct 16) describes a later video where his dark factory "hit a wall" and he moved to a human-scoped software factory. That would be P1 if it exists. The Gemini prompt below includes a step to list his recent videos.

---

## Gemini prompt for videos (Mati to run)

Use this for each video marked **Gemini**. Paste the URL in place of `<URL>`.

```
Watch this YouTube video in full: <URL>

Produce a research note in Markdown. Be strictly faithful to the video; do not add outside knowledge.

1. Header: exact title, speaker(s) and their organization, upload date, length.
2. Summary: 5 to 8 sentences.
3. Mechanisms: bullet list of every concrete process, tool, gate, workflow or architecture described (how it works, not just its name).
4. Numbers: every figure stated (PR counts, percentages, costs, team sizes, time saved), each with the timestamp where it is said and the exact wording.
5. Verbatim quotes: 5 to 10 short quotes that capture key claims, each with a timestamp. Copy the words exactly as spoken.
6. Failures and limits: anything the speaker says did not work, was risky, or is unmeasured.
7. Topics: tag which apply: requirements/spec, design, implementation, code review, testing, merge, deployment/rollout, monitoring/incident, identity/security, multi-repo, cost, org adoption, autonomy/trust.
8. Mark anything you are unsure you heard correctly with [unclear].
```

For the Cole Medin listing gap, run once:

```
List every video uploaded to the YouTube channel @ColeMedin between 2026-07-15 and today, with exact title, upload date and URL. Mark the ones about software factories, dark factories, harnesses, agent validation or agentic coding workflows.
```

Save each result as a text file (or paste it into the thread), and retrieval will turn it into a note in the standard format.

---

## Proposed next step

Retrieve all P1 items (24) first, then P2 on approval. Text and reading-edition sources can be fetched directly. New notes go into `sources/16-*.md` onward with the same structure as earlier notes, then into SOURCES.md and references.md.

---

## E. Found during retrieval (not in the approved list)

Fetched into `raw/aie-worldsfair-2026/` because they are squarely in scope: AIE-ANTHROPIC-30K-MERGES (How Anthropic Merges 30,000 Code Changes a Day, P1), AIE-REBUILDING-CI (Sonar/ex-Uber, P1), AIE-WHY-FACTORIES-FAIL (Horthy), AIE-ATLASSIAN-SDLC, AIE-NOT-A-FACTORY (WorkOS).

Further candidates from the ai.engineer "software factories" topic page (82 talks), not fetched; for Mati to choose:
- How to Kill the Code Review (Ankit Jain, WF 2026): https://ai.engineer/talks/YgEv7IQzGdM-kill-code-review
- Agents Need Feature Flags (Sachin Gupta, WF 2026): https://ai.engineer/talks/zU4EagB311U-agents-need-feature-flags
- ReviewDebt: a practical framework for scoring every pull request (Sachin Gupta, eBay): https://ai.engineer/talks/TJPInBjhE4Q-reviewdebt-practical-framework-scoring-every-pull
- In the Land of AI Agents, the Verifiers Are King (Tariq Shaukat): https://ai.engineer/talks/VrpEyglYgeU-in-land-ai-agents-verifiers-are-king
- How Software Factories Improve Themselves (Suraj Gupta, Warp): https://ai.engineer/talks/TN3mj92oZ8I-software-factories-improve-themselves
- The Software Factory: From Bug Report to Production Code (Davis Palmie, Factory): https://ai.engineer/talks/exiwa9QbQXI-software-factory-from-bug-report-production-code
- Every Solo Agent Builder Eventually Reinvents a Worse Version of CI/CD: https://ai.engineer/talks/WLXxTaPagA8-every-solo-agent-builder-eventually-reinvents
- Why Your Enterprise Tech Stack Isn't Ready for AI Agents: https://ai.engineer/talks/mav15aW9lLM-why-your-enterprise-tech-stack-isnt-ready
- How to Build Quality Gates into Agentic Coding Workflows (Qodo): https://ai.engineer/talks/-AKPRSYccJc-build-quality-gates-into-agentic-coding-workflows
