---
id: "AIE-UBER-FACTORY-BLOCKS"
title: "Building Blocks for Uber’s Software Factory— Uday Kiran Medisetty & Adam Huda, Uber"
speaker_org: "Uday Kiran Medisetty & Adam Huda, Uber"
date: "2026-08-21"
url: "https://www.youtube.com/watch?v=17-YSUHo6Lk"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P1"
duration: "18:26"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1e8I2XryvKaQ2X2tv54flSFRUYtP2Z8yURdUK2G7y3bA"
---
# Building Blocks for Uber’s Software Factory — Uday Kiran Medisetty & Adam Huda, Uber

## 1\. Header

- **Title:** Building Blocks for Uber’s Software Factory— Uday Kiran Medisetty & Adam Huda, Uber  
- **Speaker(s) & Organization:** Uday Kiran Medisetty & Adam Huda, Uber  
- **Upload Date:** 2026-08-21  
- **Length:** 18:26 (`1106` seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=17-YSUHo6Lk](https://www.youtube.com/watch?v=17-YSUHo6Lk)

## 2\. Summary

Uday Kiran Medisetty and Adam Huda present the six foundational infrastructure building blocks powering Uber's managed software factory, which now generates more than 70% of Uber's pull requests via local or cloud agents and has doubled lines of code per engineer year-over-year. First, a unified **Model Gateway** enforces SPIFFE/SPIRE identity, redacts 20+ PII types, and runs five specialized safety models under a strict 100ms guardrail latency budget across 100M+ requests/day. Second, an **MCP Gateway** auto-wraps internal APIs and SaaS tools, projecting them into a CLI pattern ("Omni MCP") and a "code mode" Python script skill to cut fleetwide token usage by over 40%. Third, pre-provisioned Kubernetes "balloon" **Dev Pods** (including multi-repo "mega dev pods") give agents snapshotted repos and pre-built search indexes within seconds. Fourth, a **Managed Skills Marketplace** (2,500 skills, 20,000+ executions/day) enforces lint checks, automated review, and persona-based auto-installation. Fifth, a 40M-entry **Context Graph** (150 node/edge types) unifies 20–30 fragmented systems, feeding **Cortana** (Uber's Slack/CLI/web assistant) and **Minion** (Uber's cloud coding agent). Finally, Adam Huda demonstrates an end-to-end World Cup feature flow where Minion deliberately stops at a draft PR to run inner-loop visual validation (simulator screenshots vs. Figma specs) before hitting CI, alongside scheduled Sunday **maintenance loops** for feature-flag cleanup.

## 3\. Mechanisms

- **Model Gateway (\<100ms guardrail budget):** Single OpenAI/Anthropic-compatible endpoint for all internal/external calls. Middleware pipeline: SPIRE identity/auth → Data Anonymizer (20+ PII types) → AI Guard (5 specialized safety/policy models) → caching/token optimization → per-caller/project/team attribution, spend tiers, and audit/session trace logging.  
- **MCP Gateway & Token Optimization:** Automated crawler projects internal APIs and SaaS tools (Google, Slack, Jira) into MCPs with a single config change and centralized token exchange. Evolved from direct MCP → **Omni MCP** (single discovery/invocation MCP) → **CLI projection** (keeps responses out of context) → **Code Mode skill** (generates on-the-fly Python scripts for top token-consuming MCPs).  
- **Agentified Dev Pods ("Balloon Pods" & Mega Dev Pods):** Pre-provisioned Kubernetes pods with snapshotted monorepos and pre-built search indexes for sub-second-to-seconds startup; "mega dev pods" include all repositories across languages (Go, Java, Android) for cross-repo agents.  
- **Managed Skills Marketplace:** Central registry of core and domain skills gated by lint checks and automated reviews, single-command discovery/install, persona-based auto-install, and trace/comment collection for continuous skill evals.  
- **Context Graph:** Single graph unifying 20–30 internal systems (mobile, backend, data lake, design docs, Jira, incidents) into 150 node/edge types and 40M entries for RCA, planning, data analysis, and security scans.  
- **Cortana (Assistant) → Minion (Cloud Agent) End-to-End Flow:**  
  - Cortana (Slack/CLI/web, customizable per team channel) queries the Context Graph for business/product/design research and Figma mockups.  
  - Hands off to **Minion** running in a Mega Dev Pod across backend and frontend repos.  
  - **Inner-Loop Shift-Left Validation:** Minion stops at a draft PR *before* pushing to CI, running static analysis, launching a simulator to compare screenshots against Figma specs, spinning up staging backend integration, and running a fast medium-model code review—attaching a verification table and screenshots to the PR.  
  - **Outer-Loop & Managed Maintenance Loops:** Self-healing CI fixes outer-loop failures; a deeper reasoning model runs outer-loop code review. Services enroll in scheduled maintenance skills (e.g., feature-flag cleanup) that run on Sundays (when CI capacity is higher) and cap Monday morning diffs; PR comments/land rates feed back as labeled eval data, and monthly incident reviews generate new maintenance skills.

## 4\. Numbers

- `[00:00:30]` **Few thousand engineers; 12 global tech sites:** *"we have few thousand engineers across 12 global tech sites"*  
- `[00:00:40]` **\>70% of PRs:** *"more than 70% of our PRs now either by local or cloud agents"*  
- `[00:00:50]` **2x lines of code per engineer YoY:** *"twice the number of lines of code per engineer year-over-year"*  
- `[00:01:00]` **250+ automated migrations; 9M lines of code:** *"we handled more than 250 automated migrations 9 million lines of code automatically for our engineers"*  
- `[00:01:10]` **6 years:** *"all the investments we made over the last six years on moving to monor repos moving to basil"*  
- `[00:01:50]` **6 building blocks:** *"the six building blocks one by one"*  
- `[00:02:30]` **20+ PII types; 5 specialized models; \<100ms:** *"redacts 20 plus PII types we have a AI guard that has five specialized models ... and all of that runs under 100 milliseconds"*  
- `[00:03:30]` **800+ projects; 100M+ requests/day:** *"we have 800 plus projects internally going through this cumulatively handling more than 100 million model requests per day"*  
- `[00:03:50]` **Thousands of internal APIs:** *"we had thousands of internal APIs"*  
- `[00:05:30]` **1,000+ MCP tools; \>40% fleetwide token savings:** *"we have thousand plus MCP tools and uh just with these optimization efforts we've saved more than 40% fleetwide savings"*  
- `[00:07:40]` **2,500 skills:** *"we have 2,500 skills there right now"*  
- `[00:08:20]` **2,500 skills; \>20,000 executions/day:** *"we have 2,500 skills and cumulatively more than 20,000 skill executions per day across our fleet"*  
- `[00:09:00]` **20 to 30 different systems:** *"across Uber there's 20 to 30 different systems"*  
- `[00:09:20]` **150 node/edge types; 40M entries:** *"this has 150 unique node and edge types we have 40 million entries there right now"*  
- `[00:11:20]` **300 personas (last 1 month); \>20,000 sessions/day:** *"just in the last one month 300 unique personas created and more than 20,000 sessions per day"*

## 5\. Verbatim Quotes

- `[00:00:40]` *"more than 70% of our PRs now either by local or cloud agents and all of this led to twice the number of lines of code per engineer year-over-year"*  
- `[00:01:50]` *"the three things that we wanted to en ensure was no PII ever leaves our parimeter to any of the vendor by default and any guardrail that we add here the latency of that is strictly bounded"*  
- `[00:04:00]` *"once you end up with enough MCPs they'll all add up to and and have a massive token tax"*  
- `[00:07:20]` *"there's a lot of duplication same skill being built by different engineers ... discovery and configuration was a huge hassle and a lot of skills were of superpar quality"*  
- `[00:13:50]` *"Minion kind of progress here and it's going to stop at just creating a draft PR and it's not going to push it to CI yet"*  
- `[00:16:30]` *"we don't want thousands of loops being set up across the company without any bounds"*  
- `[00:17:40]` *"it's not about you know can we build we know we can probably build it now it's more of a question of should we build it"*

## 6\. Failures and Limits

- **Early MCP token tax & auth friction:** Thousands of internal APIs weren't agent-accessible, SaaS tools had disparate auth, and loading many direct MCPs caused a *"massive token tax"* (`[00:03:50]`–`[00:04:10]`).  
- **Unmanaged skill sprawl:** Engineers duplicated skills across repos, struggled with discovery/config, and produced *"superpar quality"* (subpar) skills before the managed marketplace (`[00:07:10]`–`[00:07:30]`).  
- **Context-gathering overhead:** Before the Context Graph, querying 20–30 separate systems burned tokens, added latency, and produced unpredictable outcomes (`[00:08:50]`–`[00:09:10]`).  
- **CI overload & reviewer fatigue:** Pushing unvalidated agent diffs straight to CI overloaded build queues, and unbounded maintenance loops risk flooding engineers with Monday morning diffs (`[00:14:00]`–`[00:14:10]`, `[00:16:30]`–`[00:16:50]`).  
- **New bottlenecks:** Infrastructure/CI capacity limits and the finite number of A/B experiments Uber can feasibly run, shifting the core bottleneck to deciding *whether* a feature should be built (`[00:17:25]`–`[00:17:50]`).

## 7\. Topics

- `requirements/spec`  
- `design`  
- `implementation`  
- `code review`  
- `testing`  
- `monitoring/incident`  
- `identity/security`  
- `multi-repo`  
- `cost`  
- `org adoption`  
- `autonomy/trust`

## 8\. Unclear

- `[00:01:10]` "monor repos moving to basil" — ASR for "monorepos, moving to Bazel".  
- `[00:02:30]` "Spire" — SPIFFE/SPIRE identity framework.  
- `[00:03:00]` "spend years" — ASR for "spend tiers".  
- `[00:07:30]` "superpar quality" — ASR for "subpar quality".  
- `[00:10:10]` "earlier val" — ASR for "earlier eval".  
- `[00:17:50]` "aha and will be presenting that next" — unclear speaker name for the next Uber talk (`[unclear]`).

## 9\. Full Transcript

```
[00:00:12] hey uh let's get started uh good morning everyone i'm Udai i'm here with my colleague Adam we'll talk about our journey towards manage software
[00:00:20] factory and in the beginning in the first part of the talk I'll talk about the key building blocks that we are investing in and later Adam's going to talk about how we take all of these blocks to
[00:00:30] build an end to-end cohesive solution for our engineers to set some context we have few thousand engineers across 12 global tech sites over the last year all of the
[00:00:40] investments we made in agentic AI have led to more than 70% of our PRs now either by local or cloud agents and all of this led
[00:00:50] to twice the number of lines of code per engineer year-over-year and this extends way beyond coding and we see it in every aspect of the engineering life cycle today
[00:01:00] and we are also accelerating toil at a toil reduction at a massive pace we handled more than 250 automated migrations 9 million lines of code automatically
[00:01:10] for our engineers and before even the building blocks um you know one all the investments we made over the last six years on moving to monor repos moving to basil all of
[00:01:20] that also laid a really solid foundation for us to accelerate this so the first I'll cover all of these six building blocks
[00:01:30] and Adam's going to talk about a specific example and show how that feature can be built end to end uh with all of these and all of these are in various stages
[00:01:40] of maturity and rollout within Uber but we want to give everyone a sneak peek of what we are up to so let's go to the building blocks the six building blocks one by one the
[00:01:50] first one is model gateway this is one of our earlier investments the three things that we wanted to en ensure was no PII ever leaves our parimeter
[00:02:00] to any of the vendor by default and any guardrail that we add here the latency of that is strictly bounded and every request that goes through this whether it's
[00:02:10] uh and we need to be able to attribute per user per project and per team so we have a model gateway we made sure all of our internal use cases our coding hardnesses
[00:02:20] our external use cases they all go through one single OpenAI anthropic compatible endpoint it goes through a series of middleares the first one is identity and authentication
[00:02:30] using Spire uh we have a data anonymizer that redacts 20 plus PII types we have a AI guard that has five specialized models that
[00:02:40] handles various parts of safety and policy that we want to ensure and all of that runs under 100 milliseconds we also are investing in all kinds of caching and token
[00:02:50] optimization strategies at this layer and every request that goes through this we are able to attribute to a specific project in our catalog and we can attribute per caller
[00:03:00] per user per team both in real time but also in our data lake this enables us to create all kinds of spend years and guardrails in a holistic
[00:03:10] way across our portfolio we also use this layer for capturing audit log session traces which are then plugged into our benchmarking and all kinds of
[00:03:20] self-improvement loop efforts and for an engineer at Uber you take the vanilla client you set the project ID and we and we take care of everything else
[00:03:30] today we have 800 plus projects internally going through this cumulatively handling more than 100 million model requests per day this includes both the frontier models and also
[00:03:40] open source models whether that is hosted in our infrastructure or some of our vendors the next is how do we provide tools to all of these models
[00:03:50] last year when we started on this journey we had thousands of internal APIs but none of them are agent accessible out of the box and we had so many other SAS
[00:04:00] tools and each one of them have different way to authenticate different way to set up which is a lot of hassle for for everyone and once you end up with enough MCPs they'll all add
[00:04:10] up to and and have a massive token tax similar to model gateway we have an MCP gateway that handles whole bunch of middleares for for engineers
[00:04:20] And we have an automated crawler that looks at our internal APIs and projects all of these into MCPS with one single config change and
[00:04:30] we do the same thing even for our SAS MCPS whether it's Google Slack Jira all of this they go through the MCP gateway we h we host them we do the token exchange so for
[00:04:40] all the engineers they go through one single entry point one common way to install any MCPS this simplified a lot for all of our engineers and employees and
[00:04:50] then the whole bunch of token optimization strategies we initially had direct MCP pattern earlier this year we created Omni MCP which is one single MCP that
[00:05:00] you install which can discover and invoke any MCPS within the gateway and couple of months ago we projected all of these MCPS into CLI pattern so that even the
[00:05:10] response doesn't eat up in your context and of late we also have a code mode skill which is autoinstalled which on the fly creates Python scripts
[00:05:20] to hyper optimize some of the top MCP token consumer consuming use cases and all of this led to like now
[00:05:30] we have thousand plus MCP tools and uh just with these optimization efforts we've saved more than 40% fleetwide savings
[00:05:41] so once we have the models and the tools we need a place to run all of this for many years we had devpod which is our cloud remote
[00:05:50] environments we we we had this because we had like large mono repos with millions of lines of code and this is how engineers work at Uber and now we took what we had with devots
[00:06:00] and we agentified that now we need some environment for agents to run for longer period of time they need to be quick they need to be isolated we can install any
[00:06:10] number of them and they need to be globally available across all of our sites so we have a pre-provisioned Kubernetes balloon pods when an agent requires a
[00:06:20] new environment to run it can take one of that which is already pre-provisioned it has all of the repositories already snapshotted the search index is already built so the agents can start working within
[00:06:30] a matter of seconds the next thing we noticed is the the the roles of engineers are getting blurred we used to offer a dev port per language
[00:06:40] flavor for Go Java Android and so on now we need agents to work across repositories and engineers also to work across repositories so we have
[00:06:50] a mega dev port that has all of the repositories in one one common place and this is what we use for our autonomous coding agents now and even for our non-engineer employees
[00:07:00] we are providing a simple way for them to get started with any of the agent harnesses in matter of seconds then
[00:07:10] now we get to knowledge part of it and we jumped on this bandwagon earlier this year uh we started noticing engineers building tons of skills across many repositories um one
[00:07:20] three problems we noticed was there's a lot of duplication same skill being built by different engineers in different discovery and configuration was a huge hassle
[00:07:30] and a lot of skills were of superpar quality so what we built an entire life cycle around skills so we have core core skills and domain specific skills all of that go into
[00:07:40] a managed skills marketplace we have 2,500 skills there right now um and it goes through a whole bunch of lint checks automated reviews which ensures a
[00:07:50] baseline skill quality for any skills that we have and we also simplified the installation and discovery so there is one single command to discover
[00:08:00] and install any plug-in in our ecosystem and based on the engineer personas we even autoinstall some of the default skills so the agents automatically can pick up the right skill you
[00:08:10] don't even have to even install them and of late we started working on collecting traces and comments and capturing continuous evals so that we
[00:08:20] can go give feedback back to the skill authors for skill improvements and this is an area of big investment for us right now and we have 2,500 skills and cumulatively
[00:08:30] more than 20,000 skill executions per day across our fleet the next piece of knowledge is context graphs
[00:08:40] uh we we started noticing in our execution traces agents spending lot of time even trying to find basic context especially in our large monor repos you need to identify where the
[00:08:50] service is located what are the dependencies um who owns it what kind of patterns I need to follow and all of this context is gathered across scattered systems
[00:09:00] across Uber there's 20 to 30 different systems each needs its own skill skills its own MCP to gather the context and this burns tokens this adds
[00:09:10] a lot of latency and it creates more unpredictable outcomes so we have one context graph we took all of the information of how Uber runs
[00:09:20] into one context graph this has 150 unique node and edge types we have 40 million entries there right now it captures all the way from how our mobile apps are built to our
[00:09:30] back end to our data lake all the design docs Jira incident bugs everything is connected and this enables agents to quickly find the right context within
[00:09:40] our ecosystem we are now plugging all of our skills and use cases into the graph whether it's our on call RCAs whe it's a planning or data analysis or security scans
[00:09:50] and we see across all of this they we are improving uh the skills by a lot and I'm just showing a very simple example of asking a simple question of how many mobility
[00:10:00] trips in India are are cash this needs to understand the concepts of each of these which tables what kind of cities you need to create for this SQL with and without graph we see massive
[00:10:10] improvement in tokens turns and latency and we see that across any earlier val that we did within our infrastructure and the
[00:10:20] last thing is how do we package all of this for everyone in the company to use so we have uh our AI assistant called Cortana all of the things that I mentioned so far whether it's skills MCPS
[00:10:30] and context graph they're all plugged into that in every surface possible whether it's on Slack CLI web so anyone in the company they can ask a simple question
[00:10:40] it can look up the context graph invoke any skill check any code check any code in any codebase and give an answer across any of these surfaces and now
[00:10:50] we started allowing employees to even personalize that you can hook up your custom skills custom prompt and hook it up into your team Slack channel so that it
[00:11:00] it knows all of the things about that team and works like a the that teammate and this this is a simple example of how you can invoke
[00:11:10] the same question before in Slack um and all of the employ more like one or more people can even collaborate on the same Slack channel and we have
[00:11:20] the just in the last one month 300 unique personas created and more than 20,000 sessions per day i'll now pass on to Adam who'll talk about how we take all of this and build uh
[00:11:30] take and ship a feature end to end all right thank you Ud all right and as Ud said we've got those building blocks we're going to use those to power our software
[00:11:40] factory so we're going to take a feature here and show it going end to end through this all right first up right we need to have an idea right a good idea probably for this moment
[00:11:50] would be something around the World Cup right would it be awesome if you were a writer and you were leaving a busy stadium if there was a better pickup location to get you away from the crowd so that's the idea
[00:12:00] right we have our idea we're jamming on it in Slack here let's tag in Cortana right that's our AI assistant to help us with that idea cortana with that context
[00:12:10] graph can help us determine whether this is a good business opportunity to go after so we can go here from Slack and now open Cortana into a web interface
[00:12:20] and you'll see an example here of what that business research could look like right what other largecale venue events have happened before what are some stadiums that would
[00:12:30] make sense here from there we start to think about the product requirements right this should be probably just a North America rollout since that's where the stadiums are we can even then bring in Cortana to help us
[00:12:40] think about uh the Figma designs we can create some initial mock-ups right do two variants here we want to run an experiment A and B so the the button strings here are different between the
[00:12:50] two so we'll test those two variants and see which one performs better now we'll start to think a little bit about the design and Cortana 2 can help us think about what code changes we need to happen
[00:13:00] right what can we leverage that's in the app already what screens and what can we leverage on the back end right so this process before could take a long time it could take weeks to get everyone
[00:13:10] aligned now we can compress this into a very short amount of time now right and get to a prototype here very quickly all right so now we got to go build this so we we hand off
[00:13:20] from that Cortana agent to what we have at Uber we have a Minion agent it's a Uber's cloud coding agent solution all right so you can use Minion in an interactive
[00:13:30] mode or you can run it in an autonomous mode as well so I'm going to show you what this looks like um UD mentioned the dev pod building block so this is powered by that dev pod so it's got a full build environment
[00:13:40] and it can work across repos so we're doing backend changes and the front end changes here too as well we're going to see Minion kind of progress here and it's going to stop at just creating a draft
[00:13:50] PR and it's not going to push it to CI yet the reason being is that we were seeing um uh that this was great for doing like toil sort of workloads
[00:14:00] but to build more advanced like endtoend features we really need to be able to validate uh the feature first and we want to prevent a lot of extra load coming on to CI so if we can validate
[00:14:10] sooner before we push to CI um that would be a big benefit so that's what we're going to see here next on validation right in the SDLC we have an inner loop we have the outer
[00:14:20] loop of course we can have these be aensified where we're shifting more checks now to happen in this inner loop right so some of the checks that initially happen that we've had there
[00:14:30] previously is like this the static analysis sort of checks when those are detected now we fix those but we can shift things to happen in inter loop things like visual validation so we can launch
[00:14:40] an simulator with a skill grab a screenshot from the simulator compare it to the Figma specs we can also bring up the service and our backend staging environment and compare the front end and
[00:14:50] the backend integration together so now that we've moved a um now that we've done uh that part uh we move to the outer
[00:15:00] loop where CI uh typically happens errors can still happen on CI right uh so self-healing CI is something that we've implemented here where we can fix a lot of the issues that you hit on
[00:15:10] CI code review is another thing that happens in the outer loop but this is another thing that we've shifted we've moved parts of code review to happen in the inner loop right the outer loop code review can
[00:15:20] have a powerful model use reasoning a skill to do a deeper review and in the interloop we can have a smaller model that runs uh faster with a with a with a medium model
[00:15:30] now another key thing here right is this if this is an autonomous diff coming from minion we want to give a human reviewer some confidence that this diff has gone through a lot of self-improvement already
[00:15:40] right that not just touching that initial generation that happened but all these other steps have happened and so on the PR you will have a table attached that says all these different checks that it went through
[00:15:50] including the screenshots all right so we've got a lot more code coming through the software factory now right let's talk about maintenance right maintenance is even more important
[00:16:00] um what we have set up now is we can actually enroll our feature or skill into u our feature or ser uh service into maintenance uh skills
[00:16:10] so these are uh some examples of those skills that we have uh feature flag cleanup right we had two variants of that world cup uh modal now that
[00:16:20] the the B variant is no longer needed we can have that scheduled on a loop so the key thing here is that this is actually a managed loop that you go to right we don't want thousands
[00:16:30] of loops being set up across the company without any bounds you have a managed surface that you go to to set up the loop so it runs on Sunday when we know we have better uh CI capacity
[00:16:40] available u we also don't want to overwhelm engineers that Monday morning with a bunch of extra diffs we want to control how many diffs they're seeing on Monday as well another cool key
[00:16:50] thing here is that when that ski uh skill runs and makes those diffs those diffs will get comments and either get landed or not landed that's all good label data that we can use to improve the skill itself
[00:17:00] and then at a kind of monthly cadence we're looking to see what skills can we now learn um from in our incident reviews and turn those into new maintenance skills that we can
[00:17:10] apply to all of our services all right so you've seen uh these parts of the SDLC that we've identified there's other parts too like monitoring
[00:17:21] have you seen the uh building blocks that you can use to power those and the architecture underneath them one of the other things that we're really thinking about now is
[00:17:30] bottlenecks right we're now we're putting more strain on our infrastructure so we're trying to anticipate where our CI capacity needs to be and make the right foundational investments there there's only so many
[00:17:40] experiments that we can feasibly run as well so that's another bottleneck and then lastly too right decision- making right it's not about you know can we build we know we can probably build it now it's more of a
[00:17:50] question of should we build it all right so that's what we have for you today and the next talk is going to be actually from Uber as well and if you want to learn more about our agentic code
[00:18:00] review aha and will be presenting that next uh in this room thank Thank you
```

