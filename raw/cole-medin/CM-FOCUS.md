---
id: "CM-FOCUS"
title: "AI Makes Us WAY Faster but Fries Our Focus (Here's What I Do About It)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-10-22"
url: "https://www.youtube.com/watch?v=zj1TJlP7c9Y"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "16:21"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1ZXiU5Fp9JNR4jrXxxBd0thVcZM1zVD6eU5oymyQyEsQ"
---
# AI Makes Us WAY Faster but Fries Our Focus (Here's What I Do About It)

## 1\. Header

- **Title:** AI Makes Us WAY Faster but Fries Our Focus (Here's What I Do About It)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous)  
- **Upload Date:** 2026-10-22  
- **Length:** 16:21 (`981s`)  
- **Video URL:** [https\://www\.youtube.com/watch?v=zj1TJlP7c9Y](https://www.youtube.com/watch?v=zj1TJlP7c9Y)

## 2\. Summary

Cole Medin examines why AI coding agents make developers dramatically more productive yet leave them mentally exhausted—a phenomenon he quotes from a tweet by Tibo \[unclear\] as the "fried brain effect." Humans cannot parallelize cognitive bandwidth, so running multiple parallel agent sessions forces constant context switching, destroys deep flow states (like four-hour uninterrupted coding sessions), and creates guilt whenever waiting on an agent instead of starting another session. Cole argues we are "stuck in the in-between": LLMs and harnesses are capable enough to parallelize, but not autonomous enough to run without frequent babysitting, and every small improvement to a harness tempts users to spin up yet another session. Rather than giving up AI productivity, Cole invests time—even at the cost of short-term output—into building a more autonomous harness (his AI software factory) rather than relying on built-in `/goal` commands. In that model, he defines intent upfront in a primary session, lets the factory split tickets and run plan-implement-validate loops autonomously for a day or more, and batches human review/testing in staging. He predicts this in-between will ease as long-running agent harnesses mature and near-instant LLM inference (hundreds of tokens per second) lets builders stay in one primary orchestrator session. In a sponsored segment, he also shows how his second brain uses the **Revolut Business** API to spin up spend-capped, merchant-locked virtual cards with webhooks.

## 3\. Mechanisms

- **Parallel Session Context-Switching Loop (The Problem):** User starts multiple agent sessions, receives input notifications every few minutes, switches context, and feels guilty while waiting so they open even more sessions—preventing multi-hour flow state.  
- **Revolut Business Virtual Card Guardrails (Sponsor Mechanism):** Cole's second brain calls the Revolut Business API to issue a virtual card with card-level (not prompt-level) limits: a `$50` weekly spend limit, locked to software purchases, locked to the US, and expiring at month-end; any transaction fires a webhook to Cole's service for automated logging and alerts.  
- **Autonomous Software Factory (The Solution):** Instead of opening more interactive sessions or relying on generic `/goal` features (e.g., in Codex), Cole invests in custom harness engineering—codifying rules, skills, and a full plan-implement-validate loop—so he can have an agent "grill" him upfront to align on intent, split the release into issues, and run autonomously in the background for a day or multiple days, followed by batched review in a staging environment.  
- **Primary Orchestrator \+ Near-Instant Inference (Future Workflow):** Combining long-running background software factories with hardware/LLMs delivering hundreds of tokens per second so the user stays in one fast, conversational primary session for high-level planning and delegation, checking factory outputs roughly once a day.

## 4\. Numbers

- **100x more context switching / 5 years / 2 to 3 years:** `[00:00:40]` — `"he's probably context switching a hundred times more than he did 5 years ago and i would even say 2 to 3 years ago"`  
- **21st century:** `[00:01:30]` — `"the ability to focus is becoming the scarcest commodity of the 21st century"`  
- **4 hours straight (flow state coding):** `[00:02:10]` — `"jamming out as i code for 4 hours straight just super focused in that flow state"` (also `[00:15:10]`: `"jamming out to music for 4 hours as i code"`)  
- **10 times more (output & pressure):** `[00:03:00]` — `"if you can ship 10 times more you feel like you have to ship 10 times more every single day"`  
- **\$50 weekly spend limit (virtual card):** `[00:03:40]` — `"what it gets back is a virtual card with a $50 weekly spend limit"`  
- **\$60 (declined purchase test):** `[00:04:00]` — `"if my second brain uses this card to try to buy something for $60 it can't happen"`  
- **\$200 welcome bonus / \$0.01 minimum deposit (Revolut Business):** `[00:04:30]` — `"revolute business is giving you $200 when you open up an account with my link or with the qr code on screen and you add at least a scent"` \[unclear\]  
- **2 years ago:** `[00:07:00]` — `"i wouldn't go back to what i was doing 2 years ago"`  
- **Next year or two:** `[00:11:50]` — `"like this is going to become the standard in the next year or two for how everyone is building software"` (also `[00:14:40]`: `"in the next year or two even the next 6 months"`)  
- **Once a day (check-in cadence):** `[00:13:00]` — `"where we really only have to check in maybe like once a day"`  
- **Hundreds of tokens per second:** `[00:14:00]` — `"hardware that give us hundreds of tokens per second"`

## 5\. Verbatim Quotes

- `[00:00:30]` — `"ai was supposed to make us work less but i've never been this tired in my life"`  
- `[00:01:00]` — `"we got superpowers and somehow the pressure only went up"`  
- `[00:01:40]` — `"our cognitive bandwidth doesn't parallelize humans are not made to context switch as much as ai is forcing us to"`  
- `[00:03:00]` — `"there's almost this guilt that comes up when we're simply waiting for an agent to finish because we know there's something else that we can start in another conversation"`  
- `[00:03:30]` — `"having spending limits in your prompts is not good enough"`  
- `[00:05:20]` — `"llms and harnesses aren't capable enough for us to not babysit we have all these agent sessions running but we're constantly monitoring and providing input"`  
- `[00:07:40]` — `"sometimes i will procrastinate by playing chess cuz i just have that craving to focus on something for a little bit instead of just dictating to my agents all day"`  
- `[00:09:20]` — `"instead of just opening up more sessions in parallel we take a step back to think how we can make our harness more autonomous"`  
- `[00:10:50]` — `"i am not just talking about/goal built into something like codeex because that is not good enough we need more customization"`

## 6\. Failures and Limits

- **Prompt-based spending limits are insufficient:** Cole explicitly notes that putting spending limits in prompts/code cannot be trusted; hard card-level controls are required (`[00:03:30]–[00:04:10]`).  
- **Built-in `/goal` commands are insufficient:** Out-of-the-box autonomous modes like `/goal` in Codex fail and require heavy babysitting because they don't know the user's custom workflow or validation standards (`[00:10:50]–[00:11:20]`).  
- **Current autonomous tools are still limited:** Tools like Muse and Grokbot \[unclear\] show early multi-day autonomy, but are still pretty limited in what they can accomplish reliably (`[00:13:30]–[00:13:40]`).  
- **Short-term productivity trade-off:** Investing in harness engineering sacrifices immediate output compared to spinning up more parallel sessions (`[00:09:20]–[00:09:40]`).  
- **Risk of meta-context-switching:** Members of Cole's Dynamous community pointed out that even with autonomous factories, people might just start context-switching between multiple factories (`[00:15:20]–[00:15:40]`).  
- **Predictions unmeasured:** The timeline for near-instant inference and single-session orchestration (6 months to 2 years) is explicitly framed as speculation (`[00:14:40]–[00:15:00]`).

## 7\. Topics

- requirements/spec  
- implementation  
- testing  
- cost  
- autonomy/trust

## 8\. Unclear Items

- `[00:02:50]`: `tibo's` — likely X/Twitter user Tibo / Thibault.  
- `[00:03:10]`: `revolute business` — Revolut Business.  
- `[00:04:40]`: `at least a scent` — "at least a cent" (`$0.01`).  
- `[00:08:00]`: `lead chess` — Lichess.  
- `[00:10:50]`: `codeex` — Codex.  
- `[00:13:30]`: `muse and grockbot` — likely Manus / Grokbot or similar agentic tools \[unclear\].  
- `[00:15:20]`: `dynamus` — Dynamous.

## 9\. Full Transcript

```
[00:00:00] it's incredible how much we're able to accomplish with ai these days with my coding agents their harnesses and my second brain i have never been more productive in my life and the common sentiment
[00:00:10] seems to be everyone's feeling this way but there is a vague underlying problem we're all dealing with you're probably feeling this pain and so let's talk about this today and don't worry i won't leave you
[00:00:20] hanging we'll get into solutions as well now i've seen a lot of people word this well across x and linkedin and youtube but this tweet definitely takes the cake ai was supposed to make us work less but
[00:00:30] i've never been this tired in my life and he talks about how he's spinning up a lot of agents in parallel throughout the day and that forces him to jump from conversation to conversation and
[00:00:40] here's the kicker he's probably context switching a hundred times more than he did 5 years ago and i would even say 2 to 3 years ago and so by the end of the day my brain is fried
[00:00:50] completely toasted nothing left not even for the people that i love now he's got to be exaggerating for effect at least a little bit but this problem is real and maybe he's not even exaggerating
[00:01:00] he calls it the fried brain effect thought it was just me but almost every founder i talked to lately says the exact same thing we got superpowers and somehow the pressure only went up
[00:01:10] and i am feeling this pain there's a good chance you are as well and to put it quite simply the problem here is the context switching because we are dedicating very small amounts of attention at a time to each
[00:01:20] problem going between them constantly and it's killing our attention spans as well kyle cook on youtube he talked a lot about this recently he gave this quote from cal newport
[00:01:30] the ability to focus is becoming the scarcest commodity of the 21st century and the best part here is this quote is even before ai and so ai is just making this problem way worse
[00:01:40] and what it comes down to is our cognitive bandwidth doesn't parallelize humans are not made to context switch as much as ai is forcing us to or
[00:01:50] as much as we think ai is forcing us to we're going between these tasks constantly we're never dedicating a solid chunk of time to a problem and so we're never getting in
[00:02:00] that flow state where we're truly focused on anything now for me personally and i'm sure you can resonate with this as well even a couple of years ago i wasn't using coding agents i didn't have a second brain
[00:02:10] i was still doing deep focused work on tasks throughout my day and so something that i genuinely miss is turning the music on jamming out as i code for 4 hours straight
[00:02:20] just super focused in that flow state working on a problem and i just simply never do this anymore because at least to me it doesn't feel practical i need to make sure that i'm being as productive as possible
[00:02:30] with what ai is enabling me to do and so i'm working on my second brain and my youtube content maybe i'm recording a video for a chunk of the day and then going back to course planning but i'm never doing one
[00:02:40] thing for multiple hours because i send a request to my coding agent i have a bit of a conversation with it and then it goes and does some work and so then i switch over to the next agent to work on the next thing and so i constantly
[00:02:50] have many agents running in parallel because otherwise i feel like i'm not being as productive as i can be and this is exactly the problem that tibo's talking about in the tweet the pressure only went up because
[00:03:00] if you can ship 10 times more you feel like you have to ship 10 times more every single day there's almost this guilt that comes up when we're simply waiting for an agent to finish because we know
[00:03:10] there's something else that we can start in another conversation the sponsor of today's video is revolute business my second brain handles a good chunk of my business now but something
[00:03:20] that i've delayed adding for a while is allowing it to actually pay for some things for obvious reasons i'm not comfortable handing an ai agent my company card at least not without some
[00:03:30] very strict controls and no having spending limits in your prompts is not good enough so now my second brain opens its own card instead take a look at this this
[00:03:40] is a real api call to the revolute business api exactly what my second brain does internally it opens up a card and what it gets back is a virtual card with a $50
[00:03:50] weekly spend limit it's locked to purchasing software locked to the us and the card expires at the end of the month and those limits they're not in the code they're not in the prompts they're on the
[00:04:00] card itself this is the virtual card assigned to my second brain we're looking at it here in the revolute business app and so if my second brain uses this card to try to buy something for $60
[00:04:10] it can't happen there's no way it can work around the guardrails the card will decline guaranteed and whenever my second brain uses this card revolute business fires a web hook to my
[00:04:20] service and so it comes into my system so i can handle it as i need setting up alerts documenting it whatever it takes so i don't have to monitor my second brain or find out about the charges
[00:04:30] later and that's the piece that i was missing now i can give my agent a budget without giving it access to my entire account revolute business is giving you $200 when you open up an
[00:04:40] account with my link or with the qr code on screen and you add at least a scent i'll have a link to them in the description now tibo and everyone else they've already covered this problem so i want to share my perspective
[00:04:50] with you on this but i also want to cover something that i haven't really heard before how we're stuck in the in between and this is also going to get into the solution that we'll cover at the end of the video
[00:05:00] and so it's really interesting because before ai it was very easy for us to focus on just one thing for a very long period of time and still be considered ultra productive but now ultra
[00:05:10] productive means having as many agents running as we possibly can or at least that's what it feels like because yes there are certain pieces of work we can hand to agents to go through for the entire day but for the most
[00:05:20] part llms and harnesses aren't capable enough for us to not babysit we have all these agent sessions running but we're constantly monitoring and providing input and so that is what forces
[00:05:30] us to switch our context so much throughout our day but we're going to get to a point i mean naturally the capabilities of llms are going to evolve where we are for
[00:05:40] most tasks going to be able to let the agent just rip through it for the entire day and what that means is we have to babysit agents less if we can have an ai agent truly
[00:05:50] act as an employee where it can take autonomy for a full day for most things then this problem starts to go away and we can become quite focused on one thing throughout the day
[00:06:00] while we have our background agents ripping through stuff and so we're going to get there but we're definitely not there yet we're doing this babysitting and until we get to this point
[00:06:10] even as we make our harnesses more and more capable we just feel the need to spin up more and more agents i mean that temptation is always going to be there when you make your second brain or your harness or whatever just
[00:06:20] a bit more capable your agents are able to run a bit longer then instead of waiting you just want to add another session but that does lead to you context switching between more conversations throughout the day
[00:06:30] and so then your day starts to look like this this is the blue line before we had agents we're focusing on one problem or just a few problems throughout the day but now we get started
[00:06:40] we start a couple of conversations we have a couple things going in parallel and then we get that notification all right time for us to provide some input or keep the conversation going so we go back and that context
[00:06:50] switching that kills our focus and then we're waiting for the agents a little bit but we feel that guilt come on like okay we can't just be waiting here i know there's more i can do with another agent conversation and so we start that and
[00:07:00] then throughout the day we're watching supervising never focused on one thing and that's what leads us to being exhausted at the end of the day now i want to be clear here i wouldn't go back
[00:07:10] to what i was doing 2 years ago as much as it sounds nice i really enjoy the productivity boosts of ai like i'm able to accomplish so much in my business where i
[00:07:20] could never see myself going back as much as this is a problem that i want to work on a solution for and i hear this all the time we want a solution without going back to this because ai is here to stay
[00:07:30] that a productivity gains they make it worth it we're not going back it is an incredible thing but this also kind of sucks like i really don't like seeing what this does to my focus and i got to
[00:07:40] be honest sometimes my attention span and so a lot of times i will procrastinate context switching more it's kind of silly but sometimes i will procrastinate by playing chess
[00:07:50] cuz i just have that craving to focus on something for a little bit instead of just dictating to my agents all day who would have thought that chess would become my ultimate procrastination tool but
[00:08:00] here i am now i'm not doing it a ton but like yeah a few times each day i'm going to pop over to lead chess or chess.com and just play a couple of games it's really strange because it's just like how i want to go to the gym
[00:08:10] at the end of the day because i've been standing and sitting at my desk all day and not moving very much and so mapping that to this i crave these hobbies where i'm focusing deeply like reading a book or
[00:08:20] playing chess because i'm not focusing as much at work or at least i haven't been but i am working on solutions to this problem and so that's what i want to talk about here getting really practical
[00:08:30] like how can we invest our time so that this becomes less of an issue because we're going to get past this in between point let's talk about that now because obviously even though there are a lot of
[00:08:40] benefits to using ai in this way i don't want to sit idly by as these downsides partially shape how my role looks and so i'm not going to accept it and you don't have to either
[00:08:50] let's talk about how we can invest our time to ease the burden of this problem over time and so we already talked about how when we improve our system we make our coding agents more
[00:09:00] capable it tempts us to just add another session and so we can keep working that way we can just keep adding more and more things in parallel making it so that we're context switching between more and more conversations
[00:09:10] over time but there is an alternative now it takes a bit of investment and not being quite as productive now but it's going to lead to solving this problem eventually
[00:09:20] now really what this comes to is instead of just opening up more sessions in parallel we take a step back to think how we can make our harness more autonomous and so you are sacrificing
[00:09:30] short-term productivity by doing this because more sessions means more things directly outputting for your business here we're taking a step back and spending some time on the larger harness
[00:09:40] but it's going to pay dividends very very quickly cuz we're figuring out how can we make it so our agent works more like we work validates like we validate so we can trust it more and
[00:09:50] more to work on longer running tasks and so we get to the point where we truly have these background processes that we can just let go for maybe even the entire day and so we're still going to have
[00:10:00] decisions come back to us so we can approve things but it's going for longer and we're batching the decisions that we make and the babysitting that we do so that we do have to context switch
[00:10:10] less and we do that by working on our larger harness so i'm talking about our rules and our skills but even more importantly that larger workflow of having the agent plan implement and
[00:10:20] validate and go through that loop by itself on the larger tasks that we give it and so we define the intent up front with the agent we spend a lot of time having it grill us and figuring out how we
[00:10:30] can get on the same page for everything and then we let it just rip through everything and that's exactly what i'm building with my software factory i'm the reason i'm working on the software factory
[00:10:40] is because i'm trying as quickly as possible to get past this sort of awkward in between where i really do have my agents working quite autonomously on a lot of the work that i have for them
[00:10:50] now when i talk about these background processes i am not just talking about/goal built into something like codeex because that is not good enough we need more customization because you need to
[00:11:00] be thinking how do i have to babysit and monitor my sessions the work is very custom to you and so how we codify this sort of process into the larger harness is also
[00:11:10] very custom to you and so it's not enough to just do/goal and say that you've solved this entirely because you're going to have to babysit a lot at the end when it screws up because it doesn't know how you
[00:11:20] work and how you validate right like that's why i'm building the software factory for myself with a lot of things that i'm working on now now also you might not be interested in building the software factory yourself
[00:11:30] at all and i totally get that i understand that's not for everyone but if you are more of a builder at heart and you want the best results possible as soon as possible
[00:11:40] my call to action here is to build the software factory and understand how this kind of system works and i cover this in a full video on my channel that i'll link to right here where i go into like how i plan
[00:11:50] the larger release with my agent and then i have it autonomously split into issues and go through the loop with a whole manager agent overseeing everything like this is going to become the standard in the next year or two
[00:12:00] for how everyone is building software because we do all the planning up front and then we let it go for an entire day or even multiple days and we trust the process because we've engineered it
[00:12:10] custom to how we work specifically and so what we get at the end is a bunch of work that we can review in batch and test in some kind of staging environment it's a lot less context
[00:12:20] switching because everything in the middle is running autonomously and even if you don't want to build the factory yourself you're going to get to the point where there are solutions available to you to run it out of the
[00:12:30] box that make it very easy to customize to your work and so if you build the factory yourself like i'm doing we're going to get there faster so there's still very much a benefit here and it'll be even more custom
[00:12:40] but if you're less of a builder or you're more of a vibe coder and you just want to be using these coding agents as they are out of the box you'll still get there eventually and so if that's you if anything this video
[00:12:50] is just helping you understand like the awkward in between we're in now and where we're going to go and i still think that's quite valuable even if you're not going to action on this right away because we all
[00:13:00] are going to get to the point where we have this sort of primary session where we're doing the highle planning with our agents and then we have something like a software factory doing a lot of the heavy lifting behind the scenes
[00:13:10] where we really only have to check in maybe like once a day and that is going to solve the problem of contact switching at least as much as we possibly can and really the biggest thing that's going to solve our days
[00:13:20] looking like this constantly babysitting our agents is getting them to the point where they really act as trained employees the harness engineering is the training we're codifying how we work so
[00:13:30] the agent can just run for a day or multiple days and with tools like muse and grockbot we're starting to see that kind of autonomy but it's still pretty limited for the things it can truly
[00:13:40] accomplish reliably but we're already starting to see that right like the in between there's already light at the end of the tunnel here we're never going to go back to fully focusing for hours
[00:13:50] and hours just jamming out to music as we're coding but we are going to get to this sort of like we focus on one primary session at a time and another thing that's going to be really helpful for this is getting llms
[00:14:00] that have near instant responses because we're also starting to see this with llm and hardware that give us hundreds of tokens per second and so when we have near instant
[00:14:10] responses that's going to allow us to realistically live for the most part in this primary session where we're doing all of the high lever tasks for our business like the planning and validation around the
[00:14:20] things that we're building and so going back to this part of the diagram here we're not going to be tempted to kill our attention by switching to another conversation because that primary one we're going to be getting the responses
[00:14:30] fast enough where we can really just live here and then constantly be delegating things to these larger workflows that we just let run in the background and so this kind of becomes our orchestrator where we're doing our planning
[00:14:40] checking on the larger work once a day or whatever when we need to but we don't have to be going between all these different agent sessions now a lot of this is predictions for the future
[00:14:50] and so who knows what's really going to happen in the next year or two even the next 6 months but i'm just trying to share the awkward in between we're in now what i'm building towards with the software factory to solve
[00:15:00] it and then also things that i'm hoping for like near instant responses to make it so we can really live in one conversation and conversate one-on-one with an agent for a long period of
[00:15:10] time and i guess that's going to become the sort of new focused work and so i will forever miss jamming out to music for 4 hours as i code but at least we're not going to live in this in
[00:15:20] between forever now one last thing i want to mention here i brought up this idea to my dynamus community and a couple of really smart guys there said "cool this makes sense but what if we just start context switching
[00:15:30] between these different factories so we just kind of go to that next level of productivity and parallel work." and i got to say that might happen to some people like i don't have the answer to everything maybe we
[00:15:40] really are on this hamster wheel of ai forever but my main argument here is hopefully we will get to the point where no matter what we want to accomplish in our life or in our business
[00:15:50] we're able to delegate everything through that primary session that is what i'm working towards myself and so hopefully you found this enlightening just understanding where we're at right now with ai killing our focus
[00:16:00] and the light at the end of the tunnel we're not going to be here forever and these solutions are something i'm working on actively and so if you found this interesting it resonated with you
[00:16:10] you're curious about the software factory that i'm building come follow along i'm building all this in public and i would really appreciate a like and a subscribe and with that I will see you in the next video
```

