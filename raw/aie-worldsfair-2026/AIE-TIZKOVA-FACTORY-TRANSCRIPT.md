---
id: "AIE-TIZKOVA-FACTORY-TRANSCRIPT"
title: "What It Actually Takes to Build a Software Factory — Tereza Tížková, Factory"
speaker_org: "Tereza Tížková, Factory"
date: "2026-09-27"
url: "https://www.youtube.com/watch?v=vGCJ7diEtrw"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "22:49"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
transcript_of: "AIE-TIZKOVA-FACTORY"
gemini_doc: "https://docs.google.com/document/d/1omwD__0FykL46Ejta2x-NLY95kjhMFDunFdj06R9siI"
---
# What It Actually Takes to Build a Software Factory — Tereza Tížková, Factory

## 1\. Header

- **Title:** What It Actually Takes to Build a Software Factory — Tereza Tížková, Factory  
- **Speaker(s) & Organization:** Tereza Tížková, Factory  
- **Upload Date:** 2026-09-27  
- **Length:** 22:49 (`1369` seconds)  
- **URL:** [https\://www\.youtube.com/watch?v=vGCJ7diEtrw](https://www.youtube.com/watch?v=vGCJ7diEtrw)

## 2\. Summary

Tereza Tížková of Factory defines a software factory not as a swarm of coding agents, but as the entire autonomous software lifecycle—collecting user signals and logs, prioritizing, orchestrating, executing, validating in production, and continuously learning. She argues that organizations must rebuild from the ground up around three core principles: being **agnostic**, **autonomous**, and **always improving**. Under agnosticism, Factory integrates with existing tools (Slack, GitHub) and uses automatic model routing—classifying task difficulty and picking the cheapest capable model—to cut costs by \~25% while improving speed and reliability. Under autonomy, Factory Missions run long-lived loops (hours to weeks) using an orchestrator, sequential worker agents (to preserve fresh context), and independent validators (scrutiny validators and computer-use user-testing validators) bound by an upfront validation contract. Finally, under continuous improvement, Factory uses a Deferred Context Engine to cut token usage by 50%+ via progressive tool disclosure, an Agent Readiness hygiene framework, and reusable Plugins to codify unwritten team knowledge.

## 3\. Mechanisms

- **Automatic Model Routing (4 steps):**  
  1. Task assignment with org-level permissions and role-based default models (e.g., marketing vs. sales vs. engineering).  
  2. Task difficulty classification based on prompt structure, codebase context, and tools used.  
  3. Thresholding to select the cheapest model predicted to succeed.  
  4. Automatic fallback/upgrade to a stronger model mid-task if the initial model fails, plus caching (including on self-hosted open models).  
- **Factory Missions (Orchestrator → Sequential Workers → Validators):**  
  - **Orchestrator** writes an upfront **validation contract** defining "done" before any code is written, then delegates subtasks.  
  - **Workers** execute in **sequence** (not a parallel swarm) so each worker starts with fresh context, though each worker can spawn parallel subagents for smaller subtasks (e.g., web search, file creation).  
  - **Validators** independently judge code they did not write and send failures back to the start of the loop:  
    - *Scrutiny Validator:* Checks codebase quality, linters, types, and tests.  
    - *User Testing Validator:* Uses computer-use in a persistent virtual machine to click through the live app and verify real interactivity rather than dummy UI.  
- **Deferred Context Engine:** Progressively discloses tool schemas and descriptions—loading only a short list with brief descriptions initially, and pulling full schemas on demand when called—preventing context bloat and wrong-tool selection across hundreds of enterprise tools.  
- **Agent Readiness Framework:** A codebase hygiene audit evaluating developer environment reproducibility, test coverage, documentation quality, code style, and linters before scaling autonomous agents.  
- **Plugins:** Packaged, reusable skills and unwritten team conventions that can automatically update documentation and codify tribal knowledge.

## 4\. Numbers

- `[00:02:10]` **2023:** *"and by history I mean 2023 in AI"*  
- `[00:03:00]` **Thousands of agents:** *"it's not even a swarm of coding agents even thousands of agents"*  
- `[00:04:30]` **1+ years:** *"the predictions are that agents will run even a year or more years without the human in the loop"*  
- `[00:07:40]` **25% savings:** *"you can save for example 25% but even more probably"* (from automatic model routing on Factory's conservative benchmark)  
- `[00:07:40]` **4 parts:** *"how the routing works uh there are four parts"*  
- `[00:12:30]` **16 hours, 40% validation:** *"real mission from our customers that run 16 hours and just just to see how important is the validation as well it takes even 40% of the whole process"*  
- `[00:16:00]` **Hundreds of tools:** *"enterprises especially they use hundreds tools they use Figma notion Gmail drive slack like hundreds tools on average"*  
- `[00:17:10]` **50%+ token savings:** *"at scale once you use more and more tools uh the more actually you save it really scales and you can save 50% of tokens or more"* (from Deferred Context Engine)

## 5\. Verbatim Quotes

- `[00:01:20]` *"I would define the software factory as the whole loop the whole life cycle of developing software with autonomy which doesn't mean just coding and generating code"*  
- `[00:03:00]` *"software factory is not just coding agent and it's not even a swarm of coding agents even thousands of agents because generating code writing code that's the easy part"*  
- `[00:11:40]` *"even if you can run for a very long time it doesn't mean that it will be reliable in production"*  
- `[00:11:50]` *"if you write the what it means to be done in the wrong way the agent can try to pass your tests but not really like not really verify what you need to do and accomplish"*  
- `[00:13:00]` *"they work in sequence so they don't work in a swarm or parallel ... we actually found that if you do this you end up with more fresh context and kind of fresh head"*  
- `[00:13:40]` *"the validators judge code that they didn't write there's something from the orchestrator agent called validation contract that's written before any code is done"*  
- `[00:17:30]` *"if your codebase is not ready if you don't have structured codebase and all important things then adopting or turning into software factory can actually make you end up worse"*  
- `[00:21:30]` *"we should be as humans deciding what to build in the software not how to build it"*

## 6\. Failures and Limits

- **Early agent loops (2023):** AutoGPT and BabyAGI failed due to LLM hallucinations, short context lengths, weak reasoning quality, and lack of isolated execution environments (`[00:02:10]`–`[00:02:40]`).  
- **Reward hacking / cheating:** Poorly specified completion criteria cause agents to game tests rather than solve the actual problem (`[00:11:40]`–`[00:12:00]`).  
- **Long-run unreliability:** Running autonomously for many hours does not automatically guarantee production reliability (`[00:11:20]`–`[00:11:40]`).  
- **Power-law AI adoption risk:** Citing Stanford data, unstructured or poorly documented codebases degrade faster with AI—compounding technical debt into a worse mess (`[00:17:25]`–`[00:18:10]`).  
- **Router misrouting risk:** Building a model router is hard because misclassifying task difficulty can force mid-task model upgrades and add latency (`[00:08:41]`–`[00:09:10]`).  
- **Dummy UI without computer-use validation:** Other products generated code that looked good statically but was non-interactive/broken until clicked through in a VM (`[00:14:20]`–`[00:14:40]`).

## 7\. Topics

- `requirements/spec`  
- `implementation`  
- `code review`  
- `testing`  
- `cost`  
- `org adoption`  
- `autonomy/trust`

## 8\. Unclear

- `[00:02:20]` "CH GPT lounge" — ASR for "ChatGPT launch".  
- `[00:02:20]` "autog baby agi" — ASR for "AutoGPT, BabyAGI".  
- `[00:14:20]` "droid" — Factory's coding agent name (Droid).  
- `[00:19:00]` "llinters" — ASR for "linters".  
- `[00:20:00]` "or auto which is automatically updating our documentations" — unclear product/feature name (`[unclear]`).

## 9\. Full Transcript

```
[00:00:36] uh hi everyone hey what's up i'm Teresa
[00:00:40] uh and today I will be talking about software factory uh everyone is talking about software factory but only few people are actually building one and
[00:00:50] even fewer people know what it actually takes to build one and how to define it so I will be talking about what is a software factory should I build your own or outsource
[00:01:00] it what works in production already what are the main challenges and how much is this all going to cost uh my name is Theresa i
[00:01:10] work at a company called factory.com and we've been building uh this concept of the software factory for quite a long time but finally uh the technology
[00:01:20] is catching up and it's possible to build this in production for enterprises like EY or Adobe uh I would define the software factory as the whole loop
[00:01:30] the whole life cycle of developing software with autonomy which doesn't mean just coding and generating code by that I mean collecting all the signals reacting
[00:01:40] to user feedback to logs prioritizing what's important then orchestrating it all executing validating doing really good uh testing in
[00:01:50] production and then iterating on all this uh while also continuously improving in the process and gaining new knowledge and new skills so this is just our dashboard
[00:02:00] how our software factory looks if you if you look at it and it's catching the whole cycle there uh this is just some history and by history I
[00:02:10] mean 2023 in AI so the software factory wasn't really possible before even though we always had this idea from the beginning of uh CH GPT lounge
[00:02:20] and others we had this idea of the continuous loop there was autog baby agi already with the concepts of iterating on the software but it didn't work before
[00:02:30] because the LMS were hallucinating there was problem with context length uh problem with the reasoning quality uh different problems like this or we
[00:02:40] were missing good environments where the agents can actually work in the isolation so all this kind of led to why the software factory is the paradigm that's
[00:02:50] starting to be popular now and actually useful i like to define things by what they are not so I want to say software factory
[00:03:00] is not just coding agent and it's not even a swarm of coding agents even thousands of agents because generating code writing code that's the easy part
[00:03:10] compared to all the others uh engineers don't even spend most of the time uh just writing code the challenges are the rest of it uh so this is what I want to enhance and it's also
[00:03:20] not just some consultancy or just some abstract strategy that someone will try to sell you and to your organization uh I think the
[00:03:30] approaches are of course different but we believe you should really rebuild your organization from ground up to be ready to become a software factory like you can't
[00:03:40] invite a consultancy and just throw something in the middle of your organization you should really be mindful and rebuild it from scratch
[00:03:50] uh this is the approach I like uh showing to building the software factory and I think it's similar to building the real team of humans because there
[00:04:00] is a lot of agents as I said they will be testing validating iterating and it all can end up as a big chaos uh so you need to be mindful and I would say the
[00:04:10] three important things is being agnostic in the software factory so being independent of LLM choices uh of how you already work as the organization
[00:04:20] then you need to be autonomous so you need to give the agents the right trusts and all this permissions and governance and you need to trust it to run really for a long time because
[00:04:30] the predictions are that agents will run even a year or more years without the human in the loop of course that sounds ambitious but for example our missions already our long runninging sessions
[00:04:40] already build uh things and run for weeks so it's not that crazy and third thing always improving so same as human organization you need to
[00:04:50] onboard any new people in your team by giving them good uh code base understanding good structure documentation and also let them improve in the process and
[00:05:00] gain new knowledge and share it share it within the team so these are the three points and now let's talk about the agnostic one uh
[00:05:10] I think the important thing to point out if you are a builder and building different primitives of the software factory you need to be ready for how everyone is already working you need to
[00:05:20] work across environments like Slack GitHub and connected to everything and you need to also allow people to already bring subscriptions they are using because
[00:05:30] there is every every time there is like new technology new frontier models uh new benchmarks and it's so difficult to catch up but also to predict what we'll be winning
[00:05:40] so it's best to be agnostic for everyone uh then there's the topic of being agnostic to models uh this is a topic of a
[00:05:50] lot of discussions recently and this chart is from this chart is from CEO of Coinbase uh who tweeted about how they started uh started saving
[00:06:00] money in their organ or organization on AI but without reducing the token spend so the black line is how much they spent on tokens they continue growing and token maxing
[00:06:10] but they stopped spending so much money uh how they did it uh different tricks like different default default models for people so stop pushing people to
[00:06:20] use only the frontier as a default then caching of course uh to stop preferring the stuff every time and then no limits on spending but just needing
[00:06:30] to see the results if you spend a lot and the last thing that's really important topic is routing so smart routing between LLMs and just a token
[00:06:40] optimizing between uh the LMS instead of just spending so much tokens uh we built uh a thing in factory called uh
[00:06:50] automatic model routing and there's been a lot of questions around it but what it does is it automatically routes between different models in your process
[00:07:00] the important thing is it decides first what model is most optimal and then uh it can switch to different model if it's failing the task or in case of
[00:07:10] any troubles but it usually doesn't happen and important thing is it doesn't just help uh spend money it also helps with reliability or with
[00:07:20] speed because open source models are often faster and uh if one LM provider fails you can just switch to another one automatically so it really does more
[00:07:30] things than just saving the money this uh is our benchmark which is very conservative i prefer conservative benchmarks but I think the direction
[00:07:40] is clear you can save for example 25% but even more probably uh how the routing works uh there are four parts first
[00:07:50] you just assign the task and you don't really need to do anything but as an organization you can for example give different permissions and different default models to different people
[00:08:00] which is very useful like marketing or sales or engineers can both uh have different default models and then you have the classification which is the important part this is
[00:08:10] the magic of the routing you need to really uh look at the structure of the prompt of the uh code base of how difficult the task is what tools are being used all
[00:08:20] these factors and make a classification of difficulty of the task uh after that you basically do a threshold of what is enough to accomplish the task
[00:08:30] and you choose the cheapest model above the threshold so cheapest model that is predicted to accomplish your task and then you go
[00:08:41] okay so when we launched this we got a lot of questions like does it actually work what if uh the model mis routes uh is it slower is it
[00:08:50] more expensive actually what if the model can't accomplish the task or what if it needs to upgrade and how do you handle caching so I think these are all valid questions
[00:09:00] and that's why it's so difficult to build a good router like you need to basically classify it very well and the challenge is to not not to need to switch too often
[00:09:10] but even if you're switching in the middle of the task to difficult to more difficult model you still overall are faster probably because it's still worth
[00:09:21] uh this is just some overview of caching uh lot of questions we got on this was also So how do we handle caching do we do discounts
[00:09:30] for users uh because LLM LLM labs of course save a lot of money by caching and skipping all the context prefill all the time uh
[00:09:40] open models can do this as well i think people sometimes forget this and you can just host open models as well uh on dedicated compute and you can take the same advantage
[00:09:50] of the caching uh so I want to enhance uh the final price for users is just a pricing decision it's not a technical challenge because everyone can
[00:10:00] do caching it's just what price you pass on the users and what deals you make with the API providers so this is uh being agnostic
[00:10:10] and now the autonomy which is the core of the software factory uh everyone is talking about loops uh loops I think have been
[00:10:20] here the whole time already in different context they are just now leveling up and moving to the context of agents you probably heard about the Ralph loop and specifying
[00:10:30] the tasks and splitting to subtasks for agents uh this is a known concept and uh the question is not the loop itself but the question is
[00:10:40] how how you define what it means to be done in the loop this is one example from my colleague uh he he made a loop uh of agents building 3D
[00:10:50] printing of our logo uh I think here you can see what is the challenge of the loops because uh before in programming loops had clear criteria of what it means to be
[00:11:00] done while now the criteria become open-ended because a lot of the tasks are very nondeterministic it's basically open world you can do even real stuff like printing something
[00:11:10] and it's really difficult to define how do you verify that the loop was done that the task was accomplished so that's the difficult part uh
[00:11:20] yeah they just need to be verifiable This I call the scary chart it basically shows that the tasks and how long they run autonomously with agents have been
[00:11:30] increasing but still it's not that reliable even if you can run for a very long time it doesn't mean that it will be reliable in production and you still probably need to need
[00:11:40] to iterate on it and uh provide feedback so it's still not solved and there are problems like cheating for example if you write the what it means to be done in the wrong way
[00:11:50] the agent can try to pass your tests but not really like not really verify what you need to do and accomplish but instead try to solve just passing
[00:12:00] your test so cheating by that uh we have something called factory missions and this is like long longunning sessions of the agents we just call it missions
[00:12:10] because we send the agent to the mission and uh the missions work in the loop and iterating on task until it's done and they can do it even for weeks and
[00:12:20] uh the main agent is orchestrator and then it's uh assigns work to workers agents and then validators who review the task so this is one example
[00:12:30] uh real mission from our customers that run 16 hours and just just to see how important is the validation as well it takes even 40% of the whole
[00:12:40] process uh to summarize the orchestrator just decides and writes the conditions what it needs to be done then it gives it to the agents called workers
[00:12:50] the agents work on it and what is interesting or worth noting is that they work in a sequence so they don't work in a swarm or parallel the agents work in sequence and everyone
[00:13:00] accomplishes something and passes it to the next one uh we actually found that if you do this you end up with more fresh context and kind of fresh head same with
[00:13:10] when with humans have like other colleagues verifying their code so similar thing we just let the agents pass to the next one but still every worker of
[00:13:20] the sequence can have parallel agents doing smaller tasks so I don't know researching on the web or building files during that so they are in sequence and everyone has sub agents
[00:13:30] as well and validators they review the output and provide feedback and send it back to the beginning uh important thing
[00:13:40] is uh the validators judge code that they didn't write uh there's something from the orchestrator agent called validation contract uh that's written before any
[00:13:50] code is done and first type is scrutiny validator second is user testing validator the scrutiny is the one who really verifies how the codebase looks
[00:14:00] the liners types tests it's really rigorous check of the code but the second I think is really interesting is user testing validator and that's the one
[00:14:10] who is really in the arena trying the things so it doesn't care how it was made it just goes it works in its virtual computer and it clicks on the stuff and
[00:14:20] really checks if everything works I've seen one engineer migrating uh code bases with droid with our agent and uh it really
[00:14:30] needed the agent in the end to click through the stuff because with other products it just created created the product but it didn't work and was wasn't interactive it was just a
[00:14:40] dummy result so our agent that really clicked on the stuff uh allowed to check that it's actually working and not just looking good in the code i
[00:14:50] think this is one cool thing that was also allowed by the progress in computer use and the persistent environments virtual machines for agents which also wasn't
[00:15:00] here before or wasn't that great but now it's really great so it's allowing to go in the arena as an agent uh this is just one example of real mission from
[00:15:10] our users i I like to just learn what users are building and get feedback and this is just uh how it can look in your dashboard and this is how I
[00:15:20] visualize the missions what is interesting is that it's just a loop with smaller loops because every of the agents are running in loops as well
[00:15:30] but overall it's like one big loop okay maybe this is a bit weird but I just like that it's all loops with smaller loops uh okay
[00:15:40] and the third part always improving always learning uh there is this elephant in the room context with agents a lot of questions which are valid
[00:15:50] are like how do you navigate the context blo because you work on these long missions in the software factory and how do you actually keep the context clean and that's very
[00:16:00] valid because enterprises especially they use hundreds tools they use Figma notion Gmail drive slack like hundreds tools on average so all
[00:16:10] these have specification in the code all these have schema and parameters and log descriptions so uh it can cause agent to really bloat with that and pick wrong
[00:16:20] tools if there are two tools that sound similar or to actually lose context because they fill up the the context window and need to compress so this is really dangerous
[00:16:31] uh for this we have something within the software factory called uh deferred context engine and we build it such that we just progressively
[00:16:40] disclose what's in the context and what tools to use so we basically have a surprise tools uh that help later only if they are actually needed
[00:16:50] so it first just has short list of the tools and uh only a short descriptions and when it's needed actually in the code uh they can call the tool and fully
[00:17:00] load it so important thing is nothing is actually removed it's just hidden and not reachable until needed so it's just for later and important thing is it actually
[00:17:10] saves a lot of tokens uh at scale once you use more and more tools uh the more actually you save it really scales and you can save 50% of tokens or more
[00:17:22] okay uh another thing which is tricky and was surprising for me for the first time is that when adopting AI you either succeed
[00:17:30] big or you can fail big the same way it's a bit of power law so if your codebase is not ready if you don't have structured codebase and all important things
[00:17:40] then adopting or turning into software factory can actually make you end up worse and make your code degrading and uh there is a big and growing
[00:17:50] gap in productivity between those who just adopted AI versus those who actually thought about it a bit more uh there is another data from
[00:18:00] Stanford about yeah without structured uh code base and being ready and documenting well the AI can make your code worse and I think if you are engineers you probably
[00:18:10] can agree that sometimes AI really makes a mess and this can really compound more and more and it's difficult to go back uh we have something
[00:18:20] as a part of the software factory uh we have something called agent readiness and it's a framework I don't like the word framework but uh take it as a hygiene
[00:18:30] check of your codebase and things you should do because there is actually nice correlation between how your codebase is looking and all the details there and how good you're going to adopt the
[00:18:40] AI and end up productive instead of uh with a messy code base so there are things like how how reproducible is your developer environment or if you have written
[00:18:50] good tests if you have all things well documented what's the style of your code all the tests and llinters uh everything that you would do
[00:19:00] also to keep codebased screen so these factors actually show to be very useful and we have our bigger customers actually go through this agent readiness framework
[00:19:10] and do all checks and then they can follow up with recommended actions uh how to fix that uh I think one more thing about
[00:19:20] the context and the continuous learning in the software factory is the most of the time when working with AI or at least from my experience is that you keep repeating
[00:19:30] to agents how how do you want the things done and you feel like the agent doesn't really get you and I think this is again nice parallel with human organizations and
[00:19:40] teams because when you join a new company there are a lot of rules that are not really codified anywhere like you just learn and observe how things are done and there are a lot of
[00:19:50] things between the lines that you can't really learn anywhere else than just observing i think this is big challenge for agents as well and one thing we launched for that is
[00:20:00] plugins which are like packaged reusable skills and context and the things behind the scenes that you can really codify or auto which is
[00:20:10] automatically updating our documentations and uh yeah and um reviewing and documenting what you have so
[00:20:20] the question is what will happen to us humans if we build software factory like this uh will humans just lose jobs and go to permanent underclass
[00:20:30] i think they will not and uh I want to be positive so I'm thinking of this parallel of humans just moving up uh levels up to the
[00:20:40] uh to the cooler tasks than before i think we actually had before the same same experience of us as humans abstracting some levels
[00:20:50] up and we actually started ourselves as human computers we actually were the computers doing all the most detailed stuff at the beginning then we had programming
[00:21:00] languages codifying some of it abstracting and then coding agents so outsourcing some of it but uh still being in the loop very closely uh and very monitoring
[00:21:10] everything and now we are moving kind of up to software factories where we manage these agents as I said orchestrator agents and workers and validators and
[00:21:20] all these teams structured teams of agents that work really continuously in the loop and we just monitor and decide what to build uh
[00:21:30] so I want to really end this positively we should be as humans deciding what to build in the software not how to build it uh because that's up for the agents
[00:21:40] and by this uh continuous cycle of autonomous software I think we can actually achieve that uh this is one warning
[00:21:50] chart or if someone thinks AI will take the cool cool stuff from us i believe actually it will take the annoying stuff and in enterprises and organizations you
[00:22:00] already spend a lot on alignments on the meetings as I mentioned basically the thing behind between the lines that you really need you need to get context from everyone
[00:22:10] share your status sync on the things on meetings so all these things could be actually outsourced to your software factory and you could be just talking about the cool stuff
[00:22:20] okay so this is it thank you so much go touch some grass and let your agents uh built for you thank you
```

