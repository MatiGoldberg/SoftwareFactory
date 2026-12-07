---
id: "CM-11-MORE-FIXES"
title: "11 More Tiny Coding Agent Fixes With A Stupid Amount Of Payoff (Learn These Now)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-11-10"
url: "https://www.youtube.com/watch?v=hMEQ4rdaOLw"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "24:39"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/18JBE3DUdv2PC0x-ZqK_Jmcg9jDcnr6iyYOwKIK1bmqw"
---
# 11 More Tiny Coding Agent Fixes With A Stupid Amount Of Payoff (Learn These Now)

## 1\. Header

- **Title:** 11 More Tiny Coding Agent Fixes With A Stupid Amount Of Payoff (Learn These Now)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous / independent AI engineer)  
- **Upload Date:** 2026-11-10  
- **Length:** 24:39

## 2\. Summary

Cole Medin presents 11 common coding agent frustrations and simple, high-leverage fixes that developers can implement directly in their "AI layer" (rules, skills, and hooks) through a collaborative conversation with their coding agent. Rather than relying on generic off-the-shelf frameworks, he argues that builders are now "engineers of the harness" who should tailor these fixes to their own codebases and workflows. The fixes span verification and quality (playing devil's advocate with a fresh reviewer skill, requiring concrete test evidence like CLI output and browser screenshots, and testing the app like a real user with browser automation), rule enforcement (converting "must never / must always" rules into deterministic hooks and pruning bloated `CLAUDE.md` / `AGENTS.md` files with his `ablate-ai-layer` skill), and session/scope discipline (using `handoff.md` to avoid context rot, defining which decisions require user approval in the planning skill, enforcing concise edits, gating subagent usage and models to avoid rate limits, scaling test depth to blast radius, and logging off-task tangents to `notice.md` or GitHub issues). Together, these lightweight adjustments solve roughly 90% of day-to-day coding agent issues.

## 3\. Mechanisms

- **AI Layer Architecture (Rules, Skills, Hooks):** Facts/conventions go in rules (`CLAUDE.md`, `AGENTS.md`), larger multi-step workflows go in skills, and deterministic must-always/must-never guardrails go in hooks (`[00:09:50]`–`[00:10:10]`).  
- **Co-Designing Fixes with the Agent:** Describe the annoyance to the coding agent, propose the pattern, have the agent locate where to put it in rules/skills/hooks, and review/approve the edit (`[00:03:30]`–`[00:04:40]`).  
- **Fix \#1 — Devil's Advocate / Fresh Reviewer Skill:** Ask the agent what gaps exist between the issue and implementation, or formalize a separate reviewer skill with fresh context to critique the build and send gaps back to the builder (`[00:02:00]`–`[00:03:10]`).  
- **Fix \#2 — Concrete Test Evidence & Pre-Planned Artifacts:** Require real command outputs and screenshots (e.g., via `agent-browser` CLI) attached to the PR body, and define required testing artifacts upfront in the planning skill (`[00:05:10]`–`[00:06:20]`).  
- **Fix \#3 — User-Flow Validation (`try-it` Skill):** Use browser automation to click through the live app and enter inputs like a real user after UI/user-facing changes, either inside the planning skill or as a dedicated `try-it` skill (`[00:06:50]`–`[00:08:20]`).  
- **Fix \#4 — Deterministic Hooks:** Convert "must never / must always / if-this-then-that" rules into programmatic hooks triggered on tool invocation or session start (e.g., blocking `.env` reads, protecting merged migrations, enforcing `bun` over `npm`/`node`) (`[00:08:30]`–`[00:10:50]`).  
- **Arcade MCP Runtime (Sponsor Segment):** One-time OAuth sign-in per app via a Claude Code plugin; Arcade stores/refreshes tokens (hidden from the model), enforces per-call authorization checks at runtime, and logs a full auditable history of every tool call (`[00:10:58]`–`[00:12:30]`).  
- **Fix \#5 — Rule Pruning (`ablate-ai-layer` Skill):** Periodically audit and delete unnecessary instructions from global rule files and test that performance does not regress (`[00:12:40]`–`[00:13:50]`).  
- **Fix \#6 — Session Handoffs (`handoff.md` / `/handoff`):** Keep each conversation scoped to one small task; when a session grows long or starts repeating mistakes, write a `handoff.md` summarizing what is done, stuck, and tried, then resume in a fresh session (`[00:14:50]`–`[00:15:40]`).  
- **Fix \#7 — Decision-Boundary Planning Skill:** Customize the planning skill to explicitly separate what the agent decides autonomously from high-leverage decisions (scope, UI design, product behavior) it must surface for user sign-off before implementation (`[00:16:00]`–`[00:17:20]`).  
- **Fix \#8 — Concise Implementation Rules:** Define what a "focused implementation" looks like in global rules or an `implement` skill to prevent unrequested refactors, extra files, and new abstractions (`[00:18:10]`–`[00:19:00]`).  
- **Fix \#9 — Explicit Subagent & Model Controls:** Override default subagent spawning in rules so subagents only launch when explicitly requested (with explicit counts/roles) and use smaller, cheaper models (`[00:19:20]`–`[00:21:00]`).  
- **Fix \#10 — Blast-Radius-Based Validation:** Have the planning skill assess the change's blast radius (light, normal, deep) upfront and match testing depth accordingly (`[00:21:20]`–`[00:22:40]`).  
- **Fix \#11 — Tangent Parking (`notice.md` / GitHub Issues):** Instruct the agent in rules to log unexpected issues it stumbles upon into `notice.md` or a GitHub issue for a later loop rather than fixing them mid-task (`[00:23:10]`–`[00:23:50]`).

## 4\. Numbers

- `[00:00:00]` — "at least get 90% of the way there" (also `[00:04:20]` "90% of the way", `[00:24:00]` "90% of the way there")  
- `[00:00:10]` — "The 11 biggest coding agent annoyances" (also `[00:23:55]`–`[00:24:00]` "all 11 problems")  
- `[00:05:10]` — "10 out of 10 unit tests pass"  
- `[00:11:50]` — "if I revoke access at midnight the 2 a.m job that runs is going to lose it on the very next call" (Arcade sponsor example)  
- `[00:19:30]` — "spinning up even dozens of them" (subagents in Claude Code)  
- `[00:19:40]` — "can cost hundreds of thousands even millions of tokens" (liberal subagent usage)  
- `[00:20:10]` — "spin up one sub agent to research the back end another front end or I want you to spin up four sub aents to research the web"

## 5\. Verbatim Quotes

- `[00:00:50]` "We are engineers of the harness Now setting our agents up for success working in our codebase"  
- `[00:05:10]` "When I say test evidence I don't just mean your coding agent saying that 10 out of 10 unit tests pass I'm talking about giving real commands and their output screenshots of the app"  
- `[00:07:10]` "Validation is one of the things that coding agents are the worst at even if you do it in a separate session"  
- `[00:08:40]` "hooks are very powerful because they're the only thing we build into our coding agent that gives us a guarantee Everything else is just natural language instructions for our agents"  
- `[00:09:50]` "So any kind of fact like a constraint or convention that goes in your rules Any kind of process that you want to enforce it goes as a hook And then any sorts of larger workflows you want to guide the agent through that goes in a skill"  
- `[00:14:20]` "This is called context rot or the dumb zone for LLMs"  
- `[00:15:50]` "coding agents are getting very capable now But that doesn't mean we can't be in the driver's seat we still have to be driving all the high lever decisions"  
- `[00:19:40]` "sub agents if you use them too liberally can cost hundreds of thousands even millions of tokens in your agent coding workflows if you're not careful"  
- `[00:23:30]` "if you specifically tell it to look for tangents just to add things for later your coding agent is going to find so many things that just become overwhelming"

## 6\. Failures and Limits

- **Not a 100% guarantee:** Cole notes these simple fixes are not a magic guarantee that issues will never happen, though they solve roughly 90% of the problem (`[00:00:40]`–`[00:00:50]`).  
- **Premature completion & appeasement:** Agents claim work is done when gaps remain, and when asked to critique themselves, they often produce an exhaustive list just to appease the user (`[00:01:50]`–`[00:02:40]`).  
- **Passing tests on broken apps:** Agents default to unit/integration tests that pass while the actual user-facing app is broken (`[00:06:30]`–`[00:07:20]`).  
- **Probabilistic rules & rule bloat:** Natural-language rules in `CLAUDE.md` or `AGENTS.md` can be ignored, and adding too many rules degrades performance (`[00:08:50]`–`[00:09:30]`, `[00:12:40]`–`[00:13:00]`).  
- **Context rot & error repetition:** Long conversations cause attention loss and make LLMs repeat earlier mistakes even after user corrections (`[00:14:10]`–`[00:14:40]`).  
- **Over-eager verbosity & scope creep:** Agents still default to verbose, sprawling changes (extra files, unrequested refactors) on small bug fixes (`[00:17:30]`–`[00:18:40]`).  
- **Runaway subagent token burn:** Features like dynamic workflows and agent teams in Claude Code spawn dozens of subagents and burn hundreds of thousands to millions of tokens (`[00:19:30]`–`[00:20:00]`).  
- **Over-testing small changes:** Without blast-radius guidance, agents play it safe and run heavy test suites for trivial edits (`[00:21:00]`–`[00:21:20]`).  
- **Tangent-hunting overload:** Explicitly instructing an agent to look for tangents to log creates an overwhelming flood of low-value issues (`[00:23:30]`–`[00:23:50]`).

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- testing  
- identity/security  
- cost  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:05:30]` `[unclear]` — Transcript reads "c-orker" (coworker).  
- `[00:09:10]`–`[00:10:40]` `[unclear]` — Transcript renders `.env` as "MV file" / "Eenv files", `npm` as "mpm", `CLAUDE.md` as "claw.md", `ablate-ai-layer` as "a blade AI layer", "OAuth" as "Oth", and "subagents" as "sub aents".

## 9\. Full Transcript

```
[00:00:00] ai coding it's a beautiful thing but you and I also both know that it comes with a lot of frustration But out of all the issues I've encountered myself and seen other people run into there's
[00:00:10] generally a pretty easy fix to at least get 90% of the way there And so that's what I want to cover with you in this video The 11 biggest coding agent annoyances and an easy fix
[00:00:20] for each one of them Now of course there are more elaborate solutions to some of these problems but my goal for you right now is to give you a lot of value really quickly I want to cover the simple solutions that
[00:00:30] have a stupid amount of payoff And so we'll go through each one of the problems a simple solution that I propose and then how you can work with your coding agent to actually implement that in your own AI
[00:00:40] layer So how we can make adjustments to our skills rules and hooks so that these issues are less likely to happen Not a guarantee that they'll all go away magically but we're going to solve the problem for
[00:00:50] the most part And the reason I want to help you make adjustments to your AI layer as I call it is because that's where our focus goes now as builders and engineers We are engineers of the
[00:01:00] harness Now setting our agents up for success working in our codebase I also want to show you for each problem here how to work with your coding agent to have it suggest changes and
[00:01:10] then you together make changes to your skills rules and hooks And this is important because it needs to be custom to you Everyone is building different things using different coding agents working
[00:01:20] with coding agents in different ways And so that's also why maybe not every single one of the problems here is going to apply to you Even if you just want to pick a few of these to implement right now that's
[00:01:30] going to be incredibly valuable And so also what I'll do is I'll have a chapter for each one of the tips identifying the problem So if this is something you're dealing with right now you can check it out and see the solution
[00:01:40] So I'm keeping this really organized for you and I'm going to go through every single one of the tips really quickly So if you just want to absorb everything and start implementing these solutions that's great as well All right so let's
[00:01:50] just get right into it Problem number one this is probably the most universal Your coding agent keeps saying it's done when it isn't It constantly hands you back work that it says is fully built and tested
[00:02:00] but you find holes in it right when you dive in The solution for this is pretty simple You want to play devil's advocate with your coding agent And there's a couple of different ways you can
[00:02:10] do this Now the easiest way to handle this is just to have the coding agent help you play devil's advocate within the same conversation So after it hands you back the implementation you can ask it something like "What would
[00:02:20] make this not actually work what are the gaps between what the issue asked for and what you did?" And this seems simple but it helps a lot Agents are good at identifying gaps when they're asked to
[00:02:30] do so Now a lot of times the list they give here is going to be quite exhaustive because they want to appease you and give you a lot of different things to consider And so it's not like you want to take all of this
[00:02:40] and start working on it but usually it'll pop up a couple of things where it kind of jumps out to you right away like "Oh yeah this is definitely something that I need to address." And the way that I like to formalize this is
[00:02:50] by creating a separate reviewer skill that I hand to a different agent so that it has a new set of eyes looking at something very critically trying to identify gaps and maybe even sending
[00:03:00] those back to the builder to address There are a lot of agent frameworks that implement this kind of process of having a separate reviewer There's a reason it is so popular but also I
[00:03:10] want you to understand this and implement it for yourself because exactly what you want to review and the gaps you want to identify is very accustomed to exactly what you're working on And you'll see this theme play out
[00:03:20] for a lot of the solutions I give you here where maybe it might be a part of the agent frameworks or harnesses that you already use but that's more implemented at a general level If you really want it to work optimally for you
[00:03:30] then you want to make these changes to your own skills rules and hooks And so exactly how you get to the solution for each one of the tips is always going to look like this And so you start by
[00:03:40] describing the problem So all right Claude all right codeex you keep telling me that things are done but then I find gaps when I go to look at it myself And from there you simply have a conversation with
[00:03:50] your coding agent figuring out what you could change in your skills rules any other part of your AI layer to address this problem You can also suggest something like the solution I'm presenting here Like
[00:04:00] I want you to create a separate agent that reviews with fresh context The same way I play devil's advocate So you figure out what you want to change and then your ask is to identify where we would implement
[00:04:10] this idea within our AI layer Like in this real example I gave it this problem and I said I want to create a new reviewer agent and it helped me build that So now in all my sessions going forward
[00:04:20] I can always use this to review after an implementation And that's really how easy it is to get 90% of the way fixing all the problems I show you in this video You simply describe the problem to your agent
[00:04:30] Maybe provide a suggestion like the suggestion I have for you here and then work with the agent to adjust your AI layer together making changes to the skills rules whatever that
[00:04:40] might be For this tip specifically generally you're going to be creating a new skill or editing your skills Cool Now the next problems are going to go faster now that you get the premise I promise
[00:04:50] So problem number two your coding agent never proves anything works Coding agents by default are just going to give you a summary of what was built and telling you that everything's working but not
[00:05:00] really giving you any kind of testing evidence And I find a lot of value in that because it allows me to review things faster when I have that evidence And it just generally gives me more confidence
[00:05:10] in my coding agents And when I say test evidence I don't just mean your coding agent saying that 10 out of 10 unit tests pass I'm talking about giving real commands and their output screenshots
[00:05:20] of the app This is one of my favorite things like for full stack application development It can use something like the agent browser CLI to test the application take real screenshots of
[00:05:30] the feature working that it just implemented and then attaching that to the pull request body I love doing that It feels like my coding agent is truly a c-orker when it's able to present the
[00:05:40] application as a user would Now like the previous problem the exact way we implement the solution of giving better testing evidence does depend on what you're building and your AI layer
[00:05:50] Usually though you're going to make changes to your rules when your agent isn't providing testing evidence the way that you want And so again we describe the problem You tell me things work without showing me for real
[00:06:00] We give some kind of suggestion like every claim should come with evidence Here's what we want our evidence to look like And then we have the conversation with our agent Where should this live in my rules or skills maybe
[00:06:10] even make an entirely new skill specifically to gather and provide evidence One more final food for thought here at least how I like to do it is within my planning skill I have the agent
[00:06:20] identify the testing artifacts it's going to collect or create and it does that before it even goes into the implementation So that way I can be confident like this is what it's going to create to show me the work once it's done
[00:06:30] Now on to problem number three and this is related to the last one The tests your coding agent writes pass but the application is still broken And this is related because
[00:06:40] when your coding agent isn't presenting enough testing artifacts like the last problem usually it's just not testing the application in the right way Period Coding agents default to
[00:06:50] not testing enough It seems like they're doing a lot but it's a whole lot of nothing That's really not proving out the application as you need The way you want your coding agent to prove your application
[00:07:00] is to test it how a user would And so like I showed in the previous example using some kind of browser automation tool to test the full stack application actually
[00:07:10] clicking through buttons and providing input instead of just doing unit tests and integration tests which coding agents will do a lot of that but it doesn't mean that it's enough Validation
[00:07:20] is one of the things that coding agents are the worst at even if you do it in a separate session That's why it's important to have this conversation describe the problem potentially suggest a fix
[00:07:30] work with the coding agent to figure out what to change in your AI layer So right here I say that the tests you write for yourself pass but then I open the app and it's just broken And that happens a lot And so
[00:07:40] I give a suggestion like let's do some more planning around the validation in our planning skill And so it agrees with me It gives some suggestions for what to change I sign off on it here
[00:07:50] And then it changes the file So now permanently going forward I have this improvement to my agent coding harness And to show you how different the solutions can be here here's an entirely separate
[00:08:00] conversation that I had for the same fix The tests you write for yourself all pass The app is still broken Same start but I want you to make a skill called try it After a change to anything
[00:08:10] a user can see open the real app with the agent browser CLI and test it the way a user would Same solution but it's very different Instead of adjusting our planning skill we're creating a
[00:08:20] whole new skill I just want to make the point here that it really is whatever works best for you and what you're working on Okay so problem number four your coding agent keeps ignoring your
[00:08:30] rules Now this problem goes handinhand with the next one when we talk about more rules leading to worse results But what I want to focus on here is the idea of turning some of our rules into guarantees
[00:08:40] through the use of hooks which is a feature that's in pretty much every single AI coding assistant Now hooks are very powerful because they're the only thing we build into our coding agent
[00:08:50] that gives us a guarantee Everything else is just natural language instructions for our agents It's like the things that we have in our rules and our skills It's probabilistic It's not a guarantee that our
[00:09:00] coding agent is going to follow everything there But with hooks we basically attach a bit of code to run with different events for our coding agent Like every single time it's about to invoke a tool
[00:09:10] every time we start a conversation we're running that little bit of code to perform some kind of check or implement some kind of guard rail Like for example blocking our coding agent from ever reading the
[00:09:20] secrets in ourv file Now something like this you could have in your rule file like in your global rules don't read the MV file but we all know that coding agents have
[00:09:30] a risk of ignoring that and so a hook guarantees it blocks the agent even if it tries to perform the action of reading this file and so for the sake of security with your coding agents
[00:09:40] and steering them hooks are so incredibly useful And so for anything in your rules that are a must never or a must always or a if this then do
[00:09:50] that Anything that takes that kind of shape you should move from your rules and turn it into a hook So any kind of fact like a constraint or convention that goes in your rules
[00:10:00] Any kind of process that you want to enforce it goes as a hook And then any sorts of larger workflows you want to guide the agent through that goes in a skill That's really how you know what goes in what part of
[00:10:10] the AI layer as I call it And like all the previous problems you simply have a conversation with your coding agent to solve it And so what I did for this example is I literally just told it I want you to go
[00:10:20] through my claw.md file and identify anything where it's a little workflow that I'm trying to enforce So we can extract it as a hook right anything where it's like when you're doing X
[00:10:30] never do Y or if this happens then do that And so it identified these things for me like I have a global rule line that says not to read Eenv files or a merge migration in
[00:10:40] this specific folder should never be edited or use bun not mpm or node all these things We can detect if the agent is trying to do this programmatically and block it and steer it in the
[00:10:50] right direction We can build hooks for every single one of these things So the agent identified it for me and now I can work with it to build these hooks and implement them for going forward The sponsor of today's
[00:11:00] video is Arcade the MCP runtime for AI agents The agents that save me the most time are the ones that run long tasks completely autonomously either on a schedule or overnight
[00:11:10] The problem is this is where Oth gets difficult because I'm not there to sign in for my agent when it needs access to something With Arcade I sign into each app upfront one time as
[00:11:20] myself They just launched a plugin which I'm using right here with Cloud Code that makes this one signin per app No Arcade API key and no gateway configuration Obviously
[00:11:30] here I'm already signed into all my platforms but if I wasn't it would give me the sign-in link for each and it would just take me a couple of minutes and Arcade stores and refreshes the tokens for
[00:11:40] me and the model never sees them But signing in once doesn't just give the agent a blank check while I'm gone Every single one of the calls like you can see here in this example longunning task
[00:11:50] gets checked the moment it's made So if I revoke access at midnight the 2 a.m job that runs is going to lose it on the very next call And if it needs something that I've never approved
[00:12:00] that action is not going to run until I say so And so the example that I have here is a simplified version of what I do to have my second brain help me plan my entire week overnight
[00:12:10] And so it goes for a very long time Another thing that we have in Arcade is we have a history of every single tool call that our agents made with these longunning tasks And so we can audit
[00:12:20] everything We have full observability So we can see every success every failure every block and why the action was blocked And we can see for every tool call who it ran as because
[00:12:30] it's using the sign-in that I gave it up front Arcade is free to get started No credit card required I'll have a link to them in the description Now another reason your coding agent might not be following
[00:12:40] all of your rules is because of problem number five You might simply have too many of them The more bloated your global rule file is like your claw.md or your agents.md the
[00:12:50] more likely it is that your agent is going to miss things And as large language models get more and more capable a lot of what we used to need in our global rule files are actually completely unnecessary So we
[00:13:00] can just make everything more token efficient and reliable by reducing the context we have here Now the big challenge here is figuring out what should we keep in our rules What should we actually delete
[00:13:10] and then other things that maybe we could turn into hooks like I covered in the last problem But I am not just going to leave you hanging here I have a skill to help you with this entire thing called a blade AI
[00:13:20] layer This guides your coding agent through helping you identify things you can remove from your global rule files and even helping you test to make sure that you're not
[00:13:30] losing any performance ablating those things So I would highly encourage you to try this skill out right now and you should definitely use this periodically because global rules naturally get bloated over time and we
[00:13:40] want to make sure we keep the context lean for our agents otherwise we are going to see worse results over time sometimes even with better LLMs It's really important to do this And so the skill that I have for
[00:13:50] you really walks through the same kind of thing of like we're describing the problem to the agent providing some suggestions through the skill I'm giving you and then we're having the agent walk through changes with us
[00:14:00] So problem number six your coding agent seems to get worse the further you go in a conversation This is the simplest problem with the simplest solution but I see a lot of people fall
[00:14:10] for this trap So I wanted to include this in the video cuz here's the thing Coding agents they suffer from attention loss Just like humans do the longer you go within
[00:14:20] a conversation with an agent the more it has to keep track of and pay attention to and so the worse it's going to perform This is called context rot or the dumb zone for LLMs I'm
[00:14:30] sure you've heard of at least one of those before Very very popular terms The other interesting tidbit is LLM are prediction machines And so if they made a lot of mistakes in a conversation already they're more
[00:14:40] likely to repeat those mistakes even if we already provided corrections Now that's less likely the better LLMs get but it's still a problem All of that being said even though it's
[00:14:50] tempting to keep a conversation going and going and going because we don't have to deal with starting a new session it is worth doing so very often Each conversation should be dedicated to a small individual
[00:15:00] task And if we do see a conversation going on for a long time and we still want to continue it what you want to do is create a sort of handoff document and then give that to a
[00:15:10] new conversation to pick things back up without all the bloat of the prior context window And so to give you the simplest example possible I'm here in a cloud code conversation that's starting to get really
[00:15:20] long and I notice it making some mistakes that it normally doesn't And so I say write a handoff to handoff.md what's done what's stuck and what you tried And so now it's going to create this
[00:15:30] comprehensive markdown document that I can give to a fresh session and tell it to just pick up the work Now obviously it's a good idea to formalize this into a skill like /handoff but I just wanted
[00:15:40] to show you how truly simple it can be So now moving on to problem number seven You feel like you're losing control And this one is so important to solve because yes coding
[00:15:50] agents are getting very capable now But that doesn't mean we can't be in the driver's seat we still have to be driving all the high lever decisions around what we're even building in the first place
[00:16:00] We have to communicate our intent even to the most capable LLMs And so if you feel like you're losing control and the agent is deciding things that we want to decide ourselves
[00:16:10] that means we have to make a change usually to our planning skill And it's a really tricky balance to strike here because we want the agent to decide things by itself sometimes and
[00:16:20] then there's other specific things we want it to ask us about like what's in scope the behavior of the product at a high level And exactly what is for the agent to decide and you to decide is entirely up to
[00:16:30] you and what you're building That's why we can't just take any planning skill off the shelf and use it as is Now you can always use those skills as a starting point but as you use them you're going to encounter issues where
[00:16:40] you wish it brought decisions to you or it's just giving you a bunch of junk that you want it to decide by itself And so either way it comes down to customizing your planning skill identifying
[00:16:50] things that we want it to decide for itself like what's the general shape of those decisions and then for the things that it has to ask us about we describe what that is like design around the UI
[00:17:00] or the product behavior we want to test whatever that might be And so when it creates the plan it's going to list those things out right like for this specific feature here are the decisions I'll
[00:17:10] make Here are the things I'll bring to you So you can validate that in the plan before you even go into the implementation And of course that's just my main suggestion You can do the usual describe the problem Suggest
[00:17:20] that like somehow you got to help me identify these are the things you're going to take care of yourself And then you figure out how you can make those changes to your planning skill or whatever it is All right Problem number
[00:17:30] eight Your coding agent takes any kind of small request from you and it always turns it into a massive change And this is especially common on more complex code bases where there's just a larger surface
[00:17:40] area for the agent to identify oh yeah I got to go and change this right here Even if it really doesn't have to I see this happen all of the time Even when I'm trying to just do a small
[00:17:50] bug fix for some reason it just spans out to like okay we got to touch the authentication here and the schema here and then we got to write the test here and then it's just way more than I even need to implement when really I want something super
[00:18:00] focused easy for it to test and for me to review And this problem simply stems from the fact that large language models by default are way too verbose You would think that they would have solved this
[00:18:10] already with the very capable LLM we have now but that's really not the case So we generally have to have some things within our rules like in our skills or directly in our global rules that speak
[00:18:20] to how we want it to be concise how we want it to be very direct in its implementations And so just describing this problem like when I ask for something small I keep getting back a big change
[00:18:30] and then working through the solution with it Usually you just need some small changes to your skills or your global rules I've seen all these things before New abstractions extra files refactors
[00:18:40] that I didn't ask for These are the annoying things So if you ever encounter this just tell that to the agent and identify where you could change things in your claw.md or maybe your
[00:18:50] implement skill There's a couple of different places you can adjust and that's really up to you and your agent to figure out And also there's usually a lot of opportunity for you to customize this to you and tell the agent what
[00:19:00] does concise look like for me when I say a focused implementation what does that look like for different parts of my codebase okay problem number nine You keep hitting your
[00:19:10] rate limits with your coding agent subscription with tools like Cloud Code or Codeex Out of all of the problems in this video this one probably has the most solutions There are a lot of different ways
[00:19:20] to manage your tokens efficiently but I want to focus on the solution right now that is the easiest for you to tackle and that is being very careful about how you are using sub aents
[00:19:30] A lot of coding agents especially cloud code default to using sub aents way too liberally spinning up even dozens of them I've seen before for context loading searching
[00:19:40] the web testing and implementation using a lot of background agents as well But sub agents if you use them too liberally can cost hundreds of thousands even millions of tokens in
[00:19:50] your agent coding workflows if you're not careful So we can't just go with the defaults here There's also a reason why tools like dynamic workflows and agent teams built into cloud
[00:20:00] code cost so many tokens cuz it's all around using a ton of sub aents and having them coordinate We have to be very deliberate with our sub agents We should be
[00:20:10] in control saying when we want to use them and how many we want to spin up Like I want you to spin up one sub agent to research the back end another front end or I want you to spin up four sub aents to
[00:20:20] research the web And you can also specify with custom sub aents or just telling your coding agent directly the specific model you want to use for each sub aent That's another
[00:20:30] big thing is we can use smaller models for sub agents because usually the tasks we have for them do not require as much reasoning capability and so we might use a lot of tokens still but at least
[00:20:40] they're a lot cheaper Now the solution here is pretty simple When you see sub aents eating at your usage and you should check on this once in a while You simply adjust your rule so that you specify when
[00:20:50] sub aents should be used or maybe making it so that sub aents are only ever used when you explicitly say so The level of control there is really up to you but just talk to your agent
[00:21:00] about how you can add those things to your rules Problem number 10 your coding agent spends forever testing even small changes The thing is large language models don't seem
[00:21:10] to have a good idea the blast radius of what it's building especially because it is so accustomed to the larger architecture of what you're building And so a lot of times LLMs like to play it safe
[00:21:20] and they'll default to doing very deep testing even for something that's actually quite basic and doesn't have a large blast radius at all But at the same time if you specifically ask an LLM to
[00:21:30] determine the blast radius and you let it load context around the codebase for that it does a really good job figuring out if it's a light blast radius if it's a normal implementation or something that
[00:21:40] does truly require deeper testing And so generally what I will do is within my planning skill I'll have the agent load context around that and establish
[00:21:50] the blast radius upfront So I can also validate that and I know the level of testing it's going to do before it even gets into the implementation And like all the other problems that I've been going over if you notice
[00:22:00] your agent testing way too much even for the small things just tell it that and have it work through the different parts of your AI layer to identify what you can make better It's just my core suggestion
[00:22:10] here is if you encounter this it's usually something you want to change within your planning skill Having some kind of section where you describe the validation levels so it knows to
[00:22:20] identify that and build that into the plan so you can also validate alongside it And going back to problem number three remember we also need to determine what the agent tests And so you want to combine three and
[00:22:30] 10 together Determine how much testing it does based on the complexity and blast radius And you determine what exactly it is testing Combine that together you my friend are
[00:22:40] set up for success All right now for our last problem Number 11 Your coding agent chases tangents and won't stay focused I have this happen a lot especially on larger code bases
[00:22:50] where I'm working on something very specific but it notices other problems in the codebase and it's tempted if you will to work on those things as well So it branches out to
[00:23:00] solving multiple problems And like we talked about earlier longer conversations where we're not as focused lead to worse results across the board So we want to avoid this
[00:23:10] at all costs But also sometimes these tangents are legitimately things that we want to address So we don't want to ignore them And so the simple solution here to strike a balance is
[00:23:20] to not just ignore the tangent when we find it but store it somewhere for later like a markdown document or maybe file it as a GitHub issue We'll address that in another build
[00:23:30] loop but for now we want to stay focused on our main objective Now the only thing I would say here is that if you specifically tell it to look for tangents just to add things for later your
[00:23:40] coding agent is going to find so many things that just become overwhelming and most of them are not worth addressing So I don't necessarily tell my agent to look for things to file as an issue or
[00:23:50] put in notice.md but just if it does find it we want something in our rules to tell it what to do with those tangents All right so with that we have covered all 11 problems and the simple
[00:24:00] solutions to get you 90% of the way there These are the things that I'd implement right away And then of course there are some of those more elaborate solutions like I said at the start of the video that I could also get into but that's
[00:24:10] just going to take more time and probably a dedicated video per solution And so if there are any of these problems here that you really resonate with and you want me to dive into deeper please let
[00:24:20] me know in the comments But for now go ahead and implement these simple things They are the simple solutions that have stupid payoff And so if you appreciated this video and you're looking forward to more things
[00:24:30] on AI coding and probably more tips like this I would really appreciate a like and a subscribe And with that I will see you in the next video
```

