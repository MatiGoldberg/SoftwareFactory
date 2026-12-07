---
id: "CM-FACTORY-BREAKDOWN"
title: "How to Build the Most Powerful System for AI Coding (Full Breakdown)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-08-14"
url: "https://www.youtube.com/watch?v=eecUhBpTz_g"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P1"
duration: "24:34"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1uGulDhEYgZCJLJdfO7Q5d5xBhU7aRzn5103Q1RCvxMI"
---
# How to Build the Most Powerful System for AI Coding (Full Breakdown)

## 1\. Header

- **Title:** How to Build the Most Powerful System for AI Coding (Full Breakdown)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous)  
- **Upload Date:** 2026-08-14  
- **Length:** 24:34 (1,474 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=eecUhBpTz\_g](https://www.youtube.com/watch?v=eecUhBpTz_g)

## 2\. Summary

Cole Medin breaks down how to build an "AI Dark Factory"—a repository that takes a spec or PRD as input and autonomously plans, builds, validates, merges, and deploys working software without a human in the loop. Framing it around Dan Shapiro's five levels of AI coding autonomy (from Level 0 "spicy autocomplete" to Level 5 Dark Factory), he notes that while Level 3 is currently the most reliable for everyday work, Level 5 removes the human as the bottleneck. To help others build one without reverse-engineering his setup (which built `chat.dynamous.ai` and a tower-defense game), Cole introduces the `/build-dark-factory` skill in his GitHub repository. The skill interviews the user and scaffolds five core components: a headless workflow-driven repository (using Claude Code, Pi, Amp, Cline, Codex, or Archon), a 30-minute cron-driven automation and stateful GitHub-issue queue, blue-green deployment, a three-file guidance layer (global rules, stricter factory rules, and `mission.md` with out-of-scope rules that allow the agent to reject specs), and a validation harness. The most critical piece for reliability is separating the builder agent from an unbiased validator agent and using blind "holdout scenarios" that the builder can never see so it cannot game the tests.

## 3\. Mechanisms

- **`/build-dark-factory` skill:** Installed via Claude Code marketplace plugin (two commands) or pointed to by Codex/Pi; takes a PRD (created e.g. via `/plan-create-prd`) in an empty folder, conducts a detailed interview (autonomy level, workflow loop such as `prime -> plan -> implement -> validate -> commit -> PR`, validation strategy, escalation rules), and copies in a working runner (dispatcher, gate, guard, merge, state machine).  
- **Component 1 — Workflow-driven repo & headless execution:** Specs enter as GitHub issues; the factory runs coding agents (Claude, Pi, Amp, Cline, Codex, or Cole's open-source `Archon` engine) in headless mode as background tasks for each step.  
- **Component 2 — Automation & stateful queue:**  
  - A cron job runs every 30 minutes to triage GitHub issues using stateful labels (`accepted`, `in progress`, `needs review`, `rejected`).  
  - Strict priority order each tick: (1) fix PRs needing fixes, (2) review open PRs in a fresh, unbiased session, (3) build the next accepted issue, (4) triage new issues.  
  - Configurable parallelism (usually 1–2 parallel jobs to avoid rate limits) and human-escalation fail-safes for infinite fix loops.  
- **Component 3 — Blue-green deployment:** Maintains two environments (live and standby). Approved and merged PRs deploy to standby and flip live with zero downtime, ensuring the factory ships to users rather than acting as a mere "PR generator."  
- **Component 4 — Three-file guidance layer:**  
  - `global rules`: Standard constraints/conventions used even outside the factory.  
  - `factory rules`: Stricter autonomous boundaries (e.g., forcing bite-sized single tasks) not needed during interactive coding.  
  - `mission.md`: Derived from the PRD, explicitly defining goals and out-of-scope boundaries so the triage agent can *reject* out-of-scope or overly complex specs.  
- **Component 5 — Validation harness & holdout scenarios:**  
  - Builder agent sees unit and integration tests for iteration, while a separate Validator agent reviews PRs without knowing the implementation plan.  
  - **Holdout scenarios:** High-level acceptance/behavioral tests written up front that the builder agent can *never* see, preventing reward hacking/test gaming.  
- **Sponsor mention — Parallel:** Web-infrastructure APIs (`Monitor` scheduled web search with webhook triggers \+ `Task` API for deep research with citations), priced per request rather than per token.

## 4\. Numbers

- `[00:02:20]` "I have spent millions of tokens months building this out"  
- `[00:02:50]`–`[00:04:00]` "the five levels of AI coding... level zero... level one and two... level three... level four and even level five"  
- `[00:05:30]` "just two commands to bring in all of these skills"  
- `[00:13:50]` "every single 30 minutes I have this cron job that triggers" (also `[00:14:20]` "every 30 minutes", `[00:15:10]`–`[00:15:20]` "every 30 minutes")  
- `[00:16:00]` "typically I just have a couple of runs in parallel otherwise you're going to hit your rate limits very very quickly"  
- `[00:18:00]` "the three core files for the guidance layer"  
- `[00:22:00]` "I could spend like a solid half hour talking about how these work"

## 5\. Verbatim Quotes

- `[00:00:00]` "an AI dark factory is a repository that ships its own code you just have to send in the spec for what you want to build next in your codebase and what you get out of the factory is shipped code that has already been fully reviewed and validated"  
- `[00:01:10]` "I built this entire thing without even looking at a line of code that it shipped"  
- `[00:02:00]` "let me be clear what we're doing here is not vibe coding yes we're trusting the agent entirely to manage the codebase but we're putting a lot of engineering effort up front building out the harness"  
- `[00:03:30]` "level three... really is the most reliable level for AI coding in general because you're still very much in the loop but the sacrifice that we're making here is that we become the bottleneck"  
- `[00:16:20]` "if your pull requests are merged we don't actually deploy them autonomously you built a PR generator not a dark factory"  
- `[00:19:50]` "I wanted a mechanism in the factory for the coding agent to correct you not just take the specs you feed in as the single source of truth"  
- `[00:22:30]` "in fact the builder agent can never see these hold out scenarios because otherwise it can try to design the app in a way just to make those scenarios pass"  
- `[00:23:30]` "have a very clear separation here between the builder and the validator you don't want them sharing information"

## 6\. Failures and Limits

- **Not 100% reliable or universal:** Explicitly warns dark factories are "not reliable for everything yet" and "I still would consider experimental right now," recommending Level 3 for utmost reliability and advising against jumping straight to Level 5\.  
- **Infinite loops & rate limits:** Agents can get stuck in infinite fix loops without escalation fail-safes, and running too many parallel jobs hits API rate limits quickly.  
- **Greenfield vs. brownfield untested:** Applying a dark factory to an existing codebase is theoretical—Cole has never tested it himself and recommends starting from an empty folder.  
- **Simple/narrow test apps:** The tower-defense game built to test the skill is simple because he went wide across many test factories rather than deep on one; `chat.dynamous.ai` is described as "not the most complicated app."

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- testing  
- merge  
- deployment/rollout  
- cost  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:01:00]` / `[00:01:20]` "Dynamis" \-\> ASR for "Dynamous" (`chat.dynamous.ai`) `[unclear]`.  
- `[00:01:30]` "Opus 5 Fable 5" \-\> ASR for "Opus 4.5" or "Opus 5" / model name "Fable 5" `[unclear]`.  
- `[00:12:40]` "client" \-\> ASR for "Cline" `[unclear]`.  
- `[00:17:40]` "guidance later" \-\> ASR for "guidance layer" `[unclear]`.

## 9\. Full Transcript

```
[00:00:00] an AI dark factory is a repository that ships its own code you just have to send in the spec for what you want to build next in your codebase and what you get out of the factory is
[00:00:10] shipped code that has already been fully reviewed and validated this is the ultimate evolution of AI coding harnesses and because LLM's coding agents and our
[00:00:20] own harnesses are getting better over time we're starting to get to the point where this kind of setup is actually realistic and reliable for a large set of work now obviously
[00:00:30] this isn't reliable for everything yet but we're getting there i'm seeing more and more companies create this kind of system and so in this video I want to show you how you can build your own AI dark factory
[00:00:40] with a skill that I have for you that guides you through the entire process you just have to give a PRD or some kind of larger spec document for what you want to create and then the skill
[00:00:50] is going to help you build the entire system so earlier this year I started my own dark factory as an experiment and this really is the genesis for everything that I have for you now
[00:01:00] and it's a pretty cool application it's an agentic chat app where you're able to ask the agent questions and it can search over my entire YouTube channel even citing sources and then if you're in the Dynamis
[00:01:10] community it also searches through all my course and workshop content as well and I built this entire thing without even looking at a line of code that it shipped and I really did prove out the system
[00:01:20] here i mean this is a real application you can use right now chat.dynamis.ai i'll link to it in the description it's pretty awesome i mean it's not the most complicated app but it
[00:01:30] really did prove out that you can build a system where you don't even have to be in the loop at all and now because coding agents have gotten better we have new LLMs like Opus 5 Fable 5
[00:01:40] new GPT and Grock models this kind of system is even more realistic just letting the agent rip on any spec that you give it and so all of the lessons I learned as I built this
[00:01:50] Dark Factory I've encoded it in this skill this is the star of the show for today because you give it a PRD and then it builds a dark factory based on all of the best
[00:02:00] practices I've established myself as I built my own and let me be clear what we're doing here is not vibe coding yes we're trusting the agent entirely to manage the codebase but we're putting
[00:02:10] a lot of engineering effort up front building out the harness so the agent can plan properly we're going to have a different agent critique the work of the primary builder there is a
[00:02:20] lot that I put into designing this system that is encoded in the skill trust me I have spent millions of tokens months building this out learning all the hard lessons so that you
[00:02:30] can have a much better starting point very quickly and so I'm not promising that this dark factory can ship production grade code for any codebase we're not there yet for
[00:02:40] a lot of things but this is definitely a starting point for you a window into the future of AI coding and this really is the highest level of autonomy you can possibly give your coding agent
[00:02:50] i've covered this article before on my channel by Dan Shapiro it's the five levels of AI coding using our vehicle as an analogy so level zero it's like stick shift it's the
[00:03:00] most manual possible so we're using AI coding assistance but only for spicy autocomplete i love that word so we're still writing most of the code ourselves we're maybe just using our
[00:03:10] coding agent to fill in the blank once in a while or write a couple of functions and then we get into level one and two where AI is more of a pair programmer maybe creating some of the
[00:03:20] boilerplate for us autonomously it's only once we get to level three where we have our coding agent writing most of the code for us we pretty much are hands off the wheel for the
[00:03:30] actual code writing now here we're still very much in the loop doing all of the planning with the agent and the validation at the end this is where most of us are at and this is mostly
[00:03:40] where we should be it really is the most reliable level for AI coding in general because you're still very much in the loop but the sacrifice that we're making here is that we
[00:03:50] become the bottleneck still quite often when we have to be a part of the planning and validation that is why we're interested in building our harness to the point where we can trust it to move
[00:04:00] to level four and even level five with the dark factory so I'm not telling you to jump straight to this you need to know how to work with AI coding assistants build a system where you can trust it
[00:04:10] enough to ship things autonomously and so here there's not even a driver's wheel right like we can't even steer the agent for the individual plans and validation strategies
[00:04:20] there's still a console to give our higher level direction like the PRD or spec document so we specify the destination the agent figures out exactly how to get there how to
[00:04:30] ship its own work how to deploy there's so much that the agent is doing without our guidance at all which is great because now we no longer become the bottleneck you can ship things so incredibly
[00:04:40] quickly when you have an AI dark factory as a welloiled machine it's just that if you really want to be here you better be sure you have a well-gineered harness to make things reliable at
[00:04:50] all that's everything we're going to cover very quickly together here everything I've built into this skill so when you run it and it creates the dark factory it takes all of the best practices that I've learned the
[00:05:00] hard way as I built my own dark factory this year cool so with that let's get into actually building our Dark Factory now with the skill that I have for you so I'll cover how you can install it run it
[00:05:10] and then we'll talk about the different things that it builds for you with the Dark Factory harness so you really know how it works i think that's important that you don't just run this blindly and so the skill that I have for you
[00:05:20] it's within this repository that I created actually quite recently just to build a collection of all the skills that I use for my AI coding workflow i'll link to a video right here where I cover all
[00:05:30] of these and in fact a lot of them I have built right into my dark factories for the different steps and so installing this if you're using Cloud Code I have a marketplace plugin
[00:05:40] just two commands to bring in all of these skills and if you're using a different coding agent like Pi or Codeex just point it at the URL for this GitHub repo that I'll have linked in the description and you can ask
[00:05:50] it to install things and customize it to your coding agent so very easy to install all of this or if you want you can just take the build dark factory skill that we're covering
[00:06:00] here so once you have this skill installed typically what you'll do is you'll bring it into an empty folder now theoretically you can apply a dark
[00:06:10] factory onto an existing codebase to continue to build it out i've just never tested that myself so it could work but usually I would recommend just building a dark factory to create an application
[00:06:20] from scratch based on a PRD now the PRD is the input into this skill i am assuming that you already have some kind of process with skills or an AI coding framework
[00:06:30] to create that higher level plan document for what you want to create in the first place and so you build that then you pass it into this skill so with all that being said usually what I
[00:06:40] do when I start a new dark factory is I copy in this skill as well as any other skills that I want to use within the harness and then I'll also build the
[00:06:50] PRD or also copy that into the folder if I already have it and so you're starting with your skills and your PRD that is it and the very first thing that the skill does is it
[00:07:00] interviews you with a ton of questions to make sure you're on the same page with the application that you're building and the harness that you want to get there and so it's going to ask things like how much autonomy
[00:07:10] do you really want for the factory maybe you do want to be in the loop a little bit it'll ask about the different skills or like what kind of AI coding workflow you want overall like this is my loop
[00:07:20] i prime plan implement validate commit PR and it established that because I gave it an example of how I already work right so it wants to build the harness similar to how you already work so it's
[00:07:30] easy for you to continue to evolve the dark factory if you want over time it's also going to ask things like what's the validation strategy for your application how is it going to check its own work it'll take a
[00:07:40] little bit to get through all these questions here but we're building a large system here it's worth being patient and getting specific answering all the questions once the interview is done
[00:07:50] then it's going to get into building out the full harness with you and it is so cool watching it rip through building the entire system that I'll explain to you in a little bit and I built this
[00:08:00] diagram to really help break down the different components of the harness that you're creating here i figured this would be a much better way to visualize things than just going through the coding agent logs as
[00:08:10] it builds a dark factory of course if you want to see my actual dark factory I'll link to my original experiment in the description and I also did build a ton of dark factories
[00:08:20] with the skill to validate that I really encoded things properly from my original experiment so I'll cover the structure with you here in just a second but one thing I want to show you first is an
[00:08:30] example of something I built with a dark factory I created from the skill so I've been doing a lot of game development recently i find it a really powerful way to test these dark factories
[00:08:40] cuz it's very easy to make things more and more complicated as I want to push the limits cuz I can just add more features to the game the problem with a lot of other kinds of applications like the chat app
[00:08:50] I showed you earlier is you can't just add more and more and more because then the application just gets feature bloated so I love building games now obviously this is still a pretty simple game because I've
[00:09:00] created so many different dark factories to test the skill in different ways so I've definitely went wider versus deep for a single dark factory but it still is a pretty neat game so I
[00:09:10] can ring the horn here for this uh tower defense game that I built and the animations actually look pretty cool here we have the enemies that start to come in and I can attack them with my weapon we got some
[00:09:20] nice sound effects here that I have the volume turned down for cuz it's kind of annoying when I'm in the middle of talking but yeah it's pretty cool so I can upgrade my stats and then I can go into the next wave here
[00:09:30] like this is actually a pretty fun game uh definitely something I'd be interested in building out more cuz I just like building video games in the first place but anyway I'm going to go ahead and close this now that's an idea
[00:09:40] of the kind of thing that I built with a Dark Factory but yeah really you can create any kind of application you want just keep in mind that dark factories I still would consider experimental right
[00:09:50] now that level three is definitely where you want to be at for utmost reliability but it's pretty crazy the kinds of things you can build with this system these days so now as promised
[00:10:00] I want to show you how everything works under the hood with this diagram as our main reference point and I want to do this because your system is useless unless you really understand it so
[00:10:10] if you're going to build the factory with the skill it's worth understanding how these things work and even if you don't take my skill to build the factory exactly as I do hopefully there's still
[00:10:20] some pretty neat ideas that you can take in here if you want to build your factory your own way or just take some ideas for your own AI coding workflows the sponsor of today's video is Parallel
[00:10:30] the web infrastructure layer for agents it fills a need that I have for most AI agents that I build parallel gives you a suite of APIs over their own web index so your agent can always
[00:10:40] be grounded in the most up-to-date information with all of the enrichment and any kind of formatting that you need but my favorite part of their entire platform is monitor it's web search that's
[00:10:50] always on so we specify some kind of query like watch for new releases of LLM for these companies and then you tell it how often you want it to run the query and then it's going to give you a web hook
[00:11:00] that fires whenever there's anything new based on your query so the event is the trigger in this example right here monitor sent a request to my web hook because there's an update
[00:11:10] to the chat GPT platform and so I take that web hook and then I call their task API to do deep research with citation so when something changes on the web I get a briefing with citations
[00:11:20] instead of a link I have to go read and then I can take this output and feed it into downstream AI systems and also everything is priced per request not token and so when I build my
[00:11:30] agent I can predict my price when I have it running on a schedule before I even turn it on and it's free to get started i'll have a link in the description so zooming in now most of the dark
[00:11:40] factory is driven by a single workflow that handles each one of the specs that we feed into the system so the scale is going to help you customize things when you go through
[00:11:50] the interview process but typically what I do is I set up my dark factory as a GitHub repository and then each spec that I feed in is just in GitHub issue that I create
[00:12:00] like this is my list of closed issues in my primary dark factory experiment you'll have to excuse the mess there's a ton of rejections cuz I was testing different things but like here's an example of what
[00:12:10] the factory accepted and then it went through this workflow to build it out and end with that poll request for the final review and ship that is all happening autonomously and so
[00:12:20] we create something like a ticket or a GitHub issue and then it's going to feed into something that is hopefully like your current AI coding workflow it's just going to be more autonomous for all the steps of planning
[00:12:30] building and testing and verifying and the coding agent that you use under the hood is definitely going to dictate a lot of what this looks like when the harness
[00:12:40] is built and so this is another thing the skill guides you through is picking your coding agent and setting up things to run in what is called headless mode pretty much every single coding agent supports
[00:12:50] this like claude PI AMP client codeex because we don't want to interact with the coding agent oursel that defeats the point of the dark factory we need it to run autonomously and so headless
[00:13:00] mode is basically the way to run your coding agent as sort of a background task for each one of the steps that we have here in our harness and so we file the issue but that's the only thing we do
[00:13:10] the factory is going to take that forward and invoke the coding agent for each step however you have it set up now personally to drive the entire system I am using Archon
[00:13:20] my open- source harness builder and so when I publicly shared building my Dark Factory earlier this year I was doing a ton with Archon building workflows using them you can definitely
[00:13:30] use Archon if you want but I don't want to assume you're going to be using my tool that's why the skill more focuses on just helping you use the barebones coding agent that you already like so that's our primary
[00:13:40] workflow now let's talk about the automation that drives the queue so that we have our pipeline of handling all the spec files that we feed in as input so this is a value that the interview will ask
[00:13:50] you about in the skill you can customize this but every single 30 minutes I have this cron job that triggers and it triages all of our inputs right like for GitHub if you have it set up with GitHub
[00:14:00] it's going to look at all the GitHub issues and figure out what it should implement next and where we're at with each of them and so there's a label that we apply to each one of the issues so that our dark factory is
[00:14:10] stateful between runs and so if something is accepted that means that the factory's decided let's build this and it's just waiting to go into this full workflow within one of the next
[00:14:20] runs that we do every 30 minutes if something is in progress that means it's already going through this process so we can move on and then if something needs review that means that this workflow has completed
[00:14:30] we have the poll request open and so now we need a coding agent to go through and review things right we want that separate session to review so we don't have any bias from the primary builder
[00:14:40] and so that review agent can approve things which means it's going to be merged and automatically deployed if it needs fixing then we're going to go back into the builder agent and have it correct those things
[00:14:50] and then I have this built in as a fail safe i know for the most part we want the human out of the loop in the dark factory but just as a fail safe I made it so that you can you know specify during
[00:15:00] the interview process when you'd want something escalated to you of course you can specify you never want something escalated but coding agents they sometimes get tripped up on things and they go through an infinite
[00:15:10] loop of trying to fix a problem that kind of thing you definitely want to intervene at least once in a while if you really want your dark factory to be reliable and so when this trigger happens every 30
[00:15:20] minutes it goes through this priority of actions and so first it's going to prioritize anything that needs fixing so it's going to trigger an agent to fix a PR and
[00:15:30] the second priority is checking a pull request like performing the review if there's nothing in the PR list then it's going to work on that next issue that is approved otherwise if there's nothing
[00:15:40] there it's going to triage and it's going to figure out if it should accept anything new to be worked on in the next run and so I say here one or more jobs singular or plural
[00:15:50] you can make it so that a lot of work happens in parallel like maybe it's going to build a couple of issues and do a couple of code reviews within that single 30 minute trigger this is
[00:16:00] a dial you can tweak just depending on how many tokens you want to spend with your dark factory to keep things safe typically I just have a couple of runs in parallel
[00:16:10] otherwise you're going to hit hit your rate limits very very quickly so just keep in mind that's something that you can definitely customize and then when we get to the end here we reach deployment so for
[00:16:20] anything that is you know reviewed and approved and merged then we're going to automatically deploy it's important if merging never puts code in front of a user like if your pull requests
[00:16:30] are merged we don't actually deploy them autonomously you built a PR generator not a dark factory right like we as a part of our harness we need a strategy for deployment and so the strategy that
[00:16:40] I've used myself that the skill also recommends is blue green deployment if you come from an engineering background you're familiar with this but basically we have two versions of the application at any given point
[00:16:50] we have one that is live for the users right now and then we have the same version of the app that is on standby the reason we want to do this is because then when we update our application
[00:17:00] we update the one that's on standby and then we flip it over so that that version is now live for the users that's important because if we only have one version of the application
[00:17:10] then as we're updating it we have to you know take down the app for a little bit so there's downtime for the users that's why we want to have this flip only once we have things updated in one
[00:17:20] version of the application so just a small detail there for deployment it's important to get this right though because we need the dark factory to actually go from spec all the way to shipped code right if we don't
[00:17:30] have the deployment we don't truly have this right here cool so with that there are just two more things that I want to cover with how the Dark Factory operates and I've saved the best for last here
[00:17:40] these are the most important parts of the Dark Factory harness that I put the most effort into building and evolving we have the guidance later so the agent can continue to operate as we actually
[00:17:50] want it to even when it's fully autonomous and then we have all the validation strategies to make sure that it is properly checking its work we don't want bias to creep through we don't want it to fake tests or
[00:18:00] say things are working when they really aren't there's a lot that I've engineered for this so one of the first things the skill is going to build for you is the three core files for the guidance layer of
[00:18:10] the dark factory and the first file is just your global rules you've seen this a million times before it's the constraints and conventions you always want your coding agent to follow when it's operating in your codebase
[00:18:20] the next file is kind of similar it might seem like they step on each other's toes but there's a key distinction I want to make here we have our factory rules these are the boundaries we
[00:18:30] want our coding agent to follow specifically when it's operating more autonomously within the dark factory so it is kind of the same thing with constraints and conventions
[00:18:40] but we're even stricter there so think about it this way this is the test you want to put things in your global rules when you would want your coding agent to know about that even if you're
[00:18:50] not operating in the dark factory like if you're just working with your coding agent as you normally do but the things we have in the factory rules these get stricter we really need to make sure
[00:19:00] that the coding agent for example isn't trying to do too much work at once because if it's checking its own work and we're not in the loop at all we really need to make sure that it's only handling bite-siz tasks one at
[00:19:10] a time otherwise reliability is going to slip so the things that go in here are the things that are strict enough where maybe you wouldn't even really want the agent to have those constraints and conventions if you're working
[00:19:20] with it normally and so when you're working with your coding agent in the repo outside of the dark factory it probably won't even read these and then the last thing we have is our mission.md
[00:19:30] and so this a lot of it is derived from the PRD you give as input to this skill but it's the goals you have for your application specifically what you want to build and
[00:19:40] then also things that are out of scope just as importantly you want to specify what's out of scope because that way the agent knows what spec files it should accept or reject and this might
[00:19:50] be a question you've had at this point because you saw I accepted here you saw I had a bunch of GitHub issues that are rejected what does it even mean well here's the thing i wanted a mechanism in the factory for the
[00:20:00] coding agent to correct you not just take the specs you feed in as the single source of truth this has to be implemented cuz sometimes you forget what the goals and
[00:20:10] non- goals are based on your PRD but the coding agent knows that because you encoded it in your mission.md right here and so sometimes it'll look at a spec and say "Hey this is
[00:20:20] something we probably shouldn't implement it's out of scope for the application you said it earlier." Or maybe you want to kind of build in like a reliability dial and the coding agent can figure out like "Oh this spec is too complicated
[00:20:30] we need to split it up first." Or maybe I want to work on it with you i just wanted some kind of mechanism for the agent to have that autonomy to you know accept or reject things and
[00:20:40] of course the skill especially in the interview process is going to walk through it all with you and help you establish that so every time you have a new spec that comes in when it's being triaged the agent has the option to
[00:20:50] actually reject it you can turn that off entirely if you want but I find that really useful just to make sure that the agent can correct you not just the other way around and so with that
[00:21:00] the very last thing I want to talk about with you here is the validation harness and I really did save the best for last year this is the most important thing as far as reliability goes
[00:21:10] in the entire Dark Factory so we really have two agents that are operating in the factory here we have the builder and we have the validator and I've hinted at this already
[00:21:20] because the core workflow here ends with the pull request but it doesn't end with the shipped code because we have this entire other process here for reviewing the PR and
[00:21:30] this is really important because coding agents by themselves they build up a lot of bias as they implement things and so we need a very separate
[00:21:40] review that looks at things with a critical eye and it doesn't know about how things were implemented or what the original plan was or anything because all that can carry bias
[00:21:50] to make the agent ignore things like just turn a blind eye to stuff or just get kind of lazy in the critique so the coolest thing that I built in this entire validation harness is also unfortunately
[00:22:00] the most complicated it's hold out scenarios so I'm going to try to be as brief as I can explaining this i could spend like a solid half hour talking about how these work and the ideas
[00:22:10] behind them but essentially what we're doing here is we are creating a set of test scenarios that are entirely separate from the implementation details so given
[00:22:20] the application itself at a high level what does success look like how are we supposed to be able to use this application we're writing these before we actually perform the work it is
[00:22:30] totally separate from the builder agent in fact the builder agent can never see these hold out scenarios because otherwise it can try to design the app in a way just to make those scenarios
[00:22:40] pass it's a way to make it so the builder is blind to how we're checking so it can't try to sort of hijack our testing scenarios and so we
[00:22:50] know what success looks like and then as we build the individual things with our builder agent it has access to some testing like unit testing and integration testing because we want it to be able to iterate on
[00:23:00] its work to some degree so we have that within the core workflow but then our validator has a whole extra suite of tests where it's running these things separate from the implementation so
[00:23:10] there's no bias there and then any issues that come up from this it's going to feed it back into the builder to correct things and then it'll run all the tests again so also let me know in the comments if you'd want me
[00:23:20] to make a video going a lot further into these different validation approaches especially with the hold out scenarios this really is what makes the Dark Factory reliable without it there is no way
[00:23:30] that I'd even run this as an experiment and just the core idea overall is to have a very clear separation here between the builder and the validator you don't want them sharing
[00:23:40] information like you don't want the builder to know about your tests you don't want the validator to know about the plan that way they can operate independently and together make your dark factory reliable
[00:23:50] so with that we've now covered all the components of the AI dark factory that the skill helps you build so go ahead and just try the skill right now you have to spend some time up front answering the questions
[00:24:00] but after that it rips through everything for you and it's amazing to watch it work and see the kinds of things that you can create and you can really use any coding agent any model even use different
[00:24:10] providers and models for the different steps in the workflow here there's a lot you can experiment with i'm going to keep experimenting with my own AI dark factory and I'll also be continuing to evolve
[00:24:20] the skill for you as well so stay tuned for more content on that and so with that if you appreciate this video you're looking forward to more things on AI coding and the AI dark factory I would really appreciate
[00:24:30] a like and a subscribe and with that I will see you in the next
```

