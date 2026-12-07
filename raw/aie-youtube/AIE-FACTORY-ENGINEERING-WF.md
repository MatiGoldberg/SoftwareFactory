---
id: "AIE-FACTORY-ENGINEERING-WF"
title: "Software Engineering Is Becoming Factory Engineering — Zach Lloyd, Warp"
speaker_org: "Zach Lloyd, Founder & CEO, Warp (former Principal Engineer leading Google Docs)"
date: "2026-09-27"
url: "https://www.youtube.com/watch?v=tUPPVhBBcoM"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "20:36"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1Qu5cOX2S_fkYSdrPHRHi3YdAb-szIHHFwdfnJOM2WmE"
---
# Software Engineering Is Becoming Factory Engineering — Zach Lloyd, Warp

## 1\. Header

- **Title:** Software Engineering Is Becoming Factory Engineering — Zach Lloyd, Warp  
- **Speaker:** Zach Lloyd, Founder & CEO, Warp (former Principal Engineer leading Google Docs)  
- **Upload Date:** 2026-09-27  
- **Length:** 20:36 (1,236 seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=tUPPVhBBcoM](https://www.youtube.com/watch?v=tUPPVhBBcoM)

## 2\. Summary

Zach Lloyd—who hasn't written a line of code in six months while still shipping frequently—argues that software engineering is transforming into "factory engineering" (or meta-engineering), where every serious project will run a software factory just as every project now runs CI/CD. He explains why Warp open-sourced after five years of closed development (reaching 60,000+ GitHub stars and 800,000+ active developers): as AI makes software cheap to build and trivial to clone, a great product alone is no longer a moat, making open ecosystems essential—and automation finally tames the open-source pain of noisy issues and sloppy PRs. Lloyd tours Warp's public factory (`build.warp.dev`) and breaks down the factory floor into inputs, triage, dual product/tech specs, cloud implementation, agent-first code review, UI computer-use verification plus CI/CD, and production monitoring that loops back into the top of the funnel. Underneath the floor sit a control plane, cloud sandboxes/harnesses, a persistent data plane, and self-improvement "skill loops" where observer agents refine skills whenever senior engineers correct agent output. In Q\&A, Lloyd advises teams to focus on product taste and tuning domain-specific skills rather than reinventing core factory infrastructure, and tells new grads to prioritize adaptability, critical thinking, and deep systems/architecture understanding.

## 3\. Mechanisms

- **Factory Loop / Graph:** Work flows from inputs (task tracker, Slack, terminal/IDE, monitoring) through triage, spec writing, implementation, review, verification, shipping, and monitoring, looping back to inputs.  
- **Triage Gate:** An agent inspects incoming issues; easy, unambiguous issues are implemented directly, while hard issues are routed to spec-driven development.  
- **Dual Spec Generation:** Agents write both a **product spec** (product invariants) and a **tech spec** (architecture and code shape), with humans stepping in to review specs before implementation.  
- **Cloud Implementation & Agent-First Review:** Coding agents run in cloud sandboxes to produce diffs; an agent performs initial code review to filter agentic slop before escalating to human review as a risk-management gate.  
- **Verification & Monitoring:** Combines CI/CD with computer-use verification (agents driving UI changes and capturing screenshots/videos) and post-ship monitoring (watching for crashes and usage) that feeds new issues back into the factory.  
- **Four-Layer Factory Architecture:**  
  1. **Inputs:** Sources of work entering the system.  
  2. **Control Plane:** Distributes and tracks work across the factory floor (e.g., Warp's public `build.warp.dev`).  
  3. **Execution Layer:** Cloud sandboxes, agent harnesses, and models.  
  4. **Data Plane:** Persistent memory layer so agents remember past actions and learn over time.  
- **Skill-Improvement Loops:** Observer agents monitor factory agents applying skills; when senior engineers correct an agent's output (e.g., a code review comment), the observer agent updates the skill for future runs.  
- **Open-Source Starter Repo:** Released an open-source GitHub starter repo (built on Warp's agent platform) demonstrating triage and spec-writing factory agents.

## 4\. Numbers

- **\[00:00:30\]** "over 20 years" — *"i've been an engineer now for over 20 years"*  
- **\[00:00:40\]** "last six months" — *"I haven't written a line of code in the last six months"*  
- **\[00:01:00\]** "a couple months ago" — *"we open sourced it a couple months ago"*  
- **\[00:01:10\]** "over 60,000 GitHub stars", "a couple hundred people contributing", "over 800,000 active developers" — *"over 60,000 GitHub stars we've had a couple hundred people contributing we have over 800,000 active developers who are using warp"*  
- **\[00:02:10\]** "next six months a year" — *"what's going to happen over the next six months a year"*  
- **\[00:02:31\]** "100%" — *"how many folks in here are building with agents every 100% makes sense"*  
- **\[00:02:50\]** "less than half" — *"how many folks are running agents in the cloud out of curiosity so that looks like less than half"*  
- **\[00:06:40\]** "five years" — *"it took Warp five years of building closed to sort of make the leap into building in the open"*  
- **\[00:08:50\]** "10 years ago" — *"CI/CD became just like oh of course you have that uh maybe I don't know when that happened 10 years ago"*

## 5\. Verbatim Quotes

- **\[00:01:30\]–\[00:01:40\]** *"the discipline of software engineering is going to become something more like factory engineering"*  
- **\[00:04:50\]–\[00:05:00\]** *"it's kind of like a protoactory done at scale it's not working perfectly but it is working"*  
- **\[00:05:20\]–\[00:05:30\]** *"it's very hard to build a software business if it's free to build software it's hard to capture the value especially if a competitor can clone"*  
- **\[00:08:40\]–\[00:08:50\]** *"every company every open source project will have at its core a software factory kind of like the way that CI/CD became"*  
- **\[00:11:00\]–\[00:11:10\]** *"I expect that people are a little bit tired of reviewing a gentic slop uh I would have an agent do code review first"*  
- **\[00:14:50\]–\[00:15:00\]** *"you're not just building the product but you're building the thing that builds the product"*  
- **\[00:15:30\]–\[00:15:40\]** *"everyone in here is going to code less but they're going to ship more"*  
- **\[00:19:40\]–\[00:19:50\]** *"if you have like a a factory that is like churning out shit that no one cares about it's like what's the point"*

## 6\. Failures and Limits

- **Proto-Factory Imperfection:** Warp's public factory (`build.warp.dev`) is "not working perfectly" yet (`[00:04:50]–[00:05:00]`).  
- **Build-vs-Buy Infrastructure Trap:** Building a simple factory is easy, but building scalable factory infrastructure from scratch distracts from a company's core product (`[00:12:20]–[00:12:30]`).  
- **Agentic Slop in Code Review:** Code review is "in many ways the most painful part" because humans get tired of reviewing agentic slop (`[00:11:00]–[00:11:10]`).  
- **Open-Source Maintainer Pain:** Open-source projects suffer from noisy issues, sloppy PRs, code review hell, and heavy verification burdens without automation (`[00:07:10]–[00:07:30]`).  
- **Dehumanizing Metaphor / Lack of Taste:** A factory churning out useless software has no value; human taste, product sense, and customer empathy cannot be automated (`[00:19:20]–[00:20:00]`).  
- **Hiring Misconception:** Lloyd notes there is misdirection around AI reducing hiring—Warp is hiring more than ever, specifically for adaptable, product-focused problem solvers (`[00:18:40]–[00:19:00]`).

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- testing  
- deployment/rollout  
- monitoring/incident  
- cost  
- org adoption  
- autonomy/trust

## 8\. Unclear / Auto-Caption Notes

- `[00:04:50]` "protoactory" — \[unclear\] auto-caption for **proto-factory**.  
- `[00:11:00]` "a gentic slop" — \[unclear\] auto-caption for **agentic slop**.  
- `[00:12:10]` "Adam" — \[unclear\] speaker from Uber mentioned in passing (full name/context not given).

## 9\. Full Transcript

```
[00:00:13] okay hello everyone uh I'm excited to be here uh my name is Zach Lloyd um today I'm going to be talking about
[00:00:20] self-improving software factories the new open-source model and basically what I think is happening to development a little bit about me just to begin
[00:00:30] so I am a former uh principal engineer from Google used to lead engineering on the Google Doc Suite i've been an engineer now for over 20 years
[00:00:40] long time i am still uh shipping frequently but I haven't written a line of code in the last six months uh and I'm the founder of a company called Warp
[00:00:50] uh Warp if you're not familiar is a open-source agentic development environment uh you may know us as a terminal that is how the company started we're basically
[00:01:00] a terminal that has agents built in uh we open sourced it a couple months ago and I'm going to talk a little bit about that experience and the motivation for it it's popular
[00:01:10] open source project over 60,000 GitHub stars we've had a couple hundred people contributing we have over 800,000 active developers who are using warp and
[00:01:20] increasingly we are focused not just on the terminal aspect and the interactive aspect of development but more so on how do you automate development
[00:01:30] i'm going to talk mostly about that so the thesis that I have uh is that the discipline of software engineering is
[00:01:40] going to become something more like factory engineering and I'll explain what I mean by this in a minute but just keep that in mind that's that's what I think is going to happen um
[00:01:50] if you look at development over the past couple years it's I mean it's crazy how it's changed we've gone from a world of chat
[00:02:00] and AI autocomplete cursor co-pilot to the phase that we're in now which I consider to be mostly interactive agents so you're sort of sitting
[00:02:10] at your computer and you are telling cloud code to do something you're telling warp to do something and I believe what's going to happen over the next six months a year
[00:02:20] hard to predict the pace is that we're going to move much more towards a world of automation but before I get into that just quick show of hands how many folks in here are building with agents
[00:02:31] every 100% makes sense uh how many how many folks are building typically with multiple agents at one time
[00:02:40] so again almost everyone how many people are running an agent right now i'm not offended i would okay that's totally cool i would be doing it too uh how many folks are running agents
[00:02:50] in the cloud out of curiosity so that looks like less than half but still significant uh and how many folks
[00:03:00] have have set up a system internally to automate the whole software development life cycle so everything from like triaging specking implementing reviewing
[00:03:11] so I see some hands so some people are doing this so this is what's going to happen uh every project of significant
[00:03:20] size I believe is going to have something like this um and it's going to look kind of like this big loop and everyone is talking about loops there's nothing that complicated
[00:03:30] about loops this loop says a cloud software factory this loop could literally just say like the software development life cycle it's the same thing um but just to go through this loop it's
[00:03:40] like ideas are going to come in at the top agents are going to do triage if something is complicated they will write a spec uh these little blue boxes are where humans step
[00:03:50] in humans will review the spec uh agents will do the implementation a human and agent will review the code agents will verify human will review the product you ship
[00:04:00] and then you monitor and round you go uh and this is what software development for better or worse I think is going to end up looking like so I repeat the thesis which is that if
[00:04:10] this is what software engineering is going to look like um software engineers are going to be the ones who end up building and managing these factories
[00:04:20] now I promised at the beginning and I put in the title of the talk that I was going to talk about open source and so I want to do that for a few minutes i'm going to take a quick digression um I
[00:04:30] bring up open source because one of the main reasons that Warp opens sourced was to build uh build a public factory um and so this is a picture
[00:04:40] of this website we've built called build.warp.dev which shows all of the issues that are flowing through our system and what state they're in
[00:04:50] what agents are working on them what contributors are working on them and it's kind of like a protoactory done at scale it's not working perfectly but it
[00:05:00] is working and one of the reasons we open sourced was to try to build this um just in general I think it's interesting to talk about open source in
[00:05:10] the time of agentic development this is a really stupid graph but it's like it just it you get it it's like it's becoming much cheaper to build software
[00:05:20] um a correlary of that is that it's becoming trivial to clone software and so if you are in the software
[00:05:30] business and I don't know how many folks in this room are in the software business per se but it's very hard to build a software business if it's free to build software it's hard to capture the value
[00:05:40] especially if a competitor can clone and so my big takeaway or big tip for everyone in here is that the first thing you should do is patent your code i'm
[00:05:50] kidding don't This is a complete joke don't don't don't do this uh my my first tip is obviously you need to have a great product
[00:06:00] uh this has always been the case um but I would say a great product probably was never enough but even now more than ever if you think that you're
[00:06:10] going to build a great software business just by building and shipping a great product you're probably not going to succeed uh you need advantages beyond the product and so those advantages
[00:06:20] could look like distribution ecosystem it could be that you have a great brand or a data moat you might have capital um but if you're a startup
[00:06:30] again I'm coming from the startup world here you just don't have these advantages and so you you still want to break through uh and one of the ways that I suggest
[00:06:40] doing this is by building in the open and so to be clear it took Warp five years of building closed to sort of make the leap into building in the open and
[00:06:50] I'll explain why but if you build in the open um it helps build your ecosystem it it can take you from being like hated on hacker news to like tolerated uh
[00:07:00] it can burnish your brand it creates community and so there's all these advantages to it uh and some of the things that I think have traditionally been a pain
[00:07:10] um can now be managed and so like the traditional you know pain of open source might be something like you get a lot of noisy issues you get sloppy
[00:07:20] PRs you can end up in code review hell you can end up having to spend a lot of time verifying changes and so the solution it's
[00:07:30] a kind of a long-winded way of getting to this for open source or at least for Warp in the case of open source the thing that made us finally decide to do this was that we built a whole set
[00:07:40] of automations really a software factory around managing the open-source project and so like I said this is what I think the future is going to look like
[00:07:50] i'm going to drill into it a bit just to get a little bit more technical for folks who want to try to build something like this for their own projects so what are the components of an
[00:08:00] effective software factory uh it's really not that complicated to start or at a high level you need a set of automations you need a way of providing
[00:08:10] context and skills you need a way of bringing humans in at the correct time so sort of like when things get stuck on the factory and
[00:08:20] then a really important thing is you need some set of self-improvement capabilities so think of this as loops and if you do this right uh in the open source world you can get
[00:08:30] a you know world where agents are helping contributors contribute they're helping maintainers maintain and I want to emphasize there's nothing special about open source here
[00:08:40] i think every sizable project can benefit from this approach and I I predict that every every company every open source project will have
[00:08:50] at its core a software factory kind of like the way that CI/CD became just like oh of course you have that uh maybe I don't know when that happened 10 years ago
[00:09:00] let's tour the t uh the factory floor for a second here so you're not going to look at this this is too much uh the the point of this slide is not to have you read the workflow
[00:09:10] it's that the factory floor is basically a graph um of steps where you are defining like okay how does software get built
[00:09:20] for my product and it looks pretty similar for every product things come in they flow through um they get stuck at certain points um and you
[00:09:30] know broadly speaking just to back out a second so there's the inputs the inputs are really ideas um the inputs could be coming from your team they could be coming from
[00:09:40] your users um the inputs themselves tend to come in through certain channels that you should think about as like your task tracker is an obvious one or
[00:09:51] Slack your teams like your communication channels they could come directly from like your terminal or IDE they could come from your monitoring systems but there's some
[00:10:00] set of inputs that bring work into the factory there's triage this is a really important step so again I boil it down to something very simple but like
[00:10:10] you want an agent that is looking at issues as they come in and just saying you know if this is easy and this is unambiguous just implement it and this
[00:10:20] is how you can actually get going with a factory if an issue is hard uh I recommend having uh an agent that produces specs folks in here using spec driven
[00:10:30] development show hands people follow this okay you can do this many different ways but I think it's very effective the way that uh we do it at Warp that I recommend is having
[00:10:40] an agent write what we call a product spec and a tech spec product spec describes the product invariance that you're building towards techsp spec describes the
[00:10:50] architecture and the shape of the code then you have an implementation agent this is basically a coding agent that runs somewhere in the cloud it makes
[00:11:00] a diff you can use all sorts of coding agents for this you have review this is in many ways the most painful part like I expect that people
[00:11:10] are a little bit tired of reviewing a gentic slop uh I would have an agent do code review first and then it becomes over time
[00:11:20] like a riskmanagement exercise of like when do you bring in humans to do code review but you want to have a step in here where humans can do it this is a very important step uh
[00:11:30] for certain types of apps the verification step so this would be things like computer use uh if you're building a a sort of UI having the computer actually use the code
[00:11:40] that the agent produced and producing videos and screenshots ci/cd still use it obviously uh and then monitoring so agents don't stop in your
[00:11:50] factory when code is shipped they should observe what's been shipped is it crashing is it being used and round and round you go because you take the output of
[00:12:00] this monitoring step and you feed it back into the top of the factory now you could try and build this and um I went to a talk earlier that my friend Adam gave where
[00:12:10] Uber has built an internal version of this um and it's pretty cool i would say for most you know most organizations it really depends where you
[00:12:20] are you'll be able to build a simple version of this easily but to build a thing that actually scales is probably like you should probably be focusing on your own product not
[00:12:30] building this infrastructure because there's a lot of stuff that you end up wanting you're not again not supposed to read this uh it's just a lot of stuff if you do build it um or if you buy it
[00:12:40] you'll end up with something that looks kind of like this which is um you're going to have a bunch of ways of getting work into your factory that's what's at the top here
[00:12:50] you're going to have a sort of control plane for figuring out how work gets distributed across your factory floor you're going to have the actual place where the work happens and so that's
[00:13:00] going to be cloud sandboxes it's going to be figuring out what agent to run so what's the harness what's the model and then finally I think this is a
[00:13:10] really important thing you're going to want to set up some kind of data plane that sits below your factory and so that's something that lets agents remember what they've done learn
[00:13:21] um improve over time the factory is not just like a product it's also a mindset and this brings me back to
[00:13:31] the thesis I had at the beginning you need to measure and improve so factory this is where the I don't know you can stretch this
[00:13:40] metaphor as far as you want but like you should be thinking of efficiency and so that means like how much software did you ship how much did it cost in terms of
[00:13:50] human time and token time and you're going to want to measure this and try to improve it over time a key part of this is creating loops
[00:14:00] so uh loops are again they sound complicated they're not that complicated loops are basically ways of uh having agents improve
[00:14:10] um by like observing what they're doing where they're failing um and so a common kind of loop that you're going to want to put in your factory is like a skill loop that
[00:14:20] means you're going to have your factory agents that are running skills and then you'll have observer agents that are seeing how those skills are being applied looking for issues and trying to improve the skills so for
[00:14:30] instance if you had a code review agent uh and it was leaving comments and a senior engine engineering or team was going and correcting those comments you'd want an observer agent that would
[00:14:40] look at that and basically uh improve the code review agent for the next run this is one thought just to leave folks with
[00:14:50] like what is where does this leave engineers um I think you're going to have to get into this mindset and I'm trying very hard to get our team into this mindset it's
[00:15:00] not always easy that you're not just building the product but you're building the thing that builds the product and that's like it's just
[00:15:10] different it's more like process engineering or manufacturing or something like that um and you could think like okay maybe that's a bummer like is that a bummer is
[00:15:20] that uh you know and it depends like it depends what joy you get out of software engineering if your joy is in writing the code I think you're everyone
[00:15:30] in here who is a software engineer is going to be writing less code but if your joy is in shipping product like it's never been a better time and this is actually where I find my joy
[00:15:40] it's like I like building and shipping the thing so everyone in here is going to code less but they're going to ship more and that's going to be a trade-off but if you approach
[00:15:50] it like you're a a factory engineer I think you can see like that there's still a really cool set of engineering challenges
[00:16:00] um you could almost think of it as like meta-engineering like how do you engineer your system of agents to be the best possible at engineering that I think is a very compelling and interesting set of challenges
[00:16:10] to solve so that's it um uh for folks who were interested uh this if you follow the link on this QR code I've set up
[00:16:20] um a open source GitHub repo where anyone who wants to try building their own factory agents can do it this uses Warps
[00:16:30] uh agent platform as part of it but you honestly you don't have to use it i'm not trying to like push into our product but this should give you a good sense of like okay if you want to set up uh an agent
[00:16:40] that does uh triage or an agent that does uh specw writing how do you actually do that how do you get from like the theory of uh working with a
[00:16:50] factory to actually putting it into practice um I don't know if we have the capability to do questions in here i saved a few minutes for questions if anyone has questions otherwise I
[00:17:00] will I will wrap up yes what you said you don't want to build this also build
[00:17:10] it's a great question so I said something that's almost contradictory I think um you should the way you should think of it is like you everyone's going to deploy some
[00:17:20] sort of factory but then the tuning of the factory the like are these the right skills for my domain is this factory building my product in the right way
[00:17:30] I still think there's a bunch of interesting engineering challenges And for some places you can build this but again I I think I think that the you should probably be focusing on building
[00:17:40] the core product for your company for the most part but there's a bunch of like tuning and like uh figuring out how to make the factory work for your product that matters that's a great question
[00:17:50] yes thank you so much so if you were a college student right now yes graduating and entering the workforce where would you spend time
[00:18:00] yeah so the the question in case people couldn't hear was like if I was a college student graduating and entering the workforce right now so I think that the most important skills in this
[00:18:10] new world are adaptability i think that that's critical thinking it's like this the speed at which you can learn i do think I don't know if you're a computer science
[00:18:20] student but I still think there's a ton of value in understanding like the underlying systems and architecture and being able to reason and understand the
[00:18:30] code understand the specs that agents are written sorry are writing so I I would focus on on those skills um and like I don't
[00:18:40] know we're hiring more people than we've ever hired there's a lot of kind of like misdirection around like you know people not being hired because of AI that's not the experience we've had so
[00:18:50] far and what I'm looking for are like really adaptable product focused thinkers who can like basically be great problem solving problem solvers
[00:19:00] uh even as the underlying technology changes yeah I think I have time for one more question yes
[00:19:12] what about the like so the question was what about the the product taste and like the how do you actually build something useful I think is probably
[00:19:20] the right like maybe the framing and like uh where do the ideas come from and so I think that um the problem with the factory metaphor even though I'm like leaning into
[00:19:30] it because I think that's like that there's something to it is that it can kind of sound like uh mechanizing or dehumanizing um and I still think underlying ing all of this
[00:19:40] the only thing that matters is like are you building something useful and if you have like a a factory that is like churning out shit that no one cares about it's like what's the point and I think
[00:19:50] that human taste human input human product sense um humans like guiding at those touch points where you can't automate stuff
[00:20:00] is absolutely like essential and like that's like what I do like I'm trying to figure out what what do customers want what do people want what's going to be valuable to them so I think that's an absolutely key
[00:20:10] point to it i think I'm at time so I I have to go i hope folks uh enjoyed this chat i'm really grateful for being invited to speak so thank you all very much
```

