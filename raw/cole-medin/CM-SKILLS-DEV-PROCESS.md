---
id: "CM-SKILLS-DEV-PROCESS"
title: "Every Claude Code Skill I Use to Drive My Entire Development Process"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-08-13"
url: "https://www.youtube.com/watch?v=MbiMwgbGdxw"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "23:00"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/13V82dH-HwpB1RFxoPQKrUSpEzHLrJmoXyjXWtU0l6d4"
---
# Every Claude Code Skill I Use to Drive My Entire Development Process

## 1\. Header

- **Title:** Every Claude Code Skill I Use to Drive My Entire Development Process  
- **Speaker(s) & Organization:** Cole Medin (Dynamous)  
- **Upload Date:** 2026-08-13  
- **Length:** 23:00 (1,380 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=MbiMwgbGdxw](https://www.youtube.com/watch?v=MbiMwgbGdxw)

## 2\. Summary

Cole Medin shares the complete, MIT-licensed library of minimalistic Claude Code skills (`github.com/coleam00/skills`) that has driven his entire software development process for half a year, noting he has not written a single line of code himself in over a year. Rather than forcing a rigid all-or-nothing framework like GitHub Spec Kit or Gas Town, his skills are plug-and-play and install in two commands via Claude Code's marketplace plugin (or by pointing Codex, Pi, or GitHub Copilot at the repo). His workflow is split into two loops: an Outer Loop run once per epic, and an Inner Loop run for every ticket. The Outer Loop separates the "what and why" (`/plan-create-prd` skill) from the "how" (a separate technical Spec/architecture skill), then uses `/piv-slice-epic` (supporting local files or Confluence via MCP) to break the epic into bite-sized, dependency-mapped tickets. The Inner Loop runs `/prime-codebase` and `/piv-plan-implementation` in the same session—where the agent interviews the user and writes a template-driven plan anchored by a comprehensive "validation-first" testing strategy—followed by a fresh conversation for `/piv-implement` to avoid context rot and the LLM "dumb zone." After automated validation, the user performs a manual code review and opens a PR, and any skill's `SKILL.md` can be customized by asking Claude to edit it.

## 3\. Mechanisms

- **Plug-and-play skill installation:** Two-command Claude Code marketplace plugin install (global, repo-local, or team-shared), or instructing Codex/Pi/GitHub Copilot to install from the GitHub repo URL.  
- **Outer Loop (once per epic):**  
  - **`/plan-create-prd` (PRD Skill):** Defines the *what* and *why*; interviews the user on target user, hypothesis, problem statement, and evidence, outputting a structured PRD from a template.  
  - **Spec Skill:** Run in a separate conversation to define the *how* (technical architecture) from a template.  
  - **`/piv-slice-epic` (Slice Epic Skill):** Takes both the PRD and Spec (from local markdown or Confluence via MCP), maps dependencies, identifies parallelizable work, and outputs bite-sized tickets (markdown docs, GitHub issues, or Jira tickets).  
- **Inner Loop (once per ticket — PIV: Plan, Implement, Validate):**  
  - **`/prime-codebase` (Prime Skill):** Explores the codebase (optionally scoped to a specific ticket or area like frontend) to load context.  
  - **`/piv-plan-implementation` (Plan Skill):** Run in the *same* session as Prime; interviews the user to prevent LLM assumptions and outputs a templated plan with problem/solution statements, out-of-scope/non-goals, file references, task-by-task edits, and a **Validation Strategy** (unit tests, integration tests, edge cases, lint/type-check commands, and browser-automation manual validation).  
  - **`/piv-implement` (Implement Skill):** Run in a *fresh* conversation with the plan file path as its argument to prevent context rot / "dumb zone"; implements tasks and executes the upfront validation suite so the agent iterates on its own work ("agentic TDD").  
  - **Review & PR:** Human performs final code review/manual testing (with optional review skills) and opens a GitHub PR to merge before moving to the next ticket.  
- **Self-customizing skills:** Users copy a skill's `SKILL.md` into Claude Code and describe desired changes rather than hand-editing templates.  
- **Sponsor mention — Agora:** Real-time voice AI infrastructure with 200+ global points of presence, SDK \+ pipeline \+ OpenAI-compatible LLM support, 5-minute quickstart, and 300 free conversational AI minutes using App ID and certificate.

## 4\. Numbers

- `[00:00:00]` "i haven't written a single line of code myself in over a year now"  
- `[00:00:20]` "that's been working really well for half a year now"  
- `[00:08:10]` "over 200 points of presence across the globe" (Agora sponsor)  
- `[00:08:50]` "up and running in less than 5 minutes" (Agora sponsor)  
- `[00:09:20]`–`[00:09:30]` "your first 300 conversational AI minutes free" (Agora sponsor)  
- `[00:12:20]` "you might even have dozens of tickets if you have a larger epic"

## 5\. Verbatim Quotes

- `[00:00:00]` "i haven't written a single line of code myself in over a year now and it feels crazy to even say that because I've been an engineer my entire life"  
- `[00:01:20]` "the most important thing for you to understand with all the skills that I have here is they're very minimalistic and plug-andplay"  
- `[00:05:20]` "my AI coding workflow consists of two loops this is the dead simple framework that makes it easier for me to build anything"  
- `[00:14:30]` "the most dangerous thing here is if the coding agent is making assumptions for what you actually want to build or how you want to build it because LLMs will confidently make terrible assumptions"  
- `[00:16:40]` "I call it test-driven development but for agents"  
- `[00:18:10]` "you want to be specific about the end like what exactly are you looking for what is the validation strategy and then you let the agent build the road to get there you don't have to be specific about the means"  
- `[00:19:30]` "we want to avoid context rot because large language models have a dumb zone where they get overwhelmed with information just like people do"  
- `[00:20:20]` "just because you have the validation strategy specified up front does not mean that it's going to do a perfect job so do whatever validation you want"

## 6\. Failures and Limits

- **Rigid frameworks:** Frameworks like GitHub Spec Kit or Gas Town force adopting the entire SDLC process, which Cole says "usually doesn't work the best unless you have nothing to start with."  
- **LLM assumptions & context rot:** Agents confidently make bad assumptions without an upfront interview, and long planning conversations cause "context rot" / entering the "dumb zone" if implementation isn't split into a fresh session.  
- **Imperfect self-validation:** Even with an upfront validation strategy, the agent "does not mean that it's going to do a perfect job," so human review and manual testing remain necessary.  
- **Not demonstrated live:** Cole notes they did not run the skills end-to-end live in the video to keep the runtime manageable.

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- testing  
- merge  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:04:00]` "Koh's AI skills" \-\> ASR for "Cole's AI skills" `[unclear]`.  
- `[00:04:30]` "Codeex" \-\> ASR for "Codex" `[unclear]`.  
- `[00:07:10]` "slash plan PRD" \-\> `/plan-create-prd` `[unclear]`.  
- `[00:17:50]` "boris Turney" \-\> ASR for "Boris Cherny" (creator of Claude Code) `[unclear]`.  
- `[00:19:00]` "interloop" \-\> ASR for "inner loop" `[unclear]`.

## 9\. Full Transcript

```
[00:00:00] i haven't written a single line of code myself in over a year now and it feels crazy to even say that because I've been an engineer my entire life in fact when I started my YouTube channel
[00:00:10] I was showing you line by line how to build AI agents but now I lean on AI coding assistants for every single part of my development process and the system that I've settled
[00:00:20] on for myself that's been working really well for half a year now is actually quite simple but very effective really it's just a collection of skills at its core
[00:00:30] and skills for your coding agents like Claude Code or Codeex it's just a reusable prompt it's a workflow to guide your coding agent through a certain process and so I
[00:00:40] just have a collection of processes here just as a bunch of skills that I've bundled up together and now I'm giving it to you and so in this video I want to show you all the skills that
[00:00:50] I have here that I use myself every single day how you can incorporate these yourself and take inspiration from them if you want because I also understand that you probably already have a
[00:01:00] set of skills you have your AI coding workflow already so it's not like I'm expecting you to ditch that and start using all of my skills even if you just want to pick a couple of the good ones or take some of
[00:01:10] the ideas that I talk about here and incorporate them from this definitely feel free to do so i mean it's so easy these days to just point your coding agent at a repo like this and say "Hey I like
[00:01:20] this or I want you to grab this skill." And then just bring it into what you already have and the most important thing for you to understand with all the skills that I have here is they're very minimalistic
[00:01:30] and plug-andplay and what I mean by that is you don't have to adopt all of them if you want to just take a couple or even just take a couple of ideas you can definitely do that unlike some
[00:01:40] other agentic coding frameworks that we have out there like maybe you've seen GitHub spec kit or gas town for example these are very impressive projects don't get me wrong but when you want to
[00:01:50] use Gastown or GitHub spec kit you basically have to adopt their entire process for AI coding like the entire software development life cycle is defined for you and
[00:02:00] usually that doesn't work the best unless you have nothing to start with right but like I said I'm assuming you already have somewhat of a process and so I'm giving you a library here to
[00:02:10] pick and choose what you want it's also extremely easy to take any one of these skills and customize it to your codebase or how you like to work and that's one of the big things we'll be covering here
[00:02:20] together and of course if you really are starting from ground zero you don't have a collection of skills right now you can certainly use everything here like this is a complete list of
[00:02:30] all of the skills that I use for my full development cycle that we're going to be covering together here and later in this video I'll also cover the validation first approach how we can let the model
[00:02:40] cook but still be confident in its outputs this honestly is the most important thing in the entire process that I have for you here and this really is a big focus of the Agentic coding
[00:02:50] course that I have in the Dynamis community where I also really go into depth for the full AI software development life cycle using all these skills so if you're interested in checking that out I will
[00:03:00] link to it in the description cool so with that let me show you how incredibly easy it is to install these skills and bring them into your own project and so we're going to be looking at the readme here in
[00:03:10] the repo which of course I will link to in the description a majority of you are using Claude Code so I do have this as a Claude Code marketplace plugin i'll talk about other coding
[00:03:20] agents in just a second here and so you copy this first command you go into your Cloud Code that's already up and running and you add my marketplace plugin and then while it's running I'll copy the second command
[00:03:30] right here to perform the actual installation so this one is done now I will install it there's a couple of options here generally I recommend just selecting the top one this will install the
[00:03:40] skills for you across any codebase you can also install it for just your current repository you have cloud code open in or you can install it for collaborators if you're working in a team so again typically
[00:03:50] you install the first one here there we go it just runs in a couple of seconds and so now if we do plugins we can see all of our different plugins that we have installed including Koh's
[00:04:00] AI skills and you can also see them if you run /skills there we go everything in the repository is immediately available to us and so now if I do you know /piv for example
[00:04:10] we can see all of the different loop commands that we'll be covering in more detail in a little bit here and then if you're using a coding agent other than cloud code it's almost as easy
[00:04:20] to install everything this is going to sound kind of cheesy but basically you just copy the URL to this repository you give it to your coding agent and say "Here's a collection of Cloud Code skills i want you
[00:04:30] to install it in this repo for this coding agent like Codeex or Pi or GitHub Copilot." And it's going to work it's going to take a couple of minutes i mean it's a little bit longer but it's still basically
[00:04:40] as easy to incorporate these skills for any coding agent all right so you have the skills installed let's talk about what you've gotten yourself into now I want to show you the full development process here and
[00:04:50] how each one of the skills play into it now we are going to stay pretty high level i would have a much longer video for you here if I was getting into the details of every single
[00:05:00] skill and actually running them and so let me know in the comments if there's any part of this process here that you want me to cover in more depth in another video i mean I pretty much could make a full video
[00:05:10] for every single skill not that they're complicated but there's just so many best practices that you can learn to really get the most out of your process and so right now I'm just going to show
[00:05:20] you what everything looks like when we bring it together how do I go from nothing to shipped code with my coding agents so my AI coding workflow consists of two loops this
[00:05:30] is the dead simple framework that makes it easier for me to build anything the outer loop is the highest level planning building your PRDS and spec documents and then the inner loop
[00:05:40] is where we are writing the code we take an individual ticket or issue and we're planning out the work with the coding agent we're having it write the code and then we are validating
[00:05:50] the code along with the coding agent doing the same thing and so of course let's start with the outer loop here because this is how you begin any work the outer loop you're doing less because you're
[00:06:00] doing it once per ticket so for green field development if you're starting a project from scratch this is where you're outlining your MVP what is it that we have to build to get to that first proof of
[00:06:10] concept for our application and then for brownfield development if you're working on an existing codebase you're basically defining the larger feature or sets of features that you want for your next
[00:06:20] sprint right like what's that next evolution of my project and the very first skill that we use is the PRD skill because your PRD or your product requirements
[00:06:30] document is defining the what and the why for your next scope of work you're putting on the project manager hat to guide your coding agent through helping you establish what exactly are we building here
[00:06:40] what's the problem we're really trying to solve cuz you want to make sure that everything else that we have here in the development process is building something that we know is worth building that's what we're establishing
[00:06:50] here and so I'll show you what the skill looks like in the repo so if we take a look here we have ourclad skills repository folder and within this we have the plan
[00:07:00] create prd now I said that I'm not going to get into the weeds of every single skill but I at least want to show you this one so you have a couple of examples of how my skills typically work and so
[00:07:10] most of my skills have an argument there's something we specify here so when we go into cloud code and I do slash plan PRD and I can do tab to autocomplete you can see
[00:07:20] that we have the argument hints here so this is giving you an idea of what you can specify what is the input to this skill so it knows what to work with and so right here we can specify our
[00:07:30] product idea so this can be really at a high level like I want to build a finance tracker i don't know i'm just coming up with some random example here you don't have to be specific
[00:07:40] because as a part of this skill it's actually going to interview you it's going to ask a ton of questions to extract from you the important things that we need to define in a PRD
[00:07:50] like the user that we're targeting the hypothesis that we have to prove this thing is worth building the typical things that you would have in a PRD this skill teaches the agent
[00:08:00] here's what we need to extract from the user i.e you and then here's how we're going to format that in a PRD document the sponsor of today's video is Agora the infrastructure
[00:08:10] platform for building your voice AI agents they have their own realtime network with over 200 points of presence across the globe routing your audio and video around
[00:08:20] congestion and with it they've been powering the largest voice and video apps for a decade and that matters because building your voice agent is a lot more than just downloading an SDK
[00:08:30] you'll use one to stitch together your LLM texttospech and speech to text but then once you have the voice agent where do you deploy it and how do you deploy it in a way where it's truly scalable and
[00:08:40] fast enough to feel like it's delivering real conversations well with Agora not only do they give you the SDK to build the voice agent but they also give you the pipeline and the network underneath so
[00:08:50] you don't have to maintain and scale your voice agent and with the quick start in their docs you can get your own Agora voice agent up and running in less than 5 minutes one command to install give this prompt to your coding
[00:09:00] agent and then it builds this for you take a look hey Cole I'm your Agora voice agent ask me anything hey how's it going hello very very responsive
[00:09:10] like this is pretty good thanks i'm glad you think so now obviously their quick start is just a starting point but there's so much that you can configure within Agora
[00:09:20] you can connect to any model their engine also speaks to OpenAI compatible LLMs and so any agent that you've already built you can turn into an Agora voice agent you get
[00:09:30] your first 300 conversational AI minutes free and the only credentials you need to build your voice agent are your app ID and certificate and so if you've been hesitant to build a voice agent
[00:09:40] because you're not sure how to build deploy and scale them Agora is your solution i'll have a link to them in the description and just to show you an example really quick this is a PRD that I
[00:09:50] generated from that skill so we have the problem statement the evidence all the sections that we're telling the agent to create after it interviews us the important thing here is we're not describing at
[00:10:00] all how we're actually going to build these new features into the codebase we're sticking to the what and the why because we have a separate skill that defines our spec
[00:10:10] this is the how actually getting into the architecture for our implementation and it's very important to have this split here it's important because these really are two separate
[00:10:20] conversations you're going to have with your coding agent first you describe and figure out the what and the why then you plan out the architecture you get more into the technical implementation the how
[00:10:30] how are we going to build the next set of features and so I do recommend running these skills in separate conversations i'm not going to show this one right now because it is a very similar process
[00:10:40] to this one where the agent interviews you it goes off of a template to create the architecture document and now you have that as the second artifact going into creating the tickets
[00:10:50] and so each conversation produces a document that feeds into the last step of the outer loop because what we want to do now that we have the full scope of work planned out
[00:11:00] for our next epic we need to split it up into the bite-sized pieces of work so we're not overwhelming our agent with too big of an ask per conversation so really the
[00:11:10] responsibility of this skill is taking the two prior outputs and mapping dependencies figuring out what we can do in parallel really just setting the stage for all of the inner loops
[00:11:20] when we do the actual development and so I'll show you what this looks like now going into cloud code so the name of the skill for this step is piv slice epic right because we're taking the epic and
[00:11:30] we're splitting it into the bite-sized pieces of work and this accepts two arguments we have the spec or architecture document and the PRD so now it knows the what the why and the
[00:11:40] how so it can create all the dependencies and map them out and you can see here that we can also specify confluence pages if we want a lot of companies I work with they're not
[00:11:50] just storing their PRDs and spec documents locally they have it stored in Confluence so I wanted to make this skill really flexible doesn't really matter if you have it in Confluence
[00:12:00] or you have the PRD and markdown this skill is going to be able to pull it as long as it has you know the MCP server to reach out to wherever you're storing your documents and so you give the two
[00:12:10] paths or URLs here and then it's going to create all of the tickets for you to implement in your inner loop and you're going to be spending most of your time in the inner loop because remember
[00:12:20] we're just doing the outer loop once per epic these skills are very very important but you're going to be using the ones here a lot more because now you might even have dozens of tickets if
[00:12:30] you have a larger epic that you're working on so we're going to go through the pro process of planning implementing and validating for every single one of them so our slice skill
[00:12:40] it outputs a bunch of individual pieces of work those can be markdown documents GitHub issues Jira tickets it doesn't really matter the point is each one of these tickets is an input
[00:12:50] to an entire inner loop and so right here we're going to point the coding agent at that ticket and we're going to say this is what we want to implement i want you to explore the codebase and help
[00:13:00] me plan out this specific implementation so I generally start with a prime skill so I have this right here just prime codebase there's a couple different examples that I have here if you want to
[00:13:10] you know understand a specific part of your codebase like you know you're only working on the front end for example this prime codebase is the more general one where it's just going to explore the codebase
[00:13:20] potentially from the lens of the specific issue you want to give it like if you want to give it a Jira ticket or a markdown file for that next piece of work it'll explore the codebase as it
[00:13:30] relates to you know what you want to build next regardless the important thing here is that your coding agent it has its global rules but otherwise it's pretty stupid at the start of a conversation right so we're
[00:13:40] basically just doing a bunch of context loading here so after you run the prime skill then we get into this skill where we really plan out the work with the agent the important thing to understand for the plan skill
[00:13:50] here is we're going to do it in the same conversation where we just ran the prime i mean maybe I should have like a real conversation up to make this concrete but I think you get the idea right can you do SLP prime codebase or whatever
[00:14:00] and then after you explore the codebase we're going to use that as context to go into PIV plan implementation and here you can also specify the ticket you're working on if you
[00:14:10] didn't already specify that in the priming step because that is optional and so now we're going to plan this specific ticket and the process is actually quite similar to
[00:14:20] creating our PRD or spec document the agent is going to start by interviewing you asking you a bunch of questions to make sure you're on the same page for everything because the most dangerous thing
[00:14:30] here is if the coding agent is making assumptions for what you actually want to build or how you want to build it because LLMs will confidently make terrible assumptions
[00:14:40] that's why we need a full workflow here of the agent really asking you a bunch of things doing a lot of research in the codebase and then only then creating the plan file to go into
[00:14:50] implementation and yes it is worth spending a lot of time up front and I know we're not even writing a single line of code yet but this is what it takes to get reliable results with AI coding assistance
[00:15:00] make sure you're on the same page create the plan then you implement from that so here's what the output of the planning skill looks like unless you've customized things in the skill which we'll talk about that at the
[00:15:10] end of the video but the format for the plan is always the same that's one of the things that we specify in the planning skill is the template right like we always want to have the feature description
[00:15:20] and the user story this is what makes the skills reliable and repeatable because every single skill where there's an output document like this i have a template for the coding agent to follow
[00:15:30] and so we have our problem statement solution statement what's out of scope and the non-goals i mean you can change all these sections if you want but this works so well for me as guidance for the agent
[00:15:40] going into the implementation and because we're really getting into the weeds of a specific piece of work now we're even calling out things in the codebase like here is the context we want to reference the files
[00:15:50] that we have to touch the documentation that we want to read we even have a taskbytask implementation plan for the files we want to create and edit and then the most important
[00:16:00] part of the entire plan document here is the testing strategy this is what I want to focus on for a few minutes with you here it's what really makes my approach stand
[00:16:10] out over others it's the way that I have the coding agent define the validation strategy before we even write a single line of code and you can see it's pretty comprehensive here
[00:16:20] we have our unit tests integration tests the edge cases we want the agent to test we have all the specific commands that it's going to run for the linting and the type checking and the unit testing the integration testing
[00:16:30] the manual validation as well how can we drive the application as a user also would using tools like you know the agent browser so it can perform browser automation this is the most important
[00:16:40] part of the plan and let me explain to you why like the validation first strategy is just gets better and better as LLMs get more capable so I call it
[00:16:50] test-driven development but for agents if you're an engineer you know what that means otherwise don't worry essentially what we're doing here is before we write a single line of code we're going to plan how to test
[00:17:00] that code and this is important because it means that what we get back from the agent is never its first pass it's able to write and run all of the tests that we have defined in
[00:17:10] the plan so it can iterate on its own work we have to intervene a lot less we get back a lot less AI slop when it's able to do all of these tests and correct its own
[00:17:20] work and so every single thing that we're going to be building in this ticket like an endpoint or error handling we're specifying with the agent in the plan how are we going to
[00:17:30] test that thing and so I encourage you when you create these plans to look through it yourself make sure the validation looks good the documentation it's going to reference looks good because if this plan is good
[00:17:40] now you're being very specific about the end you're saying like here is what done looks like and here is how you can validate things to be confident in that and like I said this strategy
[00:17:50] is getting more and more powerful the more capable LLMs are getting boris Turney the creator of Claw Code he said this just last month he said "You want to describe the task you
[00:18:00] want to describe the guard rails and the exit criteria including the validation and then just let the model cook and come back in a little bit." I love that just let the model cook
[00:18:10] basically the mantra here is you want to be specific about the end like what exactly are you looking for what is the validation strategy and then you let the agent
[00:18:20] build the road to get there you don't have to be specific about the means that's why I say the validation strategy is the most important part for your plans these days because as long as the agent
[00:18:30] has the harness and the instructions to test and iterate on its own work it's going to get there because it builds the path it writes the code and it's able to adapt for anything that goes wrong
[00:18:40] as it is checking its own work and I love this because this helps us wrap our mind around where do we actually dedicate our time when we're going through the inner loop here the plan documents
[00:18:50] sometimes feel pretty overwhelming with all the context reference the files that we're going to create and edit but don't worry about that too much like of course it's still important to validate the entire plan but I'm giving you permission
[00:19:00] here to mostly just focus on the validation strategy and making sure the agent truly understands what you want to build because now what we're going to do just to finish off the interloop
[00:19:10] quickly here is we're going to take the plan document that we just created and we're going to send that into the implement skill and we're going to do this in a brand new conversation we're
[00:19:20] doing a split here just like we did with these two skills because the implementation work is very separate from planning your planning conversation
[00:19:30] is already probably very long we want to avoid context rot because large language models have a dumb zone where they get overwhelmed with information just like people do and since the plan document
[00:19:40] that we output here is really the only context we need to actually write the code we can just go into the implement skill in a new conversation right so I just do /piv
[00:19:50] and then the one argument here is the path to the plan so just rightclick in VS code copy the full path to the plan paste it in here and then send it off to the races
[00:20:00] that's all you have to do and then the implementation as it goes through the plan the agent is automatically going to go through the validation steps that we have in the plan as well and
[00:20:10] so really the validate step is kind of built right into the implementation you can run it as a separate thing i have a totally separate skill if you want to do more of like a one-off validation but
[00:20:20] usually you're doing these things at the same time and then when the agent says it's done you're just going to do your own code review and manual testing if you want typically especially if you're more technical I do recommend
[00:20:30] still checking the work of the agent just because you have the validation strategy specified up front does not mean that it's going to do a perfect job so do whatever validation you want
[00:20:40] right this is the review that you do yourself i have skills that go with this to help you perform the review and then you're going to end that ticket by opening up a poll request right so
[00:20:50] usually you're going to be using something like GitHub to manage your code bases so you have that proposal right here's the work that I did in the interloop for this ticket i'm proposing now to merge this into
[00:21:00] the main codebase and so once you do that right you perform the review on the pull request you deem it good you merge it then you're simply going to move on to the next ticket
[00:21:10] and you're going to do the inner loop again until you've knocked out everything that you've created as tickets in this skill and there you go that is the full workflow definitely a bit of a longer video than I
[00:21:20] was expecting but I wanted to really set you up for success here the full development process i know we didn't run any of these skills but you know how they fit together
[00:21:30] when you do them in new conversations or continue the same like we do with prime and plan and yeah you can definitely customize all of these skills to your liking every
[00:21:40] single one of these skills I try to make them as minimalistic as possible but there certainly are some opinions that I have here like what's the best structure for a PRD or a plan
[00:21:50] or how should the agent interview you and so if you want to edit any of these files it's actually quite easy typically what I would do is I would just go into a conversation with Claude here
[00:22:00] i would take the skill.md for PIV uh well let's do like plan implementation for example copy this go in here and I'll just say "Hey Claude I want to change XYZ
[00:22:10] about this skill right like I'm never handwriting these skills or making the tweaks by hand i'm always having the coding agent make these edits based on a basic description that I give and so if there's
[00:22:20] anything you don't like with these skills as you incorporate them you pick and choose from the library that I have for you here it's really easy to adjust it to whatever you need if you want to change the structure if you want to change
[00:22:30] the templates very easy to use your coding agent to do so and so with that I hope that you found all these skills quite helpful whether you're going to use all of them or just some of them and I'm going to keep adding on
[00:22:40] to this repository just kind of make it like the collection of all the skills I use for everything so mostly what's in the repo right now is the core skills for my SDLC but I got a lot more planned
[00:22:50] as well and so if you appreciate this video you're looking forward to more things on skills and AI coding I would really appreciate a like and a subscribe and with that I will see you in the next
```

