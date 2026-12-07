---
id: "CM-HUNDREDS-PRS"
title: "My AI Software Factory Ships Hundreds of PRs a Week (Here's How I Manage It)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-11-02"
url: "https://www.youtube.com/watch?v=YHKuUjicB3M"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P1"
duration: "16:32"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/14azpcEbnXctZRxVldBWZpSFDWPgLjFppsuOh4SzawPM"
---
# My AI Software Factory Ships Hundreds of PRs a Week (Here's How I Manage It)

## 1\. Header

- **Title:** My AI Software Factory Ships Hundreds of PRs a Week (Here's How I Manage It)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous / Archon)  
- **Upload Date:** 2026-11-02  
- **Length:** 16:32 (`992s`)  
- **Video URL:** [https\://www\.youtube.com/watch?v=YHKuUjicB3M](https://www.youtube.com/watch?v=YHKuUjicB3M)

## 2\. Summary

Cole Medin gives a tour of the open-source Mission Control dashboard he built—using his AI software factory itself—to manage and evolve his autonomous software factory, which ships hundreds of pull requests per week. Early in the year, he attempted a fully autonomous "dark factory" with zero human involvement from PRD to production merge, but found it unreliable beyond proof-of-concepts and had to dial back autonomy to introduce targeted human-in-the-loop (HITL) decision points. Although he initially feared a control plane would reduce autonomy and add management overhead, the dashboard proved essential for visualizing the factory's shape, tracking parallel "laps" (issue runs), and surfacing owner decisions in one place rather than scattered across GitHub issue comments, emails, and Slack alerts. Under the hood, every coding agent execution runs through **Archon**, his open-source harness builder (co-authored with Rasmus \[unclear\]), using its default SDLC workflow pack and git worktrees for parallel execution. All Archon runs, agent turns, tool calls, and GitHub webhook events (via **Neon Functions**) are persisted in a **Neon Postgres** database, providing full audit trails for retroactive improvement. The dashboard uses **Neon Realtime** to stream live SQL query updates as PRs, issues, and comments occur, and leverages **Neon database branching** for a "rewind" feature to roll back or A/B test earlier factory versions. He also demonstrates **Viktor** (sponsored segment), a shared AI employee in Slack/Teams that drafts meeting agendas and turns call decisions into Jira tasks.

## 3\. Mechanisms

- **PRD-to-Issue Splitting & Dependency Mapping:** Takes a high-level PRD or release, splits it into individual issue tickets, maps dependencies to determine what can run in parallel, and executes each issue through an autonomous loop.  
- **Dynamic Complexity Routing:** The factory dynamically selects different workflow steps based on task complexity so simple tasks do not waste cycles and complex tasks get deeper build/validation steps.  
- **Human-in-the-Loop (HITL) Owner Decisions:** Replaces the earlier "dark factory" (no HITL, auto-merge to production) with targeted escalation points where the agent surfaces blockers or high-level decisions to an **Owner** tab in the dashboard instead of relying on `@mentions` in GitHub issues/PRs.  
- **Mission Control Dashboard (Self-Evolving Flywheel):** Built by the software factory itself; includes:  
  - **At-a-Glance Factory Visualization:** Maps the entire workflow, decision points, and individual agent skills.  
  - **Key Decisions & Experiments Log:** Tracks past factory changes (to avoid repeating failed experiments) and improvements currently being tested.  
  - **Version Diffing & Scorecard:** Compares commits/diffs between factory versions (workflows, steps, prompts, skills) and tracks laps run, merges, duration, and failure causes (e.g., Claude Code rate limits vs. workflow bugs).  
  - **Regression Testing View:** Displays feature/regression test scenarios devised by the factory, which subset runs per PR, and pass/fail status.  
  - **Rewind via Neon Branching:** Uses Neon Postgres branching to roll back to or test against previous versions of the software factory.  
- **Archon Orchestration & SDLC Pack:** Every coding agent is executed through an Archon workflow (using git worktrees for parallel laps), leveraging the default SDLC pack for planning, implementation, validation, and PR review.  
- **GitHub Webhook \-\> Neon Functions \-\> Neon Postgres:** A GitHub webhook triggers a Neon Function on every new issue or PR, serving as a single entry point that stores all repo activity alongside Archon's full agent turn/tool-call logs in Neon Postgres.  
- **Neon Realtime Live Queries:** Streams live SQL query results to the dashboard UI so ongoing laps, new PRs, issues, and comments appear in real time.  
- **Viktor (Sponsored Shared AI Employee):** Lives in Slack/Teams, connected to 9,800+ tools, drafts meeting agendas from Jira/Archon/threads, and proposes/creates Jira tasks from meeting decisions upon human approval.

## 4\. Numbers

- **Hundreds of PRs a week** (title/description; in video, `hundreds and hundreds of laps` at `[00:08:10]`): `"out of the hundreds and hundreds of laps that I've been running over the past couple of weeks"` (`[00:08:10]`)  
- **2 factories hooked up:** `[00:01:30]` — `"like there's two I have hooked up into this dashboard"`  
- **4.5 hours \-\> a couple of minutes (Jira task entry via Viktor):** `[00:05:10]` — `"my teammates used to wait 4 and 1/2 hours on average for me to get everything in Jira after a meeting but now no one has to wait for me and it gets done in a couple of minutes"`  
- **9,800+ tools (Viktor):** `[00:05:20]` — `"victor is an AI employee that lives in Slack or Teams and is connected to over 9,800 tools"`  
- **\$100 free credit (Viktor promo):** `[00:05:30]` — `"go to victor.com for $100 of his work for free running in minutes use my codeen 100"` \[unclear\]  
- **2 rate-limit failures & 21 workflow failures:** `[00:08:10]` — `"twice it was because I hit my rate limits with clawed code and out of the hundreds and hundreds of laps that I've been running over the past couple of weeks 21 of the failures were because of issues within the workflows that I had to adjust"`  
- **3 ongoing laps (1 in PR review, 2 in implementation):** `[00:08:40]` — `"and then these three blue ones are the ongoing laps and so this one's in the middle of reviewing the pull request these two are currently in implementation"`

## 5\. Verbatim Quotes

- `[00:01:50]` — `"the only way to truly make this reliable is if we have some things that bubble back up to the human to decide and so it's all about how can we have the minimal set of decisions for the human that gives the most amount of control possible"`  
- `[00:02:10]` — `"we want things to be running as autonomous as we can but it can't fully be a dark factory"`  
- `[00:03:00]` — `"as much as this can work for some things like proof of concepts it's really not enough i've had to dial back the autonomy and add more human in the loop"`  
- `[00:03:20]` — `"initially I really didn't like the idea of having this kind of control plane over the software factory cuz I thought it would make it so that things are less autonomous and I have more of a responsibility to manage things"`  
- `[00:05:50]` — `"as I make my factory better and better it's going to make this dashboard better and better which in turn makes it easier for me to manage the software factory so it's this nice flywheel"`  
- `[00:11:00]` — `"basically there's not a single coding agent executed in my factory that is not done so through an archon workflow"`  
- `[00:12:20]` — `"cuz if I'm not storing every agent turn and decision and tool call I don't really have a way to know how things went wrong or why they did when I want to go back retroactively and figure out ways to evolve my factory"`  
- `[00:16:00]` — `"you need some kind of backend to store and process everything it's not enough for it to just all live in GitHub"`

## 6\. Failures and Limits

- **Dark factory (zero HITL) failed in production:** Auto-merging directly to production without human-in-the-loop worked for proof-of-concepts but was not reliable enough for real software, forcing Cole to dial back autonomy.  
- **Claude Code rate limits:** Caused 2 recorded factory failures (`[00:08:10]`).  
- **Workflow bugs:** 21 failures out of hundreds of laps over a couple of weeks were caused by issues in the underlying workflows that required manual adjustment (`[00:08:10]`).  
- **GitHub-only management friction:** Relying on GitHub `@mentions`, email notifications, and Slack alerts for owner decisions did not scale well and lacked centralized observability (`[00:13:10]–[00:13:30]`).  
- **Regression test cost/time constraint:** Cannot run every regression scenario on every single PR, requiring selective test execution (`[00:09:40]–[00:09:50]`).  
- **Grouping limitation:** Issue grouping in the dashboard's release view is still minimal/work-in-progress (`[00:08:30]`).

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- testing  
- merge  
- monitoring/incident  
- autonomy/trust

## 8\. Unclear Items

- `[00:00:10]`: `human in/ne the loop` — auto-caption artifact for "human in the loop".  
- `[00:05:30]`: `victor.com` / `codeen 100` — auto-caption for Viktor (`viktor.com`) and promo code `COLEMEDIN100`.  
- `[00:08:10]`: `clawed code` — auto-caption for "Claude Code".  
- `[00:11:40]`: `Raasmus` — co-author of Archon (likely Rasmus).  
- `[00:14:20]`: `all these labs` — auto-caption for "all these laps".

## 9\. Full Transcript

```
[00:00:00] throughout this year I've spent an insane amount of time working on my AI software factory the system where I can send in any issue ticket even an entire release and it plans it all out and
[00:00:10] then builds it in an autonomous loop with all the verification that I need and human in/ne the loop where I want it as you can imagine it takes a lot to make this
[00:00:20] kind of autonomous system reliable that's why I've been spending so much time on it especially with the hopes that I can give you a starting point so you can use this kind of system without having to
[00:00:30] go through all the growing pains that I did and I'm still working on evolving this constantly and so what I want to do right now is give you a tour of everything that I'm working on to help me manage and evolve
[00:00:40] my software factory because I've been putting a lot of time into building this mission control dashboard that I think you'll find really cool and hopefully inspirational as well so this video is going to be a
[00:00:50] bit more unstructured than usual you can think of this kind of like a devlog but also I have a lot more to it that I want to show you because just generally what I'm working on now I've seen
[00:01:00] the industry shift towards recently all the companies I'm seeing that are building software factories at scale they always end up creating some kind of dashboard like this to manage the
[00:01:10] system cuz a factory is a living and breathing machine even if you make something really reliable from the get- go you have to constantly evolve it as you change your process and what you're building and so today I'll
[00:01:20] quickly go through a lot of the different components that I have of my dashboard here like this is the full at a glance view of the software factory workflow down to all the individual skills that I run
[00:01:30] through my agents we can look at the key decisions that I've made over time as I've improved my factory we can look at the individual laps for each one of the factories I have running here like there's two I have hooked up
[00:01:40] into this dashboard we have the individual decisions that we make when the factory brings things to us the highle decisions that need our attention a lot of why I've built
[00:01:50] a lot of this is because I've found through all my testing and working with companies and implementing these systems the only way to truly make this reliable is if we have some things that bubble
[00:02:00] back up to the human to decide and so it's all about how can we have the minimal set of decisions for the human that gives the most amount of control possible
[00:02:10] we want things to be running as autonomous as we can but it can't fully be a dark factory at the start of this year when I built my dark factory it was
[00:02:20] the kind of system where there was no human in the loop at all i built this all in public i've covered this on my channel before but my initial goal with the dark factory which I've renamed the software
[00:02:30] factory because I have added human in the loop is you could give a PRD just a highle description of what you want to build you barely had to do any planning with the agent and then it would
[00:02:40] just go through everything autonomously so it split the whole PRD into issues go through each one with its own verification steps and code reviews and then it would just merge everything straight
[00:02:50] to production this is sort of the dream with generative AI where it's reliable enough where you can go from idea all the way to fully shipped and validated code like no human in the
[00:03:00] loop anywhere not even for the merge and as much as this can work for some things like proof of concepts it's really not enough i've had to dial back
[00:03:10] the autonomy and add more human in the loop which is what I've gotten to now with my software factory like this system here that I'm now managing with the dashboard is what I found to truly work now
[00:03:20] to be honest initially I really didn't like the idea of having this kind of control plane over the software factory cuz I thought it would make it so that things are less autonomous and I have more of a responsibility to manage
[00:03:30] things but I've built it in a way where it's very easy to look at things at a high level and it really does help me drive improvements to the factory and managing things as
[00:03:40] they are running and it's really the only way to manage the complexity of the factory i've worked hard to make things simple and it's pretty easy for me to manage things now
[00:03:50] but there is a lot that goes on under the hood i mean think about it we have to manage dependency mapping running things in parallel to really scale it figuring out how we set up the app validation for each piece of
[00:04:00] software we create how we manage the staging environment all the places we have human in the loop and so having a system like this to really help us keep track of things as they're running bubbling
[00:04:10] up the decisions in a nice view instead of just always living in the GitHub issues like I was before i mean this is making a big difference for me i've built my own second brain and it helps me with a lot of
[00:04:20] my work but it only works for me so for this part of the video I partnered with Victor the AI employee our whole team shares when someone on my team needs to know what's been decided or what's on their plate
[00:04:30] they can't ask my second brain they have to ask me and wait for my answer at least until Victor so now Victor lives in our Slack and for example before every team call we can
[00:04:40] have him draft the agenda pull what's stuck in Jira take a look at what's merged in our archon repository look at our open questions in our threads and for any decisions that we make in the call we can
[00:04:50] just drop it right there for Victor and then after the call anyone on the team can ask Victor to turn our decisions into Jira tasks or at least that's how my team works and so here I did it exactly as
[00:05:00] a teammate would and so he drafted the agenda earlier and then I gave him the decisions told him to make Jira tasks and so he proposed them I approved and now I have
[00:05:10] them as new tasks in Jira my teammates used to wait 4 and 1/2 hours on average for me to get everything in Jira after a meeting but now no one has to wait for me and it gets done in a couple
[00:05:20] of minutes victor is an AI employee that lives in Slack or Teams and is connected to over 9,800 tools and he does the actual work instead of just answering questions
[00:05:30] about it and because he's shared anyone on my team can hand real work to him not just me if you want to hire Victor for yourself go to victor.com for $100 of his
[00:05:40] work for free running in minutes use my codeen 100 and my link is in the description and so as you probably guessed I am also using the software
[00:05:50] factory to build this dashboard so the mission control this option in the dashboard is the application itself that you're looking at right here and it's also really nice because as I make my
[00:06:00] factory better and better it's going to make this dashboard better and better which in turn makes it easier for me to manage the software factory so it's this nice flywheel where it's almost going to become sort of
[00:06:10] self-evolving over time which I'm really looking forward to i mean I just got started building this before I had this dashboard I was managing everything directly in GitHub which kind of worked cuz
[00:06:20] I would have PR comments for the owner decisions and I could look directly at the merges to see how my labs are doing and things like that but this is definitely a lot better and so yeah
[00:06:30] let me show you around a little bit now the number one thing that I wanted for the homepage of my system what you're looking at here is a highle visualization of my entire factory all of the decision points
[00:06:40] all of the individual skills before I had this it was hard for me to picture in my head the shape of the factory so in turn it was also difficult for me to understand how to evolve
[00:06:50] things as I wanted to make my factory better so this has been a gamecher for me so I also want to cover the underlying infrastructure for the factory how everything's stored in a Postgress
[00:07:00] database and I'm using archon to drive it all i'll get to that in a little bit but first I want to blitz through a tour of all the different sections that I have of the dashboard so the first thing that
[00:07:10] I wanted after the main visualization is a tab to list the key decisions that I made for my software factory as I've evolved it over time because I talk to my coding agent when there's issues that come
[00:07:20] up in the factory and I think about like how can I make the factory better and I want to document all of that so I don't go back and try the same things that I've already tried and I also want to see what improvements are currently
[00:07:30] being tested so there's all these different ideas I have for different changes I want to make to my skills or different steps I want to add and I can manage the testing of all that here and go and look through everything I've
[00:07:40] changed already like the very first key decision that I made is using archon for everything we'll talk about that in a little bit and then for all these decisions that I make obviously they produce different
[00:07:50] versions of my factory in source control so I have all the different commits and I can take a look at the diff here between any two versions that I pick and so I can see between these two versions here's what's different
[00:08:00] with the workflows the steps the underlying prompts and the skills that I'm using for these steps that's been very useful as well i also have the overlying health of the dashboard so whenever there's
[00:08:10] a failure what caused it twice it was because I hit my rate limits with clawed code and out of the hundreds and hundreds of laps that I've been running over the past couple of weeks 21 of the failures were because of issues within
[00:08:20] the workflows that I had to adjust i also have a couple of tabs here to manage the ongoing runs of each individual software factory so these two tabs are custom depending on the factory
[00:08:30] that I select and so I gave it a PRD i split it into tickets and that's what we're looking at here i'm working on doing more grouping there's not too much grouping right now but you can see a couple of instances
[00:08:40] here for this release I've worked on most of the issues already so there's a couple that need my attention that gets to the owner tab we'll talk about in a bit and then these three
[00:08:50] blue ones are the ongoing laps and so this one's in the middle of reviewing the pull request these two are currently in implementation and then I can also look at the laps here to get more details on you know the
[00:09:00] step it's on and the key decisions that have been made like the complexity of the task my factory is dynamic it does different steps depending on how complex the issue is cuz we don't want to spend
[00:09:10] too much time on the really simple stuff and we don't want the factory to just be a basic build and validate for the really complex stuff so we'll talk about the owner tab in a little bit with the key decisions
[00:09:20] that bubble up to us the scorecard is really cool it shows for this current version of the software factory how many laps have we run how many merges have we had in this specific code base
[00:09:30] how long has this been going for these are the key metrics that I look at to see if I need to make improvements to this factory version and what improvements I should make and then for the testing
[00:09:40] here these are all of the scenarios that it devises for regression testing and testing each feature as it's building out the codebase and so I can also take a look at which ones it's deciding
[00:09:50] to run cuz obviously for every PR we're not going to run every single one of these and also the success and failures for all of them and then I have the record of all the versions and what changed for each one of them
[00:10:00] at least what the core changes are and then I have the rewind which this is something newer I'm working on as well it's using the branching in neon which is what I'm using for my backend and my Postgress
[00:10:10] solution and so this allows me to actually go back to different versions of the software factory if I want to roll back or just test more on that version to compare to what I have right
[00:10:20] now so let me go back to the live branch and with that that's the high level of my dashboard i know that some of these things might be specific to me but I hope you can take inspiration from a lot of
[00:10:30] these ideas for how I'm building in this observability and this easier way for me to manage the whole system and so with that let's talk a bit more about the underlying infrastructure for the
[00:10:40] dashboard and the factory itself you'll also notice here a lot of different mentions of Archon archon is my open- source harness builder it allows you to take any AI coding process and
[00:10:50] turn it into a reusable workflow and it handles a lot of the more difficult things with agentic engineering under the hood like work trees so we can very easily manage things in parallel so this is the
[00:11:00] backbone of my entire software factory a lot of people ask me how archon plays into it basically there's not a single coding agent executed in my factory that is not done so through
[00:11:10] an archon workflow all of this is just a collection of archon workflows that together drive the entire factory all the planning all the implementation all the validation
[00:11:20] and so going into the Archon UI which is separate we can see all of the individual runs all the way down to the level of the logs for each run so we have full observability
[00:11:30] here and my dashboard also links to this whenever we want to click into any individual step within each lap of the factory now usually for this level of detail you're going to have your
[00:11:40] agent dig into it but I'm just showing that everything really is running Archon under the hood my co-author of Archon Raasmus has put an insane amount of effort building all
[00:11:50] of the workflows that run my factory it's here in the SDLC pack that ships default to Archon and you could click into any of these and I know you'll be impressed with every single one of them there's so much care
[00:12:00] that's gone into each one of these workflows and everything running in the factory is using one of these for each step and the beauty of Archon is everything that we can observe down to the
[00:12:10] individual levels of the agents tool calls and turns and decisions it's made is all stored in a Postgress database so I have my Archon hooked up here to Neon and so everything that
[00:12:20] happens in my software factory is stored here so I have full audit trails and I can also digest this later to figure out things that went wrong and make improvements to my software factory that
[00:12:30] way cuz if I'm not storing every agent turn and decision and tool call I don't really have a way to know how things went wrong or why they did when I want to go back retroactively
[00:12:40] and figure out ways to evolve my factory so everything that goes on in Archon everything that I'm seeing here in my dashboard is stored in Neon for example one of the things
[00:12:50] that used to be difficult for me to manage is all the owner decisions so questions for me blockers that need my attention it's important to have this cuz it's not a dark factory we need some human in the
[00:13:00] loop when the agent deems it necessary but before it was kind of difficult for me to manage things here's an example of what it looked like before I had the dashboard i would have my agent mention me
[00:13:10] in either an issue or poll request that was my key that it's my time to go in and resolve the issue answer the question either by talking to my manager agent or
[00:13:20] posting a comment here in the issue or PR and that worked but then I had to watch the repository closely or look out for those email notifications when I mentioned or the Slack alerts I
[00:13:30] had set up it was okay but I want to manage everything in one place not just the owner decisions but everything happening in my repository both for things that need my action and just for my observability
[00:13:40] and so what I've done is I've taken advantage of Neon's functions which is a part of their new backend with authentication object storage functions AI gateway i mean it's incredible there's
[00:13:50] a reason I use Neon for everything now and so specifically for functions here I have a GitHub web hook that triggers a function whenever there is a new GitHub issue or pull request
[00:14:00] and because I manage my entire factory with issues and PRs that means that I now have a single entry point to process everything that's happening in my factory and store that in
[00:14:10] the Neon Postgress database and because my archon runs are also stored in the Postgress database I have a central place for literally everything for all observability and when I want to dive into things
[00:14:20] with my agent to make improvements to the system and if we go to the monitoring for the neon function we can see every single minute there is a lot going on in my factory as all these labs are running in parallel
[00:14:30] and the way that my dashboard is able to receive this information so quickly as everything is changing is by taking advantage of Neon's new real time which is in public beta right now it
[00:14:40] makes any SQL query live data so I have these different SQL queries hooked up into my dashboard so it's pulling all this information as things are happening with the underlying Archon
[00:14:50] workflows and so obviously I don't really want to get into the weeds with the code here but just showing you an example of what it looks like to run one of these queries with Neon real time so this is one
[00:15:00] of the SQL queries that my dashboard runs and we can see the data come in in real time like there we go we had a couple of new records that just came in so as things are happening with
[00:15:10] new pull requests new issues new comments whatever it is the dashboard is able to get that right away and display it to me so I don't just have a record of things I can also watch things as
[00:15:20] they're going live which is especially helpful as I'm working on improving my software factory itself so that's the dashboard in the factory at a high level to give you some ideas and
[00:15:30] inspiration and I just want to keep you up to date with what I'm working on here because the software factory is the big thing that I'm pouring so much time into right now and I'm giving it all to you i'm open sourcing
[00:15:40] this entire thing so you can use the factory to build any software that you want while I work under the hood on making this more and more reliable using the dashboard to help me do so
[00:15:50] now if you want to build your own software factory you don't want to lean on my repository or neon or postgress or whatever that's okay even if you just want to take my resources as a starting point I would
[00:16:00] encourage you to do that but obviously if you want the most power out of the box there's a reason why I'm building this as an open- source project and I would encourage you to use Neon you need
[00:16:10] some kind of backend to store and process everything it's not enough for it to just all live in GitHub i mean there's a reason why I've been partnered up with Neon for so long and I'll have a link to them in the description
[00:16:20] and so with that if you found this interesting you're looking forward to more content on my software factory and agentic engineering I would really appreciate a like and a subscribe and with that I will see you in the next
[00:16:30] video
```

