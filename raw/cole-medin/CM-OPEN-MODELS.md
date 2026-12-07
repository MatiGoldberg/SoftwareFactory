---
id: "CM-OPEN-MODELS"
title: "I REALLY Want Open Models to Win, But They Just Don't Cut It (Yet)"
speaker_org: "Cole Medin (YouTube @ColeMedin)"
date: "2026-11-05"
url: "https://www.youtube.com/watch?v=RYIV5E2Xq60"
source_type: "video transcript (YouTube)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "18:34"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/18lrmrvc2vHGKZVvHm-AQ3QG0amehtlI7yBedXGW4qY0"
---
# I REALLY Want Open Models to Win, But They Just Don't Cut It (Yet)

## 1\. Header

- **Title:** I REALLY Want Open Models to Win, But They Just Don't Cut It (Yet)  
- **Speaker(s) & Organization:** Cole Medin (Dynamous / independent AI engineer)  
- **Upload Date:** 2026-11-05  
- **Length:** 18:34

## 2\. Summary

Cole Medin explains why open-weight models like Kimi K3.1 Pro, despite matching or beating frontier models on short benchmarks like Terminal Bench 4.0, still fail on long-horizon agentic coding workflows. On short, self-contained tasks—which make up roughly 90% of routine enterprise workflow steps—open models match frontier quality at a fraction of the price. However, in complex multi-step harnesses like his AI software factory (plan, implement, review, playtest, merge), open models lose attention, forget global rules such as leaving a read-only PRD untouched, and get stuck in expensive retry loops. To quantify this, he ran a controlled test having Claude (Opus 5.5 \+ Sonnet 5.5), OpenAI (GPT-6 Astra \+ 6.1 Soul), and Kimi K3.1 Pro each build the same 12-ticket game (*Northstar*) inside his factory. Claude finished all 12 tickets in \~14 hours at \$255 (\$21/ticket, 8/10 blind review), GPT finished 11 tickets in ~~28 hours at \$635 (\$63/ticket, 7/10), while Kimi stalled for hours, finishing only 5 of 12 tickets in 44 hours at \$180 (~~\$36/ticket, 6/10) with frequent human intervention. His practical solution today is a hybrid "sandwich" pattern: use a frontier model like Opus 5.5 for planning and reviewing, and delegate the token-heavy implementation workhorse step to an open model like Kimi, which cuts complex-task costs by more than half with equivalent code quality.

## 3\. Mechanisms

- **AI Software Factory Loop:** Each ticket passes through a structured harness of planning (with skills and rules), implementing against the plan, agent \+ human code review, playtesting, and merging (`[00:03:50]`–`[00:04:20]`, `[00:11:40]`).  
- **Controlled *Northstar* Game Benchmark:** Identical starting artwork and 12-ticket scope run across three separate factory instances:  
  - **Claude stack:** Opus 5.5 for planning/reviewing \+ Sonnet 5.5 as builder (`[00:09:10]`–`[00:09:20]`).  
  - **OpenAI stack:** GPT-6 Astra for planning/reviewing \+ 6.1 Soul as builder (`[00:09:50]`).  
  - **Open-weight stack:** Kimi K3.1 Pro driving the factory (`[00:08:50]`, `[00:10:30]`).  
- **Human-Intervention Manager:** A manager layer monitors the factory and escalates uncertainties to Cole when human decisions are needed (`[00:14:20]`–`[00:14:40]`).  
- **Blind Code-Review Agent:** A separate agent conducts a blind review of each resulting codebase and scores it out of 10 (`[00:15:00]`–`[00:15:10]`).  
- **Hybrid "Sandwich" Model-Mixing Pattern:** Use a frontier model (Opus 5.5) for context-heavy planning (producing a scoped plan document) and final reviewing, while using an open-weight model (Kimi) as the implementation workhorse in between (`[00:16:10]`–`[00:18:00]`).  
- **TripleTen Programs (Sponsor Segment):** 20-week AI & ML and 22-week AI Systems Engineering programs for engineers with 2+ years of production experience, featuring 5 integrated projects (e.g., RAG pipeline with evals, Jira MCP support agent) defended in front of real engineers (`[00:07:20]`–`[00:08:20]`).

## 4\. Numbers

- `[00:02:30]` — "openweight models will run 90% of enterprise agentic workflow steps"  
- `[00:02:40]` — "usually cite within around 2 to 5 years"  
- `[00:02:50]` — "especially within the last half year"  
- `[00:03:00]` — "nine and 10 agent workflow steps are routine and openweight models handle them at par for a quarter of the price of even the cheapest closed model"  
- `[00:06:50]` — "GPT 5.6 Soul being at a 41.6% in this study and then Kimmy K3 only being at a 22.1%"  
- `[00:07:50]` — "engineers with a couple of years of production experience" / "build five projects that come together into a real system" (TripleTen)  
- `[00:09:30]` — "run about 12 laps in total of the factory So there's 12 tickets that I built for this game"  
- `[00:10:00]` — "this one had 11 tickets in total" (GPT-6 version of *Northstar*)  
- `[00:11:20]` — "spend tens of millions of tokens with all the testing I did here"  
- `[00:11:30]` — "Claude did 12 out of 12 tickets for the game in about 14 hours"  
- `[00:11:40]` — "each time it went through the full loop of the factory it took about an hour"  
- `[00:11:50]` — "going to OpenAI it took twice the length and didn't even quite finish It did 11 out of 12 tickets"  
- `[00:12:20]` — "only got through five out of 12 tickets in 44 hours" (Kimi)  
- `[00:13:20]` — "the total cost of building everything here with all 12 tickets with Claude was \$255"  
- `[00:13:40]` — "With GPT it was \$635 It didn't even fully finish It ran for twice the length but it was actually more than twice as expensive as well"  
- `[00:13:50]` — "with Kimmy it was \$180 which really isn't cheaper than Claude because it didn't actually finish everything"  
- `[00:14:10]` — "Claude was \$21 per ticket GBT63 and Kimmy almost \$36 for every single ticket" (GPT \$63/ticket)  
- `[00:15:10]` — "Claude got an 8 out of 10 GPT a 7 out of 10 and Kimmy a 6 out of 10" (blind code review)  
- `[00:17:10]` — "for more complicated tasks it was more than twice the cost using Opus for literally everything even though the results were pretty equivalent"

## 5\. Verbatim Quotes

- `[00:02:00]` "Frontier models and open models are equivalent in performance when you give them shorter tasks even if they are more complicated and require some deeper reasoning"  
- `[00:03:30]` "where they really fall apart And this is what matters a lot for agentic coding is for longer running tasks"  
- `[00:04:40]` "It seems like open models aren't able to pay attention to all of the rules and context it needs to be following when we have longer running processes"  
- `[00:05:10]` "even the most basic things in my global rules like don't touch the PRD it's read only I've had to try to do that It makes that attempt quite a few times"  
- `[00:06:30]` "I also don't want you to be under the impression that Frontier models have totally solved longrunning tasks There's still a struggle there"  
- `[00:12:30]` "it would constantly try to do things that the rules told it not to And so that's why the reviews would catch it and then it would have to iterate"  
- `[00:14:00]` "just because a model is cheaper doesn't mean that it's actually cheaper per task because it has to iterate more If it's failing more often it can even become more expensive"  
- `[00:17:50]` "use them for the workhorse that always writes the code but then you just sandwich that with the planning and reviewing that uses a frontier model"

## 6\. Failures and Limits

- **Long-horizon attention & rule drift in open models:** Kimi K3.1 Pro repeatedly forgot global rules (e.g., attempting to edit a read-only PRD), failed strict merge gates, and stalled for hours in retry loops (`[00:04:30]`–`[00:05:40]`, `[00:12:20]`–`[00:12:40]`).  
- **Short benchmarks are misleading:** Benchmarks like Terminal Bench 4.0 make open models look on par with frontier models, whereas long-horizon benchmarks (Terminal Bench Science, Frontier Code 2.0) reveal a wide gap (`[00:05:40]`–`[00:06:20]`).  
- **Higher effective cost per ticket:** Despite lower per-token pricing, Kimi's repeated failures pushed its cost to \~\$36/ticket—more expensive than Claude's \$21/ticket—and it completed only 5 of 12 tickets (`[00:13:50]`–`[00:14:20]`).  
- **Frequent human babysitting:** Kimi required human intervention multiple times per ticket, compared to \~1 per ticket for OpenAI and smooth autonomous runs for Claude (`[00:14:30]`–`[00:14:50]`).  
- **Incomplete game features & artifacts:** Kimi never built the between-raid upgrade shop; GPT left debugging hitboxes and an ugly HUD; Claude's combat animations looked rough (`[00:09:40]`–`[00:11:10]`).  
- **Subscription & rate-limit fragility:** Cole notes Codex and Claude Code subscriptions face worsening rate limits and are not guaranteed forever, while API pricing for Opus 5.5 or GPT-6 Astra is financially unrealistic for daily heavy token use (`[00:01:30]`–`[00:01:50]`).  
- **Small sample size:** The *Northstar* benchmark is a single application with 12 tickets, and exact API costs were estimated since he ran on subscriptions (`[00:11:10]`–`[00:11:30]`, `[00:13:20]`–`[00:13:40]`).

## 7\. Topics

- requirements/spec  
- design  
- implementation  
- code review  
- testing  
- merge  
- cost  
- autonomy/trust

## 8\. Unclear / Transcription Notes

- `[00:00:00]`, `[00:00:40]`, `[00:00:50]` `[unclear]` — Transcript renders "Kimi" as "Kimmy" / "Kimk" / "Kim K", "Qwen" as "Quen", "TripleTen" as "Triple 10", "agentic coding" as "Aenta coding", and "GPT" as "GBT".  
- `[00:14:10]` `[unclear]` — Transcript reads "GBT63", meaning GPT was \$63 per ticket.

## 9\. Full Transcript

```
[00:00:00] every single time a new open model comes out like a new Kimmy GLM or DeepSeek model I always get excited because they show these really promising benchmarks and they say that they match or approach the
[00:00:10] strongest proprietary models for AI coding And I think to myself just for that day oh man we finally have gotten to the point where openweight models are as good as Frontier models for
[00:00:20] AI coding So we don't have to rely on the big companies anymore like Anthropic and OpenAI for everything But then I actually test the model and I'm disappointed every
[00:00:30] single time But exactly how these open models disappoint me actually has a lot of nuance to it because genuinely they are impressive and they do match the performance of the best Frontier
[00:00:40] models on a lot of different things for a fraction of the cost Like looking at Terminal Bench 4.0 here comparing Kimk 3.1 Pro Max to GPT6 Astra and Claude Opus
[00:00:50] 5.5 it's even a bit better in this benchmark And so the question I had to ask myself is what gives how come Kimmy Quen GLM all these companies can release these open models with benchmarks
[00:01:00] saying that they're better than the best frontiers but then when I actually try to use it to build real things it just falls apart And so that's what I want to cover with you in this video Why I
[00:01:10] can't use open models for all my AI coding the testing that I did so I can really prove it to you and then also the solution because I really am rooting for open models I do think this is
[00:01:20] the future and so I want to incorporate them as much as I can and there are a lot of ways to do so even if we don't hand over all of our workflows Now don't get me wrong I love using my Codeex and
[00:01:30] Cloud Code subscriptions I'm using them every day But those subscriptions are not guaranteed to be around forever and we all know the rate limits are getting worse and so I don't want to be dependent on that And if it ever
[00:01:40] got to the point where I had to pay the API pricing for Opus 5.5 or GPT6 Astra it would not be realistic for me financially to be using it for most things just
[00:01:50] considering the amount of tokens I'm using every day Now there are a lot of other reasons to root for open models and invest into using them but we don't have to get into that right now I want to focus on the performance here This
[00:02:00] is the big dichotomy that I've seen Frontier models and open models are equivalent in performance when you give them shorter tasks even if they are more complicated
[00:02:10] and require some deeper reasoning And so there's a lot of different tasks that I've given both Frontier and Open models and I've had a separate agent review them and then I've also reviewed the outputs
[00:02:20] myself and it is basically equivalent And of course using the open models here it's a lot cheaper And so for these kinds of tasks in fact for most business automations
[00:02:30] and use cases for agents open models win I've even seen a lot of studies and professional opinions circulating recently that say things like openweight models will run 90% of
[00:02:40] enterprise agentic workflow steps and they usually cite within around 2 to 5 years cuz we're not at that level of mass adoption yet but we're getting there very quickly and I'm even seeing this myself
[00:02:50] as I work with companies and I see how they're very cautious for token spend especially within the last half year and for a lot of these open weight models they want to run it locally because they're dealing with sensitive data
[00:03:00] and the thing is nine and 10 agent workflow steps are routine and openweight models handle them at par for a quarter of the price of even the cheapest closed model
[00:03:10] something like Haiku 5.5 and so the point is where we really need to have agents built into larger business automations it's just a step in the workflow where we don't have to have GPT6
[00:03:20] Astra or Opus 5.5 most things you can have a weaker model that gets the job done and is a lot cheaper and that's where open weight models win every time and I
[00:03:30] say weaker but really I should correct myself because like I was saying for the shortrunning tasks The open models are just as good as the frontier models where they really fall apart And this is what matters a
[00:03:40] lot for agentic coding is for longer running tasks If we're using these open models to drive a larger harness like my AI software factory for example that's where I see
[00:03:50] them disappoint time and time again And I'll show you exactly how So what I have here is a large simplification of my AI software factory This is generally what my AI coding workflow
[00:04:00] looks like because I don't just open up Claude Code Kimmy Code whatever and send off a request I have skills and rules that guide myself and my agent through the process of planning together
[00:04:10] implementing based on that plan and then having myself and another agent review and play test to make sure we're confident for the merge I do this for every bug fix and every new feature that I'm implementing
[00:04:20] The problem here is there is a lot of opportunity for drift that comes naturally with any complex code base and larger process you're going to be working with And this is where open models
[00:04:30] fall apart Even Kimmy K 3.1 Pro which I keep referencing because it is really the latest and greatest open model What it comes down to I've kind of thought of a word for this It's all about the attention
[00:04:40] It seems like open models aren't able to pay attention to all of the rules and context it needs to be following when we have longer running processes Like when
[00:04:50] I'm working with Opus 5.5 I have all my rules and a complex code base and it has to understand where to integrate things and what to review It always just seems to get me and get the
[00:05:00] code base even when I have it running for a long time But that's not the case with Kimmy It does good for individual edits if I keep it very very granular But if I really try to expand the scope
[00:05:10] it just starts to forget rules that I have for it in the codebase Like even the most basic things in my global rules like don't touch the PRD it's read only I've had to try to do that It makes that
[00:05:20] attempt quite a few times as I've done testing over the past couple of weeks and it just constantly gets stuck because I have strict guidelines for what is allowed to merge in my codebase I
[00:05:30] have a pretty high bar that Kimmy seems to never really be able to reach without iterating over and over and over again And that actually makes it so that Kimmy is even more expensive than Claude just because of
[00:05:40] how many tokens I have to spend fixing all the little problems that come up And we can even see this play out when we look at the larger list of benchmarks not just the ones that Kimmy wants you to see
[00:05:50] like Terminal Bench 4.0 So yeah definitely for some Kimik 3.1 and a lot of the other open models are better or on par than the Frontier models So
[00:06:00] there's something to it But if we look at the other benchmarks that are focused more on long horizon tasks like Terminal Bench Science Frontier Code 2.0 there is a
[00:06:10] very very big difference This is more in line with what I've seen with Kim K 3.1 Pro and the other open models seemingly falling flat on their face compared to the Frontier models like
[00:06:20] Gemini 4 Carbon and Claude Opus 5.5 And so for how I actually want to incorporate models in my Aenta coding workflows this is more my experience
[00:06:30] not this As much as I wish Terminal Bench 4.0 was accurate for my work Now I also don't want you to be under the impression that Frontier models have totally solved longrunning
[00:06:40] tasks There's still a struggle there I've seen this in a bunch of research including my own that Frontier models do still struggle on long horizon tasks It's just they struggle
[00:06:50] a lot less than open models like GPT 5.6 Soul being at a 41.6% in this study and then Kimmy K3 only being at a 22.1%
[00:07:00] That is a big difference So we still need harness engineering as a whole We need the guidance and the process for even the best models to get any kind of accuracy with
[00:07:10] these larger AI coding workflows But even if we have a lot of that guidance and process set up it still doesn't seem to help these open models nearly as much The sponsor
[00:07:20] of today's video is Triple 10 and they built programs for senior engineers who want to get really good at building AI systems AI has actually been the top reason companies gave for
[00:07:30] job cuts in the US this year But the need for engineering hasn't just disappeared it's shifted And most of the growth in job postings has gone to senior roles You
[00:07:40] can pick up an AI tool in a weekend but getting real experience managing AI systems in production is really hard to do on your own And that is what triple 10 is for There are two programs
[00:07:50] AI system engineering and AI machine learning are made for engineers with a couple of years of production experience So this is not a beginner program You build five projects
[00:08:00] that come together into a real system like a retrieval pipeline with eval and a support agent hooked into Jira with MCP and you defend your projects in front of a real engineer
[00:08:10] which I really like Triple 10's expert projects are public on GitHub too so you can see the kinds of systems that you build before signing up And the instructors have public profiles you can look up yourself
[00:08:20] like Muhammad Sheriff who's worked at AMD Microsoft and Amazon If you have a few years of engineering under your belt and you want to go deeper on AI systems I'll have a link to
[00:08:30] both programs in the description So everything I've covered with you here is based on all my research and my experience doing a lot of comparing closed and open models over the course
[00:08:40] of this year but also I want to make things interesting for you and really quantify what I'm seeing And so I put together a very controlled test using my AI software factory
[00:08:50] to build the exact same application with Claude GPT6 and Kimmy K 3.1 Pro And so every single model here got its own AI software factory
[00:09:00] to build the exact same video game I chose a video game because they're fun for me nice to visualize for you and I wanted something reasonably complex not just a simple web app so I can really push the
[00:09:10] limit of these models So the game that I built is called Northstar I have my real factory building the full version of this right now but this is the version that I built with Claude using Opus 5.5
[00:09:20] for the planning and reviewing and sonnet 5.5 for the builder the kind of workhorse And so this is a very very simplified version of the game because I
[00:09:30] just wanted to run about 12 laps in total of the factory So there's 12 tickets that I built for this game And it's pretty good overall Like this is a really solid with the physics I mean
[00:09:40] the combat is kind of silly with the animations Like my guy looks kind of bad here but the full game loop is working here This was built by Claude within my software factory So here's
[00:09:50] a version of the game built by GPT with six Astra for the planning and reviewing and then the workhorse with 6.1 soul And so the HUD looks pretty ugly here but if we actually go into a raid
[00:10:00] it looks good So of course there's going to be little issues to fix with all of these proof of concepts because I didn't spend a ton of time on it but this one had 11 tickets in total to get to where we're at now So
[00:10:10] there's some hit boxes left over looks like some debugging things So doesn't look as good as Claude It also decided to do a much more zoomed out view So each one of my factories got the exact same starting point
[00:10:20] for the artwork which is why it looks so similar But again like Claude it did a pretty good job overall My goal here was absolutely not to make a polished version of the game but to run a bunch of
[00:10:30] tickets on a more complex codebase just to get a feel for how well it was able to build out the features and test its work And then finally this is the game built by Kimmy which has a much
[00:10:40] more zoomed out view like the one built by Claude And then if I start a raid here the UI actually looks kind of clean compared to Claude and GBT I like it But the problem is and we'll
[00:10:50] get into this in a little bit it didn't build nearly as much as far as the features in the game because it spent so much time fixing all these little things and iterating on each of the individual tickets
[00:11:00] And so for example I don't really have time to show this here but between raids there's a shop where you can upgrade your character with the claw in OpenAI versions but Kimmy never got around to building that
[00:11:10] So I know this is kind of a silly example and it is just one application but I wanted to build something concrete to give you some tangible numbers here for what I've been seeing building dozens
[00:11:20] of applications with Frontier and Open models And so there's not a lot of data points as far as the sheer number of tickets but I did spend tens of millions of tokens with all the testing I did here
[00:11:30] really letting it iterate and struggle through things so I could get the real data And this is in line with everything I've seen throughout this year So Claude did 12 out of 12 tickets for the game in about
[00:11:40] 14 hours And so each time it went through the full loop of the factory it took about an hour which is pretty good considering how big each ticket was and it went through the full process of
[00:11:50] planning building reviewing play testing and merging And then going to OpenAI it took twice the length and didn't even quite finish It did 11 out of 12 tickets And so
[00:12:00] even between Frontier models there's a pretty big difference here There's a reason why I'm using Cloud Opus 5.5 to drive a lot of my Aenta coding workflows right now Pretty much all of
[00:12:10] them But overall the curve looks pretty solid between the two right like it wasn't super stuck on anything and the end result was pretty good But then when we get to Kimmy look at this There's a
[00:12:20] couple of points where it stalled for hours and hours and only got through five out of 12 tickets in 44 hours which is why it didn't have things like the shop at the end of the raid It just
[00:12:30] got so stuck iterating and all these little things that came up It was so frustrating because it would constantly try to do things that the rules told it not to And so that's why the reviews would catch it and then
[00:12:40] it would have to iterate It was just constantly not obeying everything that the factory had for it Now I got to say maybe I could change the factory to be a bit more lenient let some of these minor
[00:12:50] issues in so that at least Kimmy would look closer to Claude and GPT but I want to keep my entire review process I've spent so much time refining this in my AI software
[00:13:00] factory over time that I don't want to have to conform to weaker models just so that more things go through When I switch between Frontier models they all seem to just get my factory
[00:13:10] get my codebase and my rules But open models it really does seem like a true flaw where for these longer running tasks they just aren't able to juggle and pay attention to everything they need to
[00:13:20] I also have some more interesting numbers to show you At least I find this fascinating So the total cost of building everything here with all 12 tickets with Claude was $255
[00:13:30] Now obviously I use my subscription for everything here This is just what it would have been with API costs which is really the only thing that I can truly quantify And so that's pretty
[00:13:40] good overall With GPT it was $635 It didn't even fully finish It ran for twice the length but it was actually more than twice as expensive as well
[00:13:50] Pretty interesting And then with Kimmy it was $180 which really isn't cheaper than Claude because it didn't actually finish everything And so that's the thing
[00:14:00] just because a model is cheaper doesn't mean that it's actually cheaper per task because it has to iterate more If it's failing more often it can even become more expensive That's what I see with
[00:14:10] these openweight models a lot of times in my coding workflows And we can see this with the very next row Claude was $21 per ticket GBT63 and Kimmy almost $36 for
[00:14:20] every single ticket And also I had to intervene a lot less when I had Claude running the factory So I also have a part of the system here where I basically have a manager over the entire workflow
[00:14:30] that alerts me when there are uncertainties that need my decision or at least the manager would decide for me And so with that Claude most of the time is able to go through things very smoothly
[00:14:40] Open AAI generally about once per ticket it would bring one thing to my attention but Kimmy needed help for a couple of different instances every single ticket it was creating and that also was pretty frustrating
[00:14:50] for me Claude is just able to be a lot more autonomous overall it has a lot more confidence in its implementations which seems warranted as well right like we don't want
[00:15:00] unwarranted confidence where it's just making a ton of mistakes but Claude is solid and it knows it is And then the last interesting thing here is I had a separate agent do a blind code review of the whole code base
[00:15:10] Claude got an 8 out of 10 GPT a 7 out of 10 and Kimmy a 6 out of 10 And a 6 out of 10 is okay I mean Kimmy got to something decent eventually It was just
[00:15:20] pretty painful to get there Okay so at this point we have covered the problem in a lot of detail We know why we can't just hand our longer running agent coding workflows over to a
[00:15:30] cheaper open model Even if we let it iterate a lot it ends up getting even more expensive than just having Claude handle our software factory our coding workflow whatever And it's going to be a lot more reliable
[00:15:40] So with that let's talk about the solution or at least what I'm doing right now The eventual goal at least for me is to get to the point where I can use open models for everything And I firmly
[00:15:50] believe that in the future we're going to get there We're not going to be locked into using Frontier models for anything if we don't want It's just like we can see we're not there yet But that
[00:16:00] also doesn't mean that I have to ditch the idea of using open models altogether in my agent coding workflows Something I've been experimenting with a lot this year is
[00:16:10] mixing models and providers Using the right model for the right task depending on how much it costs and how good it is And so for example using Opus for
[00:16:20] the planning and reviewing in my larger agent workflow and then using Kimmy as the workhorse And these kinds of combinations have worked really well for me Now I'll have to put out
[00:16:30] more content where I really show you how to set up this harness And there is a video I'll link to right here on my channel where I get into these numbers in a lot more detail But at a high level right now I just want to show you what it looks like
[00:16:40] to mix models and how we really don't have to sacrifice the reliability of the code to get a lot of cost and time savings And so what I did with this test is I
[00:16:50] had a control group where I had a lot of agent coding workflows that I ran through Opus for everything It did all of the planning implementing and reviewing And then for my other test I
[00:17:00] had Opus do the reviewing and the planning but Kimmy was the workhorse that did the implementation which is where a lot of my tokens go And what I found is the results were pretty equivalent
[00:17:10] between these two groups which is incredible So we look at the cost here For simple tasks it was really cheap between the two But for more complicated tasks it was more than twice the cost
[00:17:20] using Opus for literally everything even though the results were pretty equivalent both for simple and complex tickets that I had it implement This is crazy It all comes down to the fact that if we
[00:17:30] use the more powerful model for the planning that's where we need to load in all the context and follow all the rules So if we scope that down into a plan document our weaker but still pretty capable model
[00:17:40] is able to execute on that very well This is the solution right now We can still use openweight models just not for everything in our larger workflows So that's my main recommendation
[00:17:50] right now If you want to save on tokens make your workflows faster experiment with open models use them for the workhorse that always writes the code but then you just sandwich that
[00:18:00] with the planning and reviewing that uses a frontier model and exactly how you set that up There's going to be a lot more content I put out soon where I cover that So also let me know in the comments what
[00:18:10] part of this you're interested in Like do you want me to show more data do you want me to show you how to really set up these systems i'd be curious what you're looking for And so I hope that you appreciate this Overall the problem with open models
[00:18:20] getting into the solution a lot more I want to do on this soon If you appreciated this and you're looking forward to more videos on agentic engineering openweight models I would really appreciate a like and a subscribe
[00:18:30] And with that I will see you in the next video
```

