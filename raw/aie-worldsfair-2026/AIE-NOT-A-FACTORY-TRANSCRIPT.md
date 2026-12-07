---
id: "AIE-NOT-A-FACTORY-TRANSCRIPT"
title: "No, That's Not a Software Factory — Ryan Cooke, WorkOS"
speaker_org: "Ryan Cooke, Engineer, WorkOS"
date: "2026-09-27"
url: "https://www.youtube.com/watch?v=HvboD89DyQ8"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "18:59"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
transcript_of: "AIE-NOT-A-FACTORY"
gemini_doc: "https://docs.google.com/document/d/19jHoFsdKZaCa9iQl3HL13lfHbOPKWJpGX4WSO8bs4TI"
---
# No, That's Not a Software Factory — Ryan Cooke, WorkOS

## 1\. Header

- **Title:** No, That's Not a Software Factory — Ryan Cooke, WorkOS  
- **Speaker:** Ryan Cooke, Engineer, WorkOS  
- **Upload Date:** 2026-09-27  
- **Length:** 18:59 (1,139 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=HvboD89DyQ8](https://www.youtube.com/watch?v=HvboD89DyQ8)

## 2\. Summary

Ryan Cooke argues that the industry's standard software factory—putting a coding agent in a sandbox, prompting it, and merging PRs—produces results indistinguishable from engineers running Claude Code locally, while vanity output metrics like PR count or percentage of AI-written code mask whether real customer value is being delivered. At WorkOS, which operates a product-engineering culture without dedicated PMs, the team embedded their actual engineering rituals into the factory via two systems: **TARS** (a user-facing agent embedded in Slack, Linear, and GitHub) and **Horizon** (the infrastructure orchestration layer). By subscribing to webhooks across Linear and GitHub, TARS drafts "Hilltop" product docs in Notion, breaks approved specs into dependency-ordered Linear tickets, picks up the next unblocked ticket automatically, and re-evaluates plans for missing tickets as work progresses. Underlying Horizon is an internal **MCP gateway** ("context engine") connected to Snowflake semantic tables and internal tools, which provides orientation prompts and is also queried directly by employees from Slack. WorkOS uses TARS for bug and support triage in shared customer Slack channels, is migrating from sandboxes-as-a-service to self-hosted sandboxes, and is building a company-wide memory layer to enable continuous self-improvement. Cooke emphasizes measuring customer impact, defect rates, time to recovery, and voluntary engineer adoption rather than raw PR volume.

## 3\. Mechanisms

- **TARS (User-Facing Agent):** Embedded in Slack, Linear, and GitHub; subscribes to webhooks to track project state, pick up unblocked dependency-chained Linear tickets, and re-evaluate project plans for gaps after ticket completion.  
- **Horizon (Orchestration Layer):** Infrastructure orchestration layer sitting in front of WorkOS's internal MCP gateway.  
- **PM Agent & Hilltop Doc Workflow:** Triggered via a few-sentence Slack command; TARS creates the Linear project, Notion "Hilltop" PRD (incorporating customer needs, competitive analysis, early design screens, milestones), decision logs, and open questions—solving the blank-page problem. Once humans review and mark the Hilltop review ticket complete, webhooks trigger implementation and ticket breakdown automatically.  
- **Agent-Agnostic Context Consumption:** Because specs and tickets live in Linear/Notion/MCP, engineers can point Devin, local Claude Code (Opus), or TARS at the exact same context, while security teams weigh in via project Slack channels.  
- **MCP Gateway (Context Engine):** Connects to all internal systems including Snowflake (with semantic tables for product utilization and customer conversations); embeds tool descriptions and table-querying guidance directly in system prompts. Also exposed in Slack for ad-hoc data/customer analysis.  
- **Bug & Customer Support Triage:** TARS listens via webhooks to Slack bug reports and shared customer Slack channels, inspects the codebase to diagnose customer issues, and opens bug-fix PRs.  
- **Self-Hosted Sandboxes & Evergreen Memory Layer:** Moving off third-party sandboxes (originally Cloudflare \+ OpenCode model router) to WorkOS-owned sandboxes for deep session control, paired with an org-wide memory layer tracking who is working on what, team ownership, and WorkOS semantics.  
- **Continuous Self-Improvement & Skill Pruning:** Agents inspect session logs to identify engineer workflow gaps, propose new skills when mistakes happen, and retire obsolete skills (e.g., skills from 6 months ago).  
- **Outcome & Stability Metrics:** Tracks customer shipping/impact, defect rate, time to recovery (MTTR), and voluntary migration of engineers from local harnesses to cloud sandboxes.

## 4\. Numbers

- **\[00:00:30\]–\[00:00:40\]** "December last year" — *"RAMP uh blogged about their inspects um several months ago I think maybe December last year"*  
- **\[00:08:50\]** "last month two months ago" — *"here's a project I kicked off last month two months ago"*  
- **\[00:17:40\]** "6 months ago" — *"a skill that we wrote 6 months ago is now obsolete"*

## 5\. Verbatim Quotes

- **\[00:01:40\]–\[00:02:00\]** *"percentage of PRs or number of PRs uh may lie in overall increase in PRs uh it's very hard to distinguish uh whether the output is actually driving outcomes"*  
- **\[00:02:50\]** *"we think that the dream of the software factory is that it gives each of our engineers a small engineering team for themselves"*  
- **\[00:03:30\]–\[00:03:40\]** *"this wasn't driving more outcomes this was not an incremental increase or an exponential increase over engineers just driving clawed code on their laptops it was actually pretty indistinguishable for us"*  
- **\[00:05:10\]–\[00:05:20\]** *"we're starting to get to that level of autonomy where our factory is performing product engineering work not just code work"*  
- **\[00:10:30\]–\[00:10:40\]** *"there are times where it grossly overestimates what we're trying to accomplish with this project and we have to cut out a lot of the scope that it comes up with"*  
- **\[00:13:30\]–\[00:13:50\]** *"if you're just getting started with thinking about a software factory is well worth your time to invest in an internal MCP gateway server that both connects all your tools has descriptions that can tell the agent how to use those tools"*  
- **\[00:18:30\]** *"to hear how you're handling authorization this is something I didn't talk about because we haven't figured it out yet for ourselves"*

## 6\. Failures and Limits

- **Basic Sandbox Plateau:** WorkOS's initial Cloudflare \+ OpenCode sandbox setup did not outperform engineers running Claude Code on their laptops (`[00:03:21]–[00:03:40]`).  
- **Scope Overestimation:** The PM agent sometimes grossly overestimates project scope in Hilltop drafts, requiring humans to cut scope (`[00:10:30]–[00:10:40]`).  
- **Sandboxes-as-a-Service Limitations:** Third-party sandboxes lacked the deep session-level control and workload portability WorkOS needed for self-improvement, prompting an in-house rebuild (`[00:15:00]–[00:15:20]`).  
- **Skill Decay:** Agent skills written 6 months prior became obsolete as the codebase evolved (`[00:17:30]–[00:17:51]`).  
- **Unsolved Authorization:** Cooke explicitly notes at the end that WorkOS has not yet figured out how to handle authorization properly (`[00:18:30]`).

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- deployment/rollout  
- monitoring/incident  
- identity/security  
- org adoption  
- autonomy/trust

## 8\. Unclear / Auto-Caption Notes

- `[00:00:30]` "their inspects" — \[unclear\] refers to Ramp's **Inspect** agent/factory system.  
- `[00:01:00]` "clawed code" — \[unclear\] auto-caption for **Claude Code**.  
- `[00:01:10]` "open code" — \[unclear\] auto-caption for **OpenCode**.  
- `[00:11:10]` "Devon" — \[unclear\] auto-caption for **Devin**.  
- `[00:17:51]` "semonline" — \[unclear\] auto-caption (unclear word/phrase near *"that continuous verification semonline uh is where we kind of see a big advantage"*).

## 9\. Full Transcript

```
[00:00:12] well thank you for joining uh the final day of the conference here i know it's been a long week but uh I'm excited
[00:00:20] to talk about a topic here that is very near and dear to me uh software factories um you've this should probably not
[00:00:30] be a new concept to any of you i'm guessing if you're all here you're very familiar with uh software factories you know RAMP uh blogged about their inspects um several months ago I think maybe
[00:00:40] December last year i forget exactly when it's been a little while and that really kind of like excited the entire industry of thinking like oh we can actually build software very differently now
[00:00:50] that AI is extremely capable of writing code um a lot of other uh companies have followed suit um and there's kind of like a standard setup
[00:01:00] here uh you have a sandbox that you put your code into um you put a uh an AI agent in there uh maybe a clawed code section or an
[00:01:10] open code um and with a prompt it generates a PR and you merge it um you might be building this already yourself uh we have taken
[00:01:20] a slightly different approach at work OS um and the motivation for what we are building is that we see a lot of the
[00:01:30] kind of success metrics um really focusing on output right like you'll see posts on X and blogs um talking about
[00:01:40] the percentage of PRs or the number of pull requests or how much code uh is being generated by AI uh moving into production um and this is
[00:01:50] just really output metrics that um you know this can actually disguise how well these systems are working uh percentage of
[00:02:00] PRs or number of PRs uh may lie in overall increase in PRs uh it's very hard to distinguish uh whether the output is actually driving outcomes
[00:02:11] and so that's kind of where we focus our efforts when we're thinking about a software factory it's like if we're going to go put engineering time into
[00:02:20] building this level of automations uh and there's a bit of work that needs to go into this full-time teams dedicated to this um how do we want to think about
[00:02:30] the success of this and whether this is actually driving value for our organization our engineering organization and so we measure instead of just
[00:02:40] code output we're looking at outcome metrics um and that is really about like are we accelerating our ability to deliver features
[00:02:50] we think that the dream of the software factory is that it gives each of our engineers a small engineering team for themselves and so the consequence of that really needs to
[00:03:00] be that we're building more and we're shipping more and that as we embark on complex features those can get built a lot more a lot more quickly
[00:03:11] so what does this actually look like well we kind of started with the same thing you've seen in other other uh factories
[00:03:21] we started with the sandbox we built on top of Cloudflare we put an open code uh model router in there we're feeding it prompts um
[00:03:30] and we kind of very quickly kind of ran into this situation where this wasn't driving more outcomes this was not an incremental increase or an exponential
[00:03:40] increase over engineers just driving clawed code on their laptops it was actually pretty indistinguishable for us and so we really kind of started to think about well
[00:03:50] how can we embed our engineering processes into the factory itself it's not sufficient that the factory is producing code we actually wanted
[00:04:00] to take a lot of the other work that our engineers do to produce product and automate that as well so we kind of split this into two parts
[00:04:10] one is we have the system we call TARS this is a way for users to interact with the coding agent and
[00:04:20] it is embedded into the tools that we use so not just Slack but also linear and GitHub we subscribe to web hooks through tars so
[00:04:30] that tars can actually track the progress of projects in addition to generating the code outputs and then we built a separate system
[00:04:40] called horizon and this is the infrastructure orchestration layer this is a lot more similar to inspects and minions and and some of the other
[00:04:50] systems that other companies have built but it sits in front of an MCP gateway and I'm going to talk a little bit more about why that MCB gateway
[00:05:00] has been really transformational to us so by feeding our
[00:05:10] web hooks activities that are happening in other uh source code systems and project tracking systems we're starting to get to that level of autonomy where
[00:05:20] our factory is performing product engineering work not just code work so what's an example of this in linear we can define tickets
[00:05:30] that have dependencies so one ticket blocks another ticket pretty common for you know breaking down large units of work into smaller ones because
[00:05:40] uh tar is getting web hooks on ticket completion it can automatically pick up the next ticket in a cycle and so we can do through our planning process
[00:05:50] construct like a map of how this plan we think this plan is going to get executed and tar can start to execute on that autonomously the other thing that we have is in
[00:06:00] between those steps when a ticket is completed we can ask tar can you re-evaluate the linear project and let me know if it's missing now tickets because as you do work
[00:06:10] you're learning about where are the gaps in your plan and we want to continuously keep our our plan fresh by using the agent itself
[00:06:20] because the agent is determining that there may be missing pieces to what we initially planned for the project and the goal that we have in
[00:06:31] So we run this product engineering culture at work OS this is where engineers are responsible for a lot of the product functions we don't have product managers
[00:06:40] on teams today um and one of the uh rituals as part of this product engineering process is we create a hilltop document it's a PRD and
[00:06:50] it is intended to both define what is the purpose of this project but also incorporate um what are our customers
[00:07:00] talking about like where are we seeing the need for this unit of work uh it looks at uh competitive analysis like are there similar products out in the market today that we can draw inspiration from
[00:07:10] we start to bring design early design screens into this um and we outline like what are the major milestones and so by kind of consolidating and
[00:07:20] canonicalizing this information into a document this is something our product engineers have been doing uh throughout the entire uh company um now we can ask
[00:07:30] give this resource to an agent and an agent can break this into units of work uh and so this has been a really uh powerful way for us to take existing processes
[00:07:40] and encode them into the factory themselves like I mentioned that it's listening for web hooks and I'll show an example of what this looks like but it it can see that
[00:07:50] the hilltop document through linear tickets has been reviewed and approved and by virtue of it being approved can start work on this project automatically
[00:08:00] so we don't need a human to be shephering this agent through every single step of the life cycle so
[00:08:10] we created an agent specifically for this product of the process we call it the PM and it is doing the first draft of the hilltop based on the brief specification
[00:08:20] that we give it it's adding context to that uh in addition to reading the human reviews and then it picks up the implementation and breaking that into
[00:08:30] tickets and there's an opportunity for humans to stay in the loop for each part of this process i mean it's very common for a human to intervene or comment on a ticket
[00:08:40] that's generated by AI give it further guidance or refinement um but it's really about that like cold start problem where we can kind of get over the hump of
[00:08:50] creating all these different resources okay so what does this actually look like so here's a project I kicked off last month two months ago um
[00:09:00] we're adding a new API to a product I lead called Vault and with a command here in um in Slack I can
[00:09:10] kick off this project with a a simple description usually a few sentences of what I'm trying to accomplish tars then goes in and creates all these resources for me i don't need to go
[00:09:20] and create the project in linear i don't need to create a draft of the notion document um all of the decision logs and the open questions um TARS
[00:09:30] is creating a first pass at that and so this then gives me an easy framework for me to step into as the lead product engineer and start giving
[00:09:40] more specification rounding out areas that aren't well defined with knowledge that I know about what we're trying to accomplish with the project and then hand it back to Tar
[00:09:53] so here's an example of uh the project um and it's like I said it sets up these first
[00:10:01] milestones around our product engineering process so we haven't done the hilltop review yet here when that's done we'll uh
[00:10:10] we'll mark this ticket as complete and tar will pick that up and move on to the next stage of project implementation so what we found is like a
[00:10:20] lot of teams are now doing more project brief and hilltop work because our agent can seed all that information it's that
[00:10:30] blank page problem with writing if you can come into a document that already has information and you know these agents aren't perfect there are times where it grossly overestimates
[00:10:40] what we're trying to accomplish with this project and we have to cut out a lot of the scope that it comes up with but that's fine that's a lot simpler for an engineer to add input into into
[00:10:50] rather than them spending time to set up all these primitives themselves and then we can continue to drive this work you know through Slack through linear um
[00:11:00] and ultimately uh results in PRs in GitHub the other thing that this lets us do is we don't necessarily always need to use our coding agent to
[00:11:10] implement uh pieces of work uh Devon is very popular we have a lot of folks that really like using Devon they can point Devon to these tickets and the same documentation
[00:11:20] to give Devon the context it needs to go and implement different parts of the work uh same with a local cloud code if you're just using Opus in a local harness um it can grab
[00:11:30] through MCP all of these uh all of these uh pieces of documentation and use that as context for its work
[00:11:41] and then of course we have people that collaborate in these project channels as well you'll notice our security team will come in and take a look at new projects weigh in
[00:11:50] on the security implications and so forth so
[00:12:00] I alluded to we we kind of early on in the the development of our factory is created our own MCP gateway um we call it our context engine
[00:12:10] um this connects into all of our internal systems but it also builds uh system prompts and context around what how to navigate these tools
[00:12:20] and when to use these tools so it is connected into Snowflake which is our main data lake we have uh semantic tables that we've built
[00:12:30] in Snowflake that describe product utilization or customer conversations and then we can provide uh an agent through our MCP server in the
[00:12:40] tool description a a list of here are the tables this is the content they uh contain if you're trying to answer questions about this type of content
[00:12:50] write a query for these tables and so it gives us a little bit of orientation to an agent to understand how to use how we use our tools how we've organized linear
[00:13:00] in snow snowflake and uh give some guidance on where to find information what has been really uh surprising about this is
[00:13:10] we actually now use this MCP server across a lot of other different internal tools um we open it up for people to query directly from Slack uh to do data
[00:13:20] or customer analysis and so while we initially kind of envisioned that this would just be a way to connect our agent our coding agent to all of our systems uh this has been an
[00:13:30] incredible piece of leverage for a lot of our internal teams and we're building a lot of other tools on top of this MCP gateway so if you're just getting started with thinking
[00:13:40] about a software factory is well worth your time to invest in an internal MCP gateway server that both connects all your tools has descriptions
[00:13:50] that can tell the agent how to use those tools and how you specifically organize the information in them and I think you'll find that that ends up being useful in a lot of other
[00:14:00] use cases like I mentioned we try to automate other parts of
[00:14:10] our software development um we have like bug uh bug requests that come in through Slack uh so TARS through web hooks can listen to those and take a first
[00:14:20] pass at uh triaging and implementing opening PRs to fix bugs uh we have a lot of our customers uh in shared channels in Slack as well
[00:14:30] uh we found tars to be pretty useful to uh triage support requests that we're getting through them because it can look at the code it can often understand
[00:14:40] like where the customer might be running into problems with our product uh from the code perspective um I showed you an example of how we kind of organize major
[00:14:50] features around this uh and then the last place I think is really exciting we're all trying to get to the self-improving software or the selfdriving software so we're using
[00:15:00] uh TARS to actually build out our own uh sandbox infrastructure so we want to move off of some of the sandboxes as a service and own that infrastructure
[00:15:10] layer ourselves um some of the reasons we have for that is we want really deep control over the session information and
[00:15:20] uh be able to move workloads around different parts of our infrastructure uh so what we're building out next is our memory layer and we want this to be
[00:15:30] an evergreen context uh about what every person in the company is working on what team do they sit in what products are they responsible for
[00:15:40] and then at an organization level what is the semantics about work OS and how we do our work and this we want to be able to plug into both our software factory but lift that
[00:15:50] context out of our factory and into our other AI tools as well so I think this is kind of our our
[00:16:00] major takeaway of where we've seen a lot of folks invest effort just around output and where we think we can actually get that human exponential value
[00:16:10] out of our factory can we be actually delivering values to our customers we think a lot about shipping and customer impact and so we want to encode that into
[00:16:20] the our software factory itself um certainly worried about you know introducing instability into our products so are can we measure
[00:16:30] uh defect rate and other um you know time to recovery uh metrics um and then a lot of anecdotal like we want to see our engineers
[00:16:40] using tars as a sign that this is giving them value and accelerating their work we want to see that they're moving off electing to move out of their
[00:16:50] local harness and into a cloud sandbox and then the real goal is
[00:17:00] we can use this information because we own the infrastructure we can see what's happening in the infrastructure we use this information to self-improve the factory we wanted to learn we wanted to
[00:17:10] get better about how it you writes code we want to see where um our engineers can improve their skills there's so much
[00:17:20] moving quickly in AI it's kind of like a constant race to keep up with the latest um you know tips and techniques we can actually point agents
[00:17:30] at sessions and see where are the gaps and how people are using uh our factory where is there a skill that we should be building uh because the agent made a mistake
[00:17:40] uh what skills are no longer relevant maybe the code has changed to a degree where a skill that we wrote 6 months ago is now obsolete so that continuous verification
[00:17:51] semonline uh is where we kind of see a big advantage to actually owning all the infrastructure ourselves
[00:18:02] so say it for the third time it's worth repeating sandboxes are great it's cool to run an
[00:18:10] agent and have it open a PR we really think about our software engineering practices and processes and we want to encode those in automation
[00:18:29] to
[00:18:30] hear how you're handling authorization this is something I didn't talk about because we haven't figured it out yet for ourselves but maybe you all have some insight so please come by the booth talk
[00:18:40] to me we'd love to chat thank you
```

