---
id: "CM-FACTORY-ENG-ORG"
title: "Run Your AI Software Factory Like a Real Engineering Org (Here's How)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-10-23"
url: "https://www.youtube.com/watch?v=tNKmMhiOw9w"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P1"
duration: "18:38"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1HUxuMTS86id-ZR59Jx-Q-IF78BwpmYMevFQuqZb_biQ"
---
# Run Your AI Software Factory Like a Real Engineering Org (Here's How)

## 1\. Header

- **Title:** Run Your AI Software Factory Like a Real Engineering Org (Here's How)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous)  
- **Upload Date:** 2026-10-23  
- **Length:** 18:38 (`1118s`)  
- **Video URL:** [https\://www\.youtube.com/watch?v=tNKmMhiOw9w](https://www.youtube.com/watch?v=tNKmMhiOw9w)

## 2\. Summary

Cole Medin explains why an autonomous AI software factory needs an enterprise-grade management wrapper—providing context, guardrails, ownership, and observability—once it scales beyond a single repository or team. He first recaps his underlying core engineering loop: a human and agent co-create a release PRD (typically 10–20 tickets), the agent maps dependencies, a scheduled cron job triggers loops to plan, implement, user-journey test, and agent-review each PR, and batches of work are merged to a staging branch for human batch validation before production. To scale this without rebuilding his custom harness, Cole integrates **Port** around the factory as an organizational control layer. He details four core components: (1) an **Agent and Skill Registry** that versions skills and assigns owners, models, runtimes, permissions, and identities to agents (solving the problem of agents borrowing human GitHub credentials); (2) a **Context Lake** (connected via Port's MCP server) that pulls business context from Jira, Slack, SharePoint, and GitHub to inform planning and determine when high-blast-radius changes need human approval; (3) **Repository Scorecards** that grade repo readiness (Bronze/Silver/Gold) based on owners, READMEs, PR templates, and passing CI; and (4) **Self-Improving Workflows** that detect CI failures, downgrade readiness, and propose creating a GitHub issue (with human approval) for the next factory lap to fix. He demonstrates this with a team knowledge base RAG app built in two days across 20 PRs.

## 3\. Mechanisms

- **Core Engineering Loop (Underlying Harness):**  
  - **Release Planning:** Human \+ agent co-create a PRD (greenfield POC or brownfield epic, typically 10–20 tickets).  
  - **Ticket Splitting & Dependency Mapping:** Agent splits the PRD into issues and maps dependencies to determine parallel vs. sequential execution.  
  - **Cron-Triggered Loop:** Scheduled job picks the next priority/unblocked issue, runs a plan-implement-validate cycle, tests the app as a user journey, and spins up a separate agent for PR code review.  
  - **Staging Batch Validation:** Green CI \+ review agent approval merges to a staging branch; humans validate the full release in batch on staging and file new issues for feedback before shipping to production.  
- **Agent & Skill Registry (Port):** Central registry storing canonical skill workflows (tracking distinct versions to prevent drift across factories) and agent roles (e.g., planner, backlog splitter), including runtime platform (Claude Code, Codex, Pi, GCP Vertex AI, AWS Bedrock), model, permissions, lifecycle/certification status, ownership, and dedicated agent identities (so commits aren't misattributed to human GitHub accounts).  
- **Context Lake & Port MCP Server:** Aggregates business context from GitHub, CI, Jira, Slack, and SharePoint; during upfront planning, the agent queries the Port MCP server for repo ownership, templates, service tiers, domain, and readiness to determine blast radius and whether human merge approval is required.  
- **Repository Readiness Scorecards:** Grades repositories (e.g., Bronze, Silver, Gold) against organizational standards (defined owner, README, PR template, CI workflow, passing CI on `main`) before enabling autonomous factory runs and on every PR merge.  
- **Self-Improving CI-Fix Workflow:** When CI fails on a merge (demonstrated via a forced backend CI failure), Port downgrades the repo from Gold to Silver and triggers an approval-gated workflow; once a human approves, Port automatically creates a GitHub issue, the next factory lap fixes CI and merges, and the repo returns to Gold.

## 4\. Numbers

- **Hundreds of hours:** `[00:00:00]` — `"i've spent hundreds of hours refining it over the course of this year"`  
- **4 core components:** `[00:02:10]` — `"i'm just using port to add the wrapper around it for four core things that we're going to cover today"` (and `[00:05:50]`: `"there are four core components of port that I want to cover with you"`)  
- **10 to 20 tickets:** `[00:03:40]` — `"generally something that can be split into 10 to 20 tickets"`  
- **A couple of iterations:** `[00:05:30]` — `"and then we can iterate typically just a couple of times"`  
- **2 days (hands-off app build):** `[00:12:20]` — `"i built this over just 2 days using port in my software factory completely handsoff after I built that initial PRD"`  
- **20 pull requests:** `[00:12:50]` — `"and so all the pull requests that I created there's 20 in total for this release that I created a PRD for"`  
- **15 seats free (Port):** `[00:18:10]` — `"Port is free for up to 15 seats no credit card required"`

## 5\. Verbatim Quotes

- `[00:00:20]` — `"the factory by itself is not enough when you get to an enterprise level or you just have a lot of applications you need a sort of wrapper around the factory to make sure that it has all of the guardrails context and observability that you need"`  
- `[00:06:20]` — `"when something breaks in production and we trace it to a commit from a certain account we don't really know is it the engineer or is it their agents and so that's why port also helps us by assigning identities to all the agents running in our factories"`  
- `[00:07:30]` — `"every single step within my underlying engineering loop is driven by a skill i don't just have a couple of lines for a prompt i have an elaborate skill that's defining my exact process for everything here"`  
- `[00:09:30]` — `"our underlying engineering loop what we have consisting of our agents and skills that we pull from the registry this is really just our process it has nothing to do with business context"`  
- `[00:13:20]` — `"now port can't check everything because we do bring our own engineering loop but it is able to check the highle things like do we have an owner defined for the repository"`  
- `[00:16:30]` — `"especially if your CI is elaborate enough where you're confident green CI means the application is in a healthy state this is a really important addition that port gives us to make our repository self-improving"`  
- `[00:17:00]` — `"when I first started building my software factory it was more of what I call a dark factory where there's no human in the loop at all"`  
- `[00:17:30]` — `"i still want to make the process as autonomous as possible but it has to be within reason there needs to be certain things where we have human in the loop"`

## 6\. Failures and Limits

- **Credential / identity ambiguity without wrapper:** Agents borrowing human GitHub credentials make it impossible to tell whether a broken production commit came from an engineer or an agent (`[00:06:10]–[00:06:30]`).  
- **Skill drift across factories:** Without a central registry, distinct versions of skills proliferate across repositories (`[00:07:10]`).  
- **Lack of business context in codebases:** Code alone cannot tell an agent service tier, domain ownership, or blast radius for merge approvals (`[00:10:00]–[00:10:40]`).  
- **Port cannot verify internal engineering loop quality:** Port can check high-level repo readiness (owner, README, PR template, CI status), but cannot validate the custom underlying engineering loop itself (`[00:13:20]–[00:13:40]`).  
- **Self-improvement relies on CI quality:** Automated CI-fix loops only guarantee app health if the underlying CI suite is elaborate enough that green CI truly means healthy (`[00:16:30]`).  
- **Dark factory rejected:** Removing all human-in-the-loop (no upfront planning, no staging, auto-merging to production, letting the agent modify its own CI/harness unapproved) created unacceptable lack of visibility and control (`[00:17:00]–[00:17:30]`).

## 7\. Topics

- requirements/spec  
- implementation  
- code review  
- testing  
- merge  
- deployment/rollout  
- monitoring/incident  
- identity/security  
- multi-repo  
- org adoption  
- autonomy/trust

## 8\. Unclear Items

- `[00:01:20]`: `obserability` — auto-caption typo for "observability".  
- `[00:03:20]`: `context link` — auto-caption for "context lake".  
- `[00:05:10]`: `staging ing environment` — auto-caption artifact for "staging environment".  
- `[00:08:30]`: `cloud code` / `codecs` — auto-caption for "Claude Code" and "Codex".  
- `[00:14:40]`: `contacts lake` — auto-caption for "context lake".

## 9\. Full Transcript

```
[00:00:00] my AI software factory is hands down my biggest project right now i've spent hundreds of hours refining it over the course of this year and it's even gotten to the point where I've started to help companies incorporate
[00:00:10] this kind of system not replacing all their engineering but using a software factory for certain teams and certain applications but as I've been going through these engagements it's become
[00:00:20] quite apparent to me that the factory by itself is not enough when you get to an enterprise level or you just have a lot of applications you need a sort of wrapper around the factory to make
[00:00:30] sure that it has all of the guardrails context and observability that you need because the AI software factory represents the most autonomous form of AI coding we still have some human
[00:00:40] in the loop so we can communicate what we want we plan that release with the agent and then we send that into the harness to split it into tasks and implement them in a loop now it's not a black box because we're
[00:00:50] engineering the harness that goes through this but you can see how when we really start to scale the factory we do need that harness to help us manage everything now I could always build this wrapper myself but like I'll
[00:01:00] show you in this video it's not that simple there's a lot more to it than what meets the eye and I don't want to be focused on that part of the factory i want to be focused on the underlying engineering loop that's doing
[00:01:10] the actual development and so I've been searching far and wide recently to find a platform that gives me this wrapper but still allows me to run my own custom harness for the
[00:01:20] development and I have found an exact match port is the platform that gives me exactly what I need it gives me the layer of context and obserability and guard rails over my factories
[00:01:30] like it's integrated directly with my pull requests it's watching everything it's giving me a health check across my repository a lot more that I'll show you here but all the while I still get to run
[00:01:40] my software factory and so I'll show you how this all works right now not just to give you a port tutorial but to show you how they're incorporating all these different concepts that really start to matter
[00:01:50] once you have a lot of factories and you care about like ownership of different components and how you can have a central layer of context for all your factories there is a lot of cool stuff to get into
[00:02:00] here and let me tell you it was a hard requirement because of the effort I put into this harness for me to not have to change it when I incorporate a platform like Port and so the
[00:02:10] entire architecture that I showed in one of my last videos that I'll link to right here I'm still using it exactly i'm just using port to add the wrapper around it for four core things that we're
[00:02:20] going to cover today we'll talk about the agent and skill registry the context lake the standards we can apply to every single factory and how we have the control to match each
[00:02:30] factory to those standards as they evolve and so the biggest takeaway for you as we go through everything here is just learning from port what does it take to take a software factory to an enterprise
[00:02:40] level and what are the different components because let me tell you Port knocks it out of the park there is a reason why I'm partnering with them and I'm so interested in incorporating my software factory with Port
[00:02:50] they're really doing it the right way and I've even had some conversations learning from them how I can incorporate my software factory with their platform and now bringing that to use you can take inspiration from everything
[00:03:00] here and so if you haven't seen it yet or just as a refresher I want to start by going over my underlying software factory the core engineering loop and then this will set the stage for port and the components that
[00:03:10] I have on top of it and so let me be very clear if you are just getting started incorporating a software factory or building one I encourage you to keep it simple and stick to the core loop
[00:03:20] but everybody is going to have to scale at some point and that is when it's going to be really important to have things like an agent and skill registry and a context link and so we'll get to that but let's start with the
[00:03:30] underlying loop here so the way that I always start with my software factory is I begin by planning the next release and so for green field this means planning the proof of concept for my
[00:03:40] application for brownfield it means planning the next epic the next set of tasks whatever you want to call it generally something that can be split into 10 to 20 tickets and so we're very much a
[00:03:50] part of the process with the agent here creating something like a PRD document it's really up to you what you create the point is you have some kind of context to go into the core loop of the factory
[00:04:00] because now the agent is going to take that planning and figure out exactly how to split it into tasks and even do dependency mapping so it can figure out what loops it can run in parallel versus other
[00:04:10] work that has to wait for different tickets to be finished and so then with every single issue or ticket that it creates from the split it's going to send each one through the core engineering loop then every
[00:04:20] time the core loop runs and I usually just have a cron job to trigger it on a schedule basis it's going to start by picking the next issue to implement based on priority order and the dependency mapping
[00:04:30] and then it's going to take that and go through the full plan implement and validate cycle so it's going to plan around the bug or new feature whatever the issue is describing it's going to implement based on the
[00:04:40] plan and then go through very comprehensive testing so it's going to validate the application exactly as a user would right like what is the user journey we can go through to test this new feature
[00:04:50] and then it's going to spin up a separate agent to perform a code review on the pull request and only once all the checks are green with our CI and the code review from the other agent
[00:05:00] then we can merge and typically we're not just going to merge straight to production I don't really believe in that for software factories it's more get it on a branch that's going to be deployed to staging and so
[00:05:10] we take the entire release we run a bunch of loops to go through all the tickets and we get everything set up in a staging ing environment so now we at the end can go through and validate things in batch
[00:05:20] we don't have to sit there and code review and test every individual issue we can test everything at once and then if there's anything that's off with any of the features or whatever we wanted to build we just send
[00:05:30] that in as new issues to the factory so it can automatically pick up any of our feedback implement that and then we can iterate typically just a couple of times and then once everything's looking good in the staging
[00:05:40] environment we ship to production so there you go that is a couple of minutes just a very high level of my underlying engineering loop i cover a lot more in that video I linked to earlier but
[00:05:50] now that you understand this we can talk about the problems that we encounter when we really start to scale the factory and run multiple and so right now there are four core components of port that I want
[00:06:00] to cover with you just to show you what it truly takes to scale a software factory and they help you with a lot more than just this as well there are so many considerations that go into scaling a software
[00:06:10] factory like another one is thinking about ownership because when we have our factory running with all these different agents a lot of times they're borrowing our credentials for things like our GitHub account and
[00:06:20] so when something breaks in production and we trace it to a commit from a certain account we don't really know is it the engineer or is it their agents and so that's why port also helps us by assigning identities
[00:06:30] to all the agents running in our factories and speaking of our agents that brings us to the first one here with our registry every agent and every skill has an owner and we're
[00:06:40] going to sort of version control everything within port so that we can pull it into our factories as needed so port calls themselves the harness around your software factory for
[00:06:50] orchestration context governance and measurement and this in my mind is the first big component for this so let me show you in port what this looks like there's a lot of inspiration we can take here
[00:07:00] for how we manage our skills and agents for our factory and so what the skill registry gives me is a central place to store every single skill that I'm using in any of
[00:07:10] my factories and it'll help me identify the number of distinct versions that I have it's bad for this number to be high generally because it means that my skills have drifted across my different factories
[00:07:20] as much as I can i want to maintain one version of every skill and then distribute it from the registry and by the way the reason the skill registry is so important is because
[00:07:30] every single step within my underlying engineering loop is driven by a skill i don't just have a couple of lines for a prompt i have an elaborate skill that's defining my exact process
[00:07:40] for everything here the only reason I trust the software factory is because I'm spending a lot of time engineering the harness and the skills and agents are a very big part of that so we have the
[00:07:50] skill registry and going to their demo environment we can also see a better example of what it looks like to assign ownership and the publish status even building out our skill life cycle for how we can
[00:08:00] rerun certification we're making updates to our skills rejecting publishes deprecating them over time right like managing the life cycle of our skills for our factories is also very important and we're going to be
[00:08:10] doing a very similar thing for the agents we're running throughout as well so the skills are simply our workflows but agents are roles within our factory like we have the planner that helps
[00:08:20] us build that release up front the backlog splitter that takes that plan and splits it into tickets and for every single one of these agents we have the platform we're using for it like some parts of our factory we're going to drive
[00:08:30] with cloud code other parts we could drive with codecs or pi we have the model defined for each one the permissions for what it's able to touch or what it can't do the approval status and so
[00:08:40] we have this registry of everything that's driving the entire underlying harness and so I still get to define the agents and skills for exactly how I want to run my factory port just helps me manage
[00:08:50] it all and make it very easy for me to reuse these things pull from the registry for every factory that I'm running so this tab is my actual agent registry but going to their demo environment
[00:09:00] again you can see what it looks like when we have more runtime platforms like running part of our factory in GCP Vertex AI or AWS Bedrock a lot of what enterprises are doing and just like we have the skills
[00:09:10] life cycle we also have the agent life cycle for how we're creating new agents promoting them updating their permissions you want to have an owner within the organization that's managing these
[00:09:20] things for the different factories now the next really important component to cover here is the context lake and this is probably my favorite part of port even though I love it all because here's the thing our
[00:09:30] underlying engineering loop what we have consisting of our agents and skills that we pull from the registry this is really just our process it has nothing to do with business
[00:09:40] context and we need a lot of that if we really want to set our factories up for success and so obviously connecting our factories to our GitHub repos and directly to CI
[00:09:50] but also platforms like Jira and Slack so it has business context and even knowledge of things like who owns the different applications and features that we're building now going back to
[00:10:00] their demo environment really quickly they have a really good example of what it looks like when we have a rich context lake because as our factory is working with the higher level planning we do with it and even as it's
[00:10:10] going through the individual tickets there's a lot of information that's critical where it can't just get that by looking at the codebase it needs extra business context from things like Slack or SharePoint
[00:10:20] or Jira for example knowing is a human required before we would maybe approve the merge cuz some things you might want to be more autonomous other things you need more of a review because the blast radius might
[00:10:30] be high and again determining this kind of thing you can't always do it from just the codebase especially things like the service tier and the domain like this is a marketing related feature here's the owner that we'd want to send approval
[00:10:40] to having the factory not just work entirely in isolation but figuring out the places where we need a human especially for certain things that is what port helps us manage with the context
[00:10:50] lake now of course port also has very rich information on the codebase itself with your pull requests and the status of the factory and CI and all of that but what I want to show you right now is more
[00:11:00] of the business context that we need to especially pull in when we're first doing the planning so when we're actually having the conversation with our agent establishing the plan before we send it into the
[00:11:10] factory we're still going to be using port because of the context link and so the exact prompt that I have here is not really important to go into detail i'm essentially just planning what I want to create up
[00:11:20] front with my agent and I'm using the port MCP server to pull key information from the context lake and here we're pulling things like the ownerships of the repositories
[00:11:30] templates we can use as a starting point the readiness of the repo there is so much context that we're pulling here and of course you can tune how you're using the port MCP server to figure out what you're pulling
[00:11:40] what you're searching and import you can decide the platforms that you're connecting like GitHub and Jira and Slack the important thing here is after it makes all these calls it's just in a better place to help us plan
[00:11:50] for the factory run itself and exactly what we're going to build and so right here like I figured out the owners the factory team the repos at bronze that's the readiness of the repo to become
[00:12:00] a factory like we'll talk about in a little bit and so all this now goes into us having a conversation with our agent using ports context to assist to create that PRD that is what we plan
[00:12:10] and then this is what we send into the factory and by the way none of this is theoretical i've already built a lot of apps with my software factory and port like this is the demo that I have for today just one of
[00:12:20] many applications I've built and so this is a team knowledge base a central place for people to get answers across repositories it's not the most elaborate application but I built this over just
[00:12:30] 2 days using port in my software factory completely handsoff after I built that initial PRD and so it's a rag application under the hood where I can ask questions
[00:12:40] to the central knowledge base it'll search through everything and you'll even have source citation and it looks pretty good overall it's not the fanciest thing like I said but this is pretty impressive
[00:12:50] for just letting it rip for a couple of days and if we look in port we have full management of everything and so all the pull requests that I created there's 20 in total for this release that
[00:13:00] I created a PRD for we can see all of them import with their status so we can click into this and get a lot more detail and we also have the scorecard this is the readiness of
[00:13:10] our repo the things that we need to have in place so it's truly ready to become an autonomous factory and this is the standard that we can apply to every software factory so essentially
[00:13:20] what we have here is a readiness check is our repository ready to become a software factory and are we ready for that level of autonomy now port can't check everything because
[00:13:30] we do bring our own engineering loop but it is able to check the highle things like do we have an owner defined for the repository that's very important like a part of our context lake like we were talking about earlier does it
[00:13:40] have a readme a PR template does it have a CI workflow and is CI passing on main if all these things are checked then we are gold and we are ready to implement the factory into
[00:13:50] this repository and so for all the other repos that I have that are not gold this is usually how we'll start where we have a sort of laundry list of things that we have to address in our repository
[00:14:00] before we are ready to just turn on the autonomy now not only does this set of standards give us a checklist to work against as we initially set up our factory
[00:14:10] but also every single time we have a pull request merged port is going to grade that merge against the standards that we have here so for example when CI is failing we know we have
[00:14:20] to do something about it it's reported in port and it's even going to go through a workflow where we can approve addressing this problem creating an issue in the factory just like all the other
[00:14:30] work we do to address the problem in the codebase itself and so I actually have a demo prepared to show you what this looks like all right so I've recorded this ahead of time to very quickly show you both the scorecards
[00:14:40] and controls working together in port these are the last two big components I want to show you and so we have here to start is a workflow we can build workflows in port to help us
[00:14:50] manage our contacts lake our factories everything and so I'm going to go ahead and play this here and just kind of talk through everything that's happening and so this is our workflow to fix our scorecard whenever
[00:15:00] there is an issue and so what I'm doing here is I'm purposely making CI fail in my workflow and we'll see that port is automatically going to detect that and that's going to
[00:15:10] trigger the workflow so it proposes to me i have to approve it but it's going to propose creating an issue to address CI failing in the repository now obviously it's a little bit forced
[00:15:20] because you can see that I'm making a commit to purposely break it but the point is your CI starts failing all of the time in a real codebase because you always have tests that are
[00:15:30] flaky or things that break when you're making changes and so we want port to identify that that's what we're showing right here and so now we have a backend failure in our CI and so going back to port
[00:15:40] look at that it went from gold to silver the readiness is down because we have CI failing and so now we can see in execution of this workflow it is now waiting for our approval
[00:15:50] it detected the failure and now it's saying hey I want to create a GitHub issue so that we have the factory automatically pick it up and fix the CI so we have sort of this self-improvement using port
[00:16:00] to guide it okay so we approve it which means now we're going to go and automatically create the issue in GitHub and so I'll pop over there so you'll see that we have the new issue which means the
[00:16:10] next lap is going to pick this up and then fix the CI automatically and then I'll kind of skip ahead here to show what that looks like so we get to the point where the lap has addressed it it's merged our CI is green
[00:16:20] and then going back to port we go back from silver to gold because our CI is passing and so it's autonomous with human in the loop at least for that fast approval but
[00:16:30] besides us quickly approving things everything is self-improving so it's able to detect when CI is failing so especially if your CI is elaborate enough where you're confident
[00:16:40] green CI means the application is in a healthy state this is a really important addition that port gives us to make our repository self-improving so there you go with that
[00:16:50] we've covered all four of the core parts of port that I wanted to hit on today helping us evolve our software factories and the most important thing with everything here is the human in the loop i
[00:17:00] really respect and resonate with how port has built the human in the loop throughout the entire harness because when I first started building my software factory it was more of what I call a dark
[00:17:10] factory where there's no human in the loop at all not doing the planning up front with the agent no staging environment is going straight to production it's not going to ask for our approval when it adjusts
[00:17:20] things within CI right like it could adjust its own harness it could literally do anything and we have no visibility and I purposely moved away from that i still want to make the process
[00:17:30] as autonomous as possible but it has to be within reason there needs to be certain things where we have human in the loop and so port's philosophy with their larger harness is we build
[00:17:40] in the owners we have the context like we do the planning we have the approval when we are working with the standards because we need human in the loop and then we just remove that when
[00:17:50] we see fit but for the most part we aren't just going to be completely lights out like I used to do with the dark factory so just another golden nugget to end things off for you here and so I hope that this
[00:18:00] video was useful for you overall giving you inspiration and ideas for truly scaling your software factories and Port just as a great platform that's an option for you to do so
[00:18:10] and like I said I did work with Port on this video and Port is free for up to 15 seats no credit card required so you can go ahead and try it right now on your repositories you can try for free with the link
[00:18:20] that I'll have in the description and thanks to Port for working with me on this and so with that if you found these ideas useful for you you're interested to follow my content on agentic engineering
[00:18:30] and building out my software factory I would really appreciate a like and a subscribe and with that I will see you in the next video
```

