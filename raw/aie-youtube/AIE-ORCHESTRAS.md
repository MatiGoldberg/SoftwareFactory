---
id: "AIE-ORCHESTRAS"
title: "Orchestras, Not Factories: How the Fastest Builders Work — Charlie Holtz, Conductor"
speaker_org: "Charlie Holtz (Co-founder and CEO, Conductor)"
date: "2026-09-27"
url: "https://www.youtube.com/watch?v=TRfzFJCJ7ZE"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "17:45"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1E74-0vVHpEfI24xZD9v4SihXPQyeHTbH9peM0Z7hbeU"
---
# Orchestras, Not Factories: How the Fastest Builders Work — Charlie Holtz, Conductor

## 1\. Header

- **Title:** Orchestras, Not Factories: How the Fastest Builders Work — Charlie Holtz, Conductor  
- **Speaker(s) & Organization:** Charlie Holtz (Co-founder and CEO, Conductor)  
- **Upload Date:** 2026-09-27  
- **Length:** 17:45 (`1065` seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=TRfzFJCJ7ZE](https://www.youtube.com/watch?v=TRfzFJCJ7ZE)

## 2\. Summary

Charlie Holtz, co-founder and CEO of Conductor, shares six principles observed from watching top builders use coding agents in parallel. First, builders should stay *near* the frontier by testing new tools and workflows immediately—which is how Conductor itself evolved out of cloning repos five times and discovering git worktrees—while avoiding the trap of over-optimizing generic workflows that labs will soon bake into default harnesses. Second, teams must designate "slop-free zones" such as database migrations, documentation, `CLAUDE.md`/`AGENTS.md` files, and skill files that always receive strict human review. Third, organizations should centralize Slack messages, bug reports, and meeting transcripts into a single queryable database (Conductor's internal "CIA" Postgres database) so agents have full organizational context. Fourth, agents should run as "free-range agents" in persistent cloud sandboxes rather than local laptop worktrees, enabling real-time team collaboration and mobile/API-triggered agent spawning. Finally, Holtz argues against the "software factory" metaphor, advocating instead for "orchestras" where humans remain at the creative center conducting teams of people and agents.

## 3\. Mechanisms

- **Conductor Desktop & Cloud Sandboxes:** Manages multiple coding agents (Claude Code, Codex, etc.) in one interface. Previously ran each task on a local git worktree; now runs tasks in persistent cloud sandboxes that continue executing after the user closes their laptop lid.  
- **"Don't Beat the Market" Heuristic:** Before investing engineering time in a custom agent workflow (e.g., Ralph loops), ask *"Why isn't this workflow the default?"* Only optimize when you have proprietary "alpha" about your users or codebase that models lack (e.g., Conductor's React Query optimizations for rendering long chat threads fast).  
- **Slop-Free Zones & CI Gates:** Critical paths—specifically database migration files—are gated in CI so any change requires human review. Slack messages, documentation, `CLAUDE.md`/`AGENTS.md`, and skill files are treated as human-crafted, high-leverage context loaded into every agent session.  
- **CIA (Conductor Internal Agent) / "Feed the Beast":** An internal agent that listens to every Slack message, Discord bug report, and recorded meeting, ingesting them into a centralized Postgres database. Coding agents are given a SQL tool to query this database for organizational context.  
- **Real-Time Collaborative Workspaces:** Cloud-backed workspaces allow teammates to see what others are working on, inspect diffs, and chat/leave review comments (e.g., *"can we actually use tabs not spaces"*) inside the shared agent workspace in real time.  
- **Conductor API & Mobile Spawning (OpenClaw):** Cloud sandboxes expose a Conductor API so external bots (demoed via an OpenClaw agent named "Lord Crandon" over Telegram/Slack) can programmatically create workspaces and kick off coding agents from a phone.

## 4\. Numbers

- `[00:02:40]` **5 repo clones:** *"we started cloning our repo five times"*  
- `[00:03:10]` **3 to 6 months behind:** *"You're you're always going to be three to six months behind if you do that"* (relying on social graph trickle-down instead of staying near the frontier)  
- `[00:05:40]` **30,000-line PRs:** *"I think a lot of people assume that we are pure token maxers and we are like ripping through like 30,000 line PRs"*  
- `[00:11:30]` **2 days of Fable \[unclear\]:** *"as we've seen this with the two days of Fable"*  
- `[00:15:50]` **10 years ago:** *"like we we we tried this like 10 years ago with the term feature uh feature factories"*

## 5\. Verbatim Quotes

- `[00:01:10]` *"Conductor is a desktop app for managing a team of coding agents all at the same time."*  
- `[00:03:50]` *"you should ask yourself why isn't this workflow the default"*  
- `[00:05:30]` *"a slot-free zone is a part of the codebase or a part of the app that requires really strict human review"*  
- `[00:06:00]` *"We've had to rewrite our whole app like a couple of times because we weren't careful about slot free zones"*  
- `[00:08:30]` *"it's really effective to just put everything in a database and then give your agent a SQL tool and let it handle uh uh handle the rest"*  
- `[00:10:20]` *"what's awesome about this is I can close my laptop and the agents are going to keep running"*  
- `[00:14:40]` *"orchestras not factories The whole like talk track today is about software factories and I honestly kind of hate the term"*  
- `[00:15:50]` *"I want my software to feel human and crafted Um I want to feel like a human at the center of it all"*

## 6\. Failures and Limits

- **Unprotected codebases / missing slop-free zones:** Conductor had to rewrite their entire app *"a couple of times"* (`[00:06:00]`) when they were not careful about enforcing human review on critical areas like migrations.  
- **Over-optimizing generic workflows ("midwit meming" \[unclear\]):** Spending time tuning trendy workflows (like Ralph loops) without proprietary alpha wastes effort because frontier labs bake universally useful workflows into default harnesses (`[00:03:30]`–`[00:04:30]`).  
- **Laptop-bound agents:** Agents confined to local laptops/worktrees stop when the lid closes and cannot easily collaborate across teammates (`[00:08:50]`–`[00:09:30]`).  
- **Live demo hiccup:** During the real-time collaboration demo, teammate Kaden's typing indicator stalled briefly before resuming (`[00:12:31]`–`[00:13:02]`).  
- **Feature factories precedent:** Holtz notes the industry already tried the "feature factories" metaphor \~10 years ago and *"it just doesn't work"* (`[00:15:50]`).

## 7\. Topics

- `design`  
- `implementation`  
- `code review`  
- `org adoption`  
- `autonomy/trust`

## 8\. Unclear

- `[00:02:10]` "Ultra Code" and "slashgo" — likely ASR transcription of specific coding agent tools/commands (e.g., Claude Code or `/go`).  
- `[00:03:30]` / `[00:05:10]` "midw meing" / "midw meme" — ASR for "midwit meming".  
- `[00:04:00]` "Ralph loops" — refers to Ralph Wiggum agent loops.  
- `[00:05:25]` "slot free zones" — ASR alternates between "slot free" and "slop-free" (intended meaning: "slop-free zones").  
- `[00:06:30]` "cloud MDs" — ASR for `CLAUDE.md` files.  
- `[00:11:30]` "two days of Fable" — unclear reference in ASR transcript.  
- `[00:13:30]` "open claw called Lord Crandon" — ASR for OpenClaw agent.  
- `[00:17:00]` "Stickfo" — acronym spoken at the end for the six principles.

## 9\. Full Transcript

```
[00:00:25] hello I was at a wedding this weekend and it
[00:00:30] was in New York and there were a bunch of trendy people there and uh I I told I was talking to someone who I'd never met before and uh I told him I was prepping for this presentation
[00:00:40] and he was like "Oh that's cool Like what's the conference about?" And I said it was about AI engineering And I could just see his eyes glaze over and he started like
[00:00:50] looking behind me to find the next person to talk to And I'm it's like so cool to actually be in a room full of people who actually want to hear about this stuff So I I'm very excited to be here
[00:01:00] Um I am the co-founder of Conductor Um has anyone here used Conductor okay Nice Nice Okay Cool So uh uh for those who
[00:01:10] don't know Conductor is a desktop app for managing a team of coding agents all at the same time So instead of having a bunch of terminal windows for your cloud codes or your codeexes or your
[00:01:20] uh whatever uh coding agent you have one interface to manage them all And one of the really cool things about building conductor has been that I've seen a lot of the best
[00:01:30] builders up close I've like watched their workflow I've seen how they work I've seen the things they do do and the things that they avoid doing And so I thought I would compile a bunch of the principles
[00:01:40] um that I've seen the best engineers use um and give them to you all Um so here's what conductor looks like Uh can you can you guys see this
[00:01:50] okay nice Okay so here's what conductor looks like Um and here are my principles for being the fastest builder in your organization
[00:02:00] So let's start with number one Stay near the frontier Staying near the frontier means you are always trying the latest things basically
[00:02:10] the day they come out Uh it means that when uh Ultra Code comes out you're trying it It means that when uh uh slashgo comes out
[00:02:20] you're giving it a go Um it's really important to stay near the frontier um for a few reasons Um if you are doing your own startup then staying near the frontier means that you will
[00:02:30] um come up with lots of new ideas for what you should actually be building Um and this literally happened to us We were building a totally different app called Chorus Um but we started using
[00:02:40] we were such power users of cloud code back in February of last year that we uh started building our whole workflow around cloud code and we started cloning our repo five times and then we discovered
[00:02:50] work trees and then bit by bit we had built conductor as an internal tool and we couldn't have figured that out if we uh weren't staying near the frontier And if you're not doing a startup
[00:03:00] you should be the person at your company who always knows what the latest uh the latest workflows are Um it used to be that you could just kind of like use your
[00:03:10] social graph and the information that was important about the best workflows to use would trickle down to you but things just like move way too fast now You're you're always going to be three to six months behind if you do that
[00:03:20] Um so it's a very important to stay near the frontier And there's an important word here near Um there is a danger if you are at the frontier
[00:03:30] Um you can you can do what uh I call midw meing where you're spending all of your time working on your workflow and not doing actual work And so internally we've come up with
[00:03:40] a heristic for this Um we call it don't beat the market Don't try and beat the market Um uh the concept here like the heristic you should use when
[00:03:50] you're trying to decide if you're near the frontier or at the frontier and uh too deep in into uh uh the latest trends is you should ask yourself why
[00:04:00] isn't this workflow the default So for example um when uh Ralph loops were becoming a big thing uh uh
[00:04:10] you should ask yourself like should I spend a ton of time optimizing my workflow to work with Ralph loops um because if Ralph loops work for everyone like if
[00:04:20] they are the default um then you probably should just wait for Anthropic or OpenAI or whatever to build the uh workflow into the into the default harness Um
[00:04:30] you could think of this as sort of like an efficient market hypothesis where um unless you have like real alpha uh you shouldn't be optimizing your workflow too much Um and
[00:04:40] what I mean by real alpha is like some kind of information about either your users or your codebase that the models might not know about So an example for us is
[00:04:50] we it's we have we're a chat app we have to render really long chats really quickly and performance is is important to us and so we need to spend a lot of time optimizing our React queries
[00:05:00] uh to uh render the chats quickly and we're willing to make sacrifices um in other parts of our codebase to make that happen Um so if you have some kind of alpha like
[00:05:10] some kind of information about the app you're building that the models might not know about then you should put time into the workflow Otherwise don't don't midw meme Don't don't be the person who has an amazing
[00:05:20] Emac setup but like doesn't actually get stuff done Okay Three create slot free zones So at Conductor we have this term
[00:05:30] we call a slot free zone And a slot-free zone is a part of the codebase or a part of the app that requires really strict human review
[00:05:40] Um and we're actually I think a little bit unusual in this way I think a lot of people assume that we are pure token maxers and we are like ripping through like 30,000 line PRs but we're actually
[00:05:50] not We're actually quite careful with certain parts of our codebase and then very loose with other parts of our codebase Um the reason this is important is because if you
[00:06:00] are not careful about your slot free zones your your code your codebase can get in a really tricky spot Um and this actually happened to us We we've had to rewrite our whole app
[00:06:10] like a couple of times because we weren't careful about slot free zones Um specifically we have a uh migrations file and uh in
[00:06:20] our CI uh any change to the migrations file requires the a uh a human to review it Um we also assume that anything written in Slack is slop free It's
[00:06:30] it's not written by the AI it's written by a human all of our docs um all our cloud MDs like all our skills we put a ton of time into making them good Um
[00:06:40] and this is also something I've seen with all the the the best builders up close like they put an unusual amount of time into the cloud MD or their skill files Um and I I think
[00:06:50] like another way that I've thought about this is like if you had a a new intern that was joining your company and you had the opportunity to like whisper something
[00:07:00] in their ear every time they started working like every day anytime they sat down you could like whisper something in their ear you would probably put a lot of thought into like what it is that you're whispering in their ear
[00:07:10] And this is what the cloud MD or agents uh MD is It's like information that gets loaded into the agents context every time they start working Um and so you probably want to put a lot of thought into
[00:07:20] uh into those Um okay Four feed the beast Uh at Conductor we have a
[00:07:30] uh internal tool we call the conductor internal agent Um and it is uh we also also known as the CIA And the CIA
[00:07:40] is basically like the the uh centralized database of everything that's happening in the organization So anytime a new Slack message gets sent the CIA picks
[00:07:50] it up The CIA agent will see that a new message is sent in Slack It will pick it up and it will save it to a Postgress uh uh table Anytime a user has a bug request in Discord the same thing
[00:08:00] happens Anytime we have a meeting we are recording it uh and it goes into the CIA Um we call this feed the beast because you you want to for your agents
[00:08:10] to be effective uh in your company you want them to have as much information and as much context as they can have about the way you guys specifically work And the best way to
[00:08:20] do that is by having a centralized place for all the information to go Uh I think this this tweet sums it up pretty well uh uh it's
[00:08:30] really effective to just put everything in a database and then give your agent a SQL tool and let it handle uh uh handle the rest
[00:08:40] Okay next is free range agents Give your agents a lot of space to play Give them
[00:08:50] give them a sandbox where they that won't get killed where they can explore your codebase where they can work on really hard tasks where they can they know that they're not going to get shut down
[00:09:00] when you close your laptop lid Uh give them give them opportunities to create more of themselves Um give them ways uh to collaborate with other
[00:09:10] agents and other humans Um I think what's really interesting about freerange agents and like this this concept and why this is important is the models
[00:09:20] are getting better and they are able to run for much longer and they're going to be many more of them And so if they are confined to your laptop then the they're
[00:09:30] not going to be nearly as effective as uh as if they are free roaming Um the other thing that's important here is that once you give them a a sandbox to play in that
[00:09:40] isn't confined to your laptop there's a bunch of really cool stuff that you can build on top Um and we have built some of those things into Conductor and I uh I'll give you a quick glimpse into
[00:09:50] into some of those cool things So this is conductor I'm going to make it a bit bigger
[00:10:00] Um and this is actually a new version of Conductor that is uh coming out this week and it is centered around collaboration in the cloud
[00:10:10] And so the the import the thing I said was you need a spa a sandbox for agents to play You need a freerange agent And so you'll notice that each workspace has a little cloud icon at the
[00:10:20] top and I can click it and get information about the sandbox that the agent is running in Um and what's what's awesome about this is I can close my laptop and the agents are going to keep running
[00:10:30] Up up up until basically this week every uh every task in conductor was built on a git work tree but now they're in a cloud sandbox They are free range agents But what's also really
[00:10:40] cool um that you can that we have built on top of uh cloud is collaboration So you'll see here I'll make this even bigger That's
[00:10:50] me and here are lists of the things that I am working on And you can see that I'm in the conductor or if I scroll down I can see what Kaden's
[00:11:00] working on I can see what Lewis is working on I can see what Tywin is working on And I can I can I can see that I can see Jackson's face pop up there I can click in
[00:11:10] and see what he's working on in real time Um and I think collaboration is the the one one of the most important new concepts uh in these tools
[00:11:20] that no one is really talking about right now Um collaboration is important because not only as not only is it true that all great things are built with teams of people
[00:11:30] like they're not built by individuals They're built by teams Um but also as the models get better um as we've seen this with the two days of Fable you can get a lot more ambitious with the kinds
[00:11:40] of things you're building And if you're getting more ambitious you're going to need more people and more agents to work on those things So I'm going to go into an a workspace that Kaden is
[00:11:50] working on uh this one And I'm gonna say um I can review the changes that he's made Um I'll make this a little smaller
[00:12:00] And this looks fine but I'm just going to say uh can we actually use tabs not spaces
[00:12:11] and Cadence should be able to see that message happen in real time And he can actually chat in the workspace as well So we can see here
[00:12:20] that he's typing So I see Ken is typing Let's see what he says
[00:12:31] Seems like he's typing a lot Okay maybe he stopped typing
[00:12:45] I'll give him a second to take a look at it So the point is we can now have collaborative workspaces
[00:12:50] that are shared in real time with people on our team Um okay he's typing again
[00:13:02] Okay come back The agents have escaped All right so I'm really excited about this and we're rolling this out to all Conductor
[00:13:10] users this week Um I think I think collaboration is going to be one of the most important uh one of the most important new interface changes uh this year Um the other really cool thing
[00:13:20] about cloud is that um and giving the agents the free range sandbox is that we can give the agents APIs to spawn themselves So I have here a
[00:13:30] uh I'll bring up my open claw Uh this is my open claw called Lord Crandon And you can see that it has I don't know h how
[00:13:40] well you can see this text but it has access to a conductor API And so from my phone or from my telegram or from really or from Slack or wherever I am I can say
[00:13:50] hi can you create a new workspace for me that makes uh yeah makes all the buttons blue
[00:14:00] And so I'll I'll text that to Lord Crandon And Lord Crandon has access to the conductor API and so it can kick off work itself Um so let's see what
[00:14:10] it does here Okay So it just created the workspace The agent is on it and then I can
[00:14:20] go into my conductor whe I'm out and about but it's still setting up the workspace and uh it will do work for me while I am gone So I'm pretty
[00:14:30] excited about all the uh all the cool things you can build on top of of uh freerange agents Okay
[00:14:40] the final principle that I want to talk about today um and the title of this talk is orchestras not factories The whole like talk track today is
[00:14:50] about software factories and I honestly kind of hate the term I think it's the wrong way of thinking about these new tools that are emerging
[00:15:00] I think like when I think of a factory I think of automation and I think of uh like there's a lot of amazing things about automation and like it makes our lives
[00:15:10] more efficient and we can like create more of everything But the I don't want the future to be built around factories I want the future to I want to feel
[00:15:20] like a human I want to like be in the flow I want to be like in front of an orchestra like waving my baton and and like I wave it this way and this this team of agents starts
[00:15:30] working and then this intermingling of humans and agents starts working as I go here and I when I want to I can zoom in on the details but most of the time I can zoom out and I don't think the future
[00:15:40] should be we are like managing swarms of agents and we are like factory line managers like pushing buttons getting the agents to like pump out the next feature
[00:15:50] like we we we tried this like 10 years ago with the term feature uh feature factories and it just doesn't work Like I want my software to feel human and crafted Um
[00:16:00] I want to feel like a human at the center of it all And I think because we're all building these tools we actually have a responsibility to make the tools um great for humans I think it's
[00:16:10] really important to like use the words that make us feel excited and like feel uh feel capable and feel uh like we're in the flow and having fun And so I
[00:16:20] don't think the future is uh is is something like this I don't want to be I don't want to be in in my dark factory Um I don't want to be a line manager I want to
[00:16:30] feel like this I want to be in the flow I want to be having fun I want to be crafting things I want to feel like I'm Steve Jobs designing the Mac with a team of amazing
[00:16:40] humans and AI agents all in the same place Like I want to feel like I'm in an orchestra So here are my principles for uh for being the best
[00:16:50] builder in your organization Uh stay near the frontier Don't try and beat the market Create slot free zones Feed the beast Free range agents
[00:17:00] And think about orchestras not factories Came up with this handy acronym for for remembering it Stickfo All right So thanks thanks
[00:17:10] a ton for uh for having me I'll be around Feel free to ask questions and uh I'll see you on the internet
```

