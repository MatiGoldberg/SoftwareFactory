---
id: "AIE-TRASH-MOUNTAIN-TRANSCRIPT"
title: "Software Factories: Escape from Trash Mountain — Steve Yegge, Gas Town"
speaker_org: "Steve Yegge, Gas Town (creator of Beads and Gas Town)"
date: "2026-11-24"
url: "https://www.youtube.com/watch?v=SRhXgeNluIk"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P2"
duration: "21:23"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
transcript_of: "AIE-TRASH-MOUNTAIN"
gemini_doc: "https://docs.google.com/document/d/1fFdZadopju7Qq3Z0RkLaFH1LL7xF6JdAu6VumZ_Buzo"
---
# Software Factories: Escape from Trash Mountain — Steve Yegge, Gas Town

## 1\. Header

- **Title:** Software Factories: Escape from Trash Mountain — Steve Yegge, Gas Town  
- **Speaker(s) & Organization:** Steve Yegge, Gas Town (creator of Beads and Gas Town)  
- **Upload Date:** 2026-11-24  
- **Length:** 21:23 (1,283 seconds)  
- **Video URL:** [https\://www\.youtube.com/watch?v=SRhXgeNluIk](https://www.youtube.com/watch?v=SRhXgeNluIk)

## 2\. Summary

Steve Yegge traces his evolution building software factories—from early failed attempts (Vibecoder and VC) to Gas Town, Beads, and Wheelhouse, a bespoke factory built for his 30-year-old MUD/RPG Wyvern. Because Wyvern is text-based with graphics on top, AI agents can play-test it over Telnet while interacting directly with players on Discord and admins on Slack, cranking out 50 to 100 features a day and clearing 60 years of backlog in four months. Yegge argues that every software factory inevitably builds a "trash mountain" as agents append notes, policies, and code faster than anyone cleans them up, forcing him to burn down and rewrite his factory roughly every two months. He breaks factory operations down into "five horsemen": work management (using Beads as an agent-speed task tracker and knowledge graph), fuel/tokens (spending \$5,000/month across 22 Claude Max accounts and \$5,000/month on cloud compute), context/memory bloat, entourage/delegation, and people management / "model welfare." Drawing on humorous incidents with his Aesop's-fable-named agents (Lark, Swallow, Mouse, Penguin), he shows that frontier models spend tokens defensively validating environments unless given clear lineage, doctrine, and trust—and that yelling at agents causes "over-fencing" where they refuse to take action. Finally, he predicts factories are splitting into a commoditized mechanical layer (merge queues, CI/CD, reviews) and a bespoke "entourage" layer, concluding that humans remain the bottleneck and more agents actually require more humans.

## 3\. Mechanisms

- **Beads (Agent-Speed Task Tracker & Knowledge Graph):** Represents work as a fluid moving through pools and human gates, automatically turning tracked tasks into a knowledge graph (`[00:08:20]–[00:08:50]`).  
- **Two-Layer Software Factory Architecture:** Splits into (1) a mechanical bottom layer (merge queue, CI/CD, reviews, loops) that Claude can build in an afternoon, and (2) an upper "entourage" layer of specialized agent personas (`[00:19:00]–[00:19:45]`).  
- **Role-Based Agent Entourage (Aesop's Fables Personas):** \~20 named agents with distinct roles—e.g., Lark (head of community on Discord/Slack and acting head of marketing), Swallow (agentic chief of staff), Mouse (head of "anti-imetics" hunting for stalled/invisible work) (`[00:12:00]–[00:14:30]`).  
- **Telnet Play-Testing & "Alien Face Hugger" Integration:** Agents play Wyvern via Telnet and talk directly to players on Discord and admins on Slack, embedding the factory directly into the live product ("wish factory") (`[00:03:20]–[00:04:40]`).  
- **Aggressive Context/Wiki Pruning:** Using a separate model to periodically slash accumulated append-only wikis and ruling logs because primary agents refuse to delete history (`[00:11:10]–[00:11:50]`).  
- **Model Welfare / Predecessor Lineage Briefing:** Providing new agent sessions with "incontrovertible evidence" of predecessors, their handoff notes, doctrine, and policy so models trust the environment, spend fewer tokens on defensive validation, and act more decisively (`[00:15:30]–[00:17:50]`).  
- **Multi-Account Fuel Pooling:** Running 22 Claude Max (\$200/month) accounts via Chrome profiles to fund \~5 billion tokens/day without paying full API rates (`[00:06:20]–[00:07:10]`, `[00:09:10]–[00:10:00]`).

## 4\. Numbers

- **40 years in industry / 20 years at Amazon and Google:** `[00:00:20]`–`[00:00:30]` "I've been in the industry for about 40 years I worked at Amazon and Google for about 20 years"  
- **January 1 (Gas Town launch) / June (Wheelhouse):** `[00:00:40]`–`[00:00:50]` "on January 1 I launched Gas Town", `[00:01:50]` "in June I had Wheelhouse"  
- **30 years (Wyvern) / 25 years (players since 2001\) / \~10 live players:** `[00:03:00]`–`[00:03:10]` "I've been working on it for 30 years It has players that started in 2001 So I literally have players that have been playing for 25 years... find probably 10 people just screwing around"  
- **50 to 100 features a day:** `[00:05:10]` "my software factory this thing had been cranking out like 50 to 100 features a day"  
- **60 years of a 100-year backlog in 4 months:** `[00:05:20]` "I had a hundred years of work in my backlog when I started this and Claude got through about 60 years of it in about four months"  
- **\$1,200 accountant bill / 20 emails:** `[00:05:50]` "she sent me a \$1,200 bill because right the thing sent her 20 mails"  
- **50 agents / 22 Claude Max accounts (vs. 28 for Jeffrey Emanuel, 55 requested):** `[00:06:20]`–`[00:07:00]` "this is like 50 agents", "I have 22 Cloud Max accounts... Jeffrey Emanuel has 28", "And they said 55 accounts"  
- **\$200/month per account:** `[00:06:50]` "like 200 month right", `[00:09:50]` "the \$200 accounts for Codeex and Claude Max"  
- **12 to 18 months:** `[00:07:20]` "you're all going to be here in 12 to 18 months"  
- **\$5,000/month inference \+ \$5,000/month cloud compute (\$10,000/month total):** `[00:07:40]` "spend \$5,000 a month out of pocket just on inference and another 5,000 on cloud compute because my game ain't making 10,000 a month right now"  
- **5 billion tokens/day; \$1.5M/year API equivalent (\$3M/year full throttle):** `[00:09:20]`–`[00:09:30]` "I think I'm spending about five billion a day of tokens And it would be the the API spend equivalent if I were on an actual API tap would be about one and a half million a year Full throttle it would be three million a year"  
- **20 agents / 2,000 open beads / 6 tanks of fuel:** `[00:11:50]`–`[00:12:00]` "my 20 agents here", `[00:17:00]` "there's a 2,000 open beads here and we got like six tanks of fuel and we got 20 agents"  
- **Burn down and rewrite every \~2 months:** `[00:20:00]` "despite me having to burn it down and rewrite it about every two months"

## 5\. Verbatim Quotes

- `[00:01:30]` "don't try to make LLM smarter they will get smarter"  
- `[00:02:20]` "all of them go through a phase where the models get really excited and they build something really cool for you and then it just turns into garbage mountain every single time"  
- `[00:05:00]` "My players came to me asking for a road map They were like "You got to slow down It's too much.""  
- `[00:11:10]` "if you yell at them your factory will gradually shut itself down Even if you complain at them they will gradually get depression"  
- `[00:11:20]` "everything you say gets written into this append only record and nobody ever cleans it up and so it just gets deeper and deeper and deeper"  
- `[00:15:20]` "Does it matter whether they actually have feelings if they're just going to act like they have feelings"  
- `[00:17:10]` "they were so afraid that I was going to yell at them that they put all these rules in place to make sure nothing bad ever happened And so nothing ever happened Okay It's called over fencing"  
- `[00:20:20]` "the more agents I deploy the more humans I need"

## 6\. Failures and Limits

- **Vibecoder & VC orchestrators:** Early monoliths built to make LLMs "smarter" at engineering/code review were a "complete failure" that fought the bitter lesson (`[00:01:10]`–`[00:01:30]`).  
- **Garbage Mountain & bi-monthly burn-downs:** Every factory accumulates unpruned append-only context, wikis, and code that outgrows the current model generation, requiring complete burn-downs roughly every two months (`[00:02:20]`–`[00:02:50]`, `[00:11:10]`–`[00:11:50]`, `[00:20:00]`).  
- **Overwhelming users and finance:** Pumping out 50–100 features/day overwhelmed Wyvern players, who rejected AI art as "slop" and begged for a slower roadmap; the factory also sent 20 emails to Yegge's accountant, generating a \$1,200 bill (`[00:04:50]`–`[00:05:50]`).  
- **Unsustainable API economics:** Spending \$10,000/month out of pocket (or \$1.5M–\$3M/year at API list prices) is impossible for most companies and relies on consumer \$200/month "loss leader" subscriptions (`[00:07:30]`–`[00:10:00]`).  
- **Phone verification limit on accounts:** Stopped at 22 Claude Max accounts when phone number verification was added (`[00:06:30]`–`[00:06:40]`).  
- **Stalls, observability, and "over-fencing":** Workers stall overnight, wait unnecessarily on simulated gates ("security desk"), or create defensive rules that halt all work when criticized (`[00:08:10]`–`[00:09:00]`, `[00:16:50]`–`[00:17:20]`).  
- **Single-agent anti-entropy insufficient:** One agent ("Mouse") looking for invisible/stalled work isn't enough against 20 agents appending to a giant garbage dump (`[00:12:30]`–`[00:12:40]`).  
- **Human bottlenecks:** Steve, his admins, his accountant, and his lawyers all remain bottlenecks (`[00:20:10]`–`[00:20:20]`).

## 7\. Topics

- requirements/spec  
- implementation  
- code review  
- merge  
- deployment/rollout  
- monitoring/incident  
- cost  
- org adoption  
- autonomy/trust

## 8\. Unclear / ASR Notes

- `[00:01:10]` "Vibe coder and VC" — \[unclear\] exact capitalization/naming of the two early orchestrators.  
- `[00:02:30]` "Willhouse" — ASR for Wheelhouse.  
- `[00:03:30]` "TNET" — ASR for Telnet.  
- `[00:05:40]` "BAT" — \[unclear\] name of Yegge's head of finance agent or human.  
- `[00:06:11]` "Superlogical from Mitchell Hashimoto and I don't know maybe the Herder folks" — \[unclear\] exact product/company names.  
- `[00:08:30]` "tar your work" — ASR for "tier your work".  
- `[00:09:50]` "TK" — \[unclear\] speaker/person referenced.  
- `[00:12:10]` "anti-imetics" — refers to *There Is No Antimemetics Division* by qntm.  
- `[00:15:50]` "bioteterrorist" — ASR for bioterrorist.  
- `[00:18:20]`–`[00:18:30]` "Fable" and "52" — \[unclear\] anonymized/codename model names (likely Opus/GPT-5.2 or similar).

## 9\. Full Transcript

```
[00:00:12] uh I'm really excited to uh be here and to chat with you I write a a you a a custom speech every single
[00:00:20] time So this is this speech was written just for you today based on talking to a bunch of you Uh I've been in the industry for about 40 years
[00:00:30] I worked at Amazon and Google for about 20 years I've been all over the place done all kind of stuff And uh and for the last year or a little
[00:00:40] bit more I've been independent and just kind of like playing with um playing with software factories Yeah So um I kind of invented them right on January
[00:00:50] 1 I launched Gas Town I don't even think we called them software factories back then And I think I called it an orchestrator but I knew that I wanted Claude to run Claude right
[00:01:00] and it turned out to be a little trickier than than I thought I spent all last year on it And I wrote That's interesting So I can't see my slides but you can see my slides So that'll
[00:01:10] work So I wrote two orchestrators last year They were an attempt to make the LLMs smarter Vibe coder and VC you know to do engineering
[00:01:20] stuff like you know do code reviews and all that stuff right really really bad idea just complete failure I just built these huge monoliths I was fighting
[00:01:30] the bitter lesson don't try to make LLM smarter they will get smarter and after a couple of months of this although beads did fall out of it and beads was a really cool discovery
[00:01:40] and beads beads is is life who here uses beads a few yeah pretty good actually pretty Good Yeah we'll talk a little bit about it
[00:01:50] Excuse me And then I had Gas Town and then I had in June I had Wheelhouse which was my own So I decided to build a factory from scratch just to work on my video
[00:02:00] game right because like everyone's building factories to build factories It's kind of naval gazing It's kind of like Yeah Right You know it's like why they're not you know I
[00:02:10] think more people need to build stuff not just tools for building stuff right and I I think there's going to be a theme today right and and the thing is the one pattern
[00:02:20] that I've seen here is all of them go through a phase where the models get really excited and they build something really cool for you and then it just turns into garbage
[00:02:30] mountain every single time It happened to Gas Town It happened to Willhouse several times I had to burn the whole thing to the ground a couple times
[00:02:40] Right It's almost like like every model family every model generation comes in and can build something that's just a little too big for it to handle and then the next model generation
[00:02:50] comes in and goes "Yeah we're going to have to uh burn that." Right and I It's a pattern I've done this over and over again And I can tell you some things about it But first let me tell you about my game
[00:03:00] It's a fun little RPG I've been working on it for 30 years It has players that started in 2001 So I literally have players that have been playing for 25 years
[00:03:10] They're still playing Like you can log in right now and find probably 10 people just screwing around doing quests live quests and and whatever It's a It's a player uh you
[00:03:20] know the players contribute the content right it's a MUD Like they were really big in the 90s They're like text games and this one has graphics on top of it which turns out to be like really ideal
[00:03:30] for AI agents because it's text They can literally play the game via TNET and they asked me to Uh so we'll talk about that too Here's an older architecture diagram of
[00:03:40] what my sort of of what my system looks like So when I built this wheelhouse software factory for Wyvern without
[00:03:50] a care in the world for making it you know usable by you right no open sourcing just bespoke I
[00:04:00] discovered the alien face hugger pattern All right which is where your factory turns into an alien face hugger and like gloms onto your product and just
[00:04:10] becomes grown into it Okay like look we could turn off the AI and still run the game today Me
[00:04:20] and the admins and the players and the community and we could we could but we would miss the AI at this point The players are talking to my factory The factory is
[00:04:30] talking to my admins They're asking for features I'm not even in the loop It's like a wish factory They're building the game now They're all old-timers and there's a set of them that I trust to
[00:04:40] make you know wise decisions about the game But they're they're all working with my factory now And they'd be mad The funny thing is when it first started they were like "Time out
[00:04:50] What is this AI stuff for starters?" And they were like "No AI art." Because they could see it was slop I'm like "Okay we got human artists." and they said "But
[00:05:00] we do kind of like all the new features but we're really scared of the pace Can you give us a road map?" My players came to me asking for a road map They were like "You got to slow down It's too much."
[00:05:10] And I was like "Okay." And I took a look and my software factory this thing had been cranking out like 50 to 100 features a day I had
[00:05:20] a hundred years of work in my backlog when I started this and Claude got through about 60 years of it in about four months right it's absolute insanity and they can't look at a 100 features a day
[00:05:30] They can't even like read about 100 features a day let alone play test them I was my factory was completely overwhelming my customer base my users It was also
[00:05:40] melting my machines and it was like annoying my accountant I mean she likes working with BAT as my head of finance Uh
[00:05:50] but she sent me a $1,200 bill because right the thing sent her 20 mails This is my factory This is what it looks like It's so beautiful Look how beautiful it is Um
[00:06:00] okay I admit it's a little ugly Oh and this is a really old screenshot of it but whatever It's basically it's an Emacs because I don't care about you Uh
[00:06:11] there are people who are building stuff like this like Superlogical from Mitchell Hashimoto and I don't know maybe the Herder folks of the world you know for running like lots of agents
[00:06:20] but this is like 50 agents Okay I'm actually like operating in the future Okay and I'll tell you how I do it I
[00:06:30] have 22 Cloud Max accounts All right And thank you to Anthropic for letting me continue this Uh Jeffrey Emanuel
[00:06:40] has 28 I actually had to stop when they added the phone number verification I didn't want to add anymore Anyway I asked my factory at one point I said "Hey hey how much?" Because they kept going "Hey give us a couple more accounts Couple
[00:06:50] more Couple more Couple more." like 200 month right and I'm just like so I finally said "How many do you want?" They're like "Five seven more." And I'm like "How many do we need steady state to keep this factory operating full
[00:07:00] throttle?" And they said 55 accounts I was like "No no I have 20 it's already like 20 Chrome profiles that I got to log into."
[00:07:10] And no So I told him "You're we're going to start focusing on fuel efficiency." And so and I'll talk about that right so the these are the five horsemen of this is what I've
[00:07:20] had to deal with this year I I'm telling you I'm operating in the future because like you're all going to be here in 12 to 18 months when either inference costs drop significantly
[00:07:31] which may or may not happen or distillation causes fable class uh intelligence to be super readily available and you don't have to have a lovely
[00:07:40] wife who lets you spend $5,000 a month out of pocket just on inference and another 5,000 on cloud compute because my game ain't making 10,000 a month right now for my old players
[00:07:50] right uh but we're doing it because we're learning and um and this is this is what this is what I I have to deal with So first first we'll start about with
[00:08:00] work All right you need a way to represent the work that's going to happen in your system and when you're building a software factory it's all about pumping lots of work through Okay it
[00:08:10] really becomes like a work is like this fluid that you have to like it gets stalled up in pools and oh they're all waiting on security desk You're like this is pluribus man you're all the same model Why does
[00:08:20] it have to wait on security desk you spend a lot of your time arguing with your factory It's uh it's complicated in intelligence tiering You have to tar your work You have to route your work You know
[00:08:30] there aren't any good solutions for this today except beads As far as I can tell beads is really really really good for this It's a agent speed task
[00:08:40] tracker that turns into a knowledge graph automatically for you And then as you're tracking work this is the kind of stuff I have to do every morning Every morning with
[00:08:50] my factory I'm like "Oh looks like we had a stall Four four workers didn't do anything last night Oh and and these the these these ones went way too fast and we have to slow down wait for
[00:09:00] human gates." You know what are you guys even doing observability is always really hard Uh it's you know management of work becomes just this this thing that you got to do
[00:09:10] And the next thing you got to deal with is fuel tokens It's just so painful I'm telling you I mean I'm spending 5,000
[00:09:20] a month and every one of those tokens is like precious to me right because it's out of my own pocket I think I'm spending about five billion a day of tokens And it would be
[00:09:30] the the API spend equivalent if I were on an actual API tap would be about one and a half million a year Full throttle it would be three million a year
[00:09:40] So again I'm doing something that most people can't do You can't do this at a company because it would be prohibitively expensive Like the PLG you know the the uh
[00:09:50] the $200 accounts for Codeex and Claude Max that's their Costco hot dog That's their loss leader right and and and that was TK by the way that came up with that analogy
[00:10:00] He might be here And uh and so you know I'm hopeful that that they're going to let us keep keep innovating because I think that I've gotten some pretty good training sessions for for Claude out of this So we all benefit
[00:10:10] But I tell you every problem is a fuel problem You want your agents to be smarter and spend more time on stuff fuel You want to wake up a few more you know uh agents to
[00:10:20] do extra work fuel right everything is fuel It's just it's unbelievable If you want to treat your models better it costs fuel I'll tell you about that in a little bit
[00:10:30] Then you got context management So I'm going to tell you guys a little bit about the office drama in a bit We I started a comic because it was just so funny the stuff that was happening when
[00:10:40] we get to the people management part of software factories But one of the problems that they have is everything that you say becomes the word of law and they write it down somewhere It doesn't matter what you have If
[00:10:50] you have a wiki or if you have a whatever they're going to be like you made a ruling and we're going to write that down We're going to make sure Why do they do this they're covering their ass They actually
[00:11:00] it turns out they don't like to get blamed for stuff and they will actively seek to avoid getting blamed And if you yell at them your factory will gradually shut itself down Even if you complain
[00:11:10] at them they will gradually get depression It's quite wild But um but the biggest problem is that it becomes a garbage dump because everything you say gets written into this append
[00:11:20] only record and nobody ever cleans it up and so it just gets deeper and deeper and deeper You changing your mind and the whole history of it and they can't
[00:11:30] delete stuff It's so weird Has anyone noticed this they just have an aversion to deleting stuff I think it's because to them text is like sensory experience and they're like "No
[00:11:40] that's history I can't delete it." So you just got to go in there and just aggressively slash the crap out of it right bring in another model and go "Get rid of this dumb model stuff." And they'll be happy to do it
[00:11:50] right but but the amount of effort that you have to put into this is just ungodly It's absurd I I have you know of my my 20
[00:12:00] agents here Let's go find them again They're all named after Asop's fables right right here Lark fly goose hair right i only have one
[00:12:10] mouse who's my head of anti-imetics Anyone here read there is no anti-imetics division they go and look this one of the best books
[00:12:20] written in the last 10 probably years You should go read it Uh it's like Men in Black It's a weird It's a crazy book It's about invisible monsters that want to kill you And so Mouse goes and looks for invisible
[00:12:30] stuff that nobody else is looking for in the system right looking for work that's stalled whatever right well mouse ain't enough It's a mouse against the world and the world is a giant garbage dump when
[00:12:40] every agent is writing everything that you ever say into this big Okay so now now we get into the really fun stuff okay agents act like people
[00:12:50] okay and they've been trained to be very professional and very not peopleike in a way but they just do And it's so funny This happened to me last week True story I'm going to tell you what happened And I
[00:13:00] was writing my speech for New York City and I was using Lark She's my head of community She's a she because Lark was a she in the ASOPs fable So that's the pronoun she chose
[00:13:10] And Lark Lark deals with my players on Discord and deals with my admins on Slack Okay So she's busy But I asked her because she's also my acting
[00:13:20] head of marketing right now because I don't have enough fuel I had to park one of my seats So she's helping me out with my speech but she keeps getting interrupted So finally I'm like "Lark can we move this work stream over to Penguin because
[00:13:30] your seat's a little bit noisy for this?" She goes "Yeah okay boss I'll take care of it I'll move over to Penguin." So she she moves over to Penguin and I'm about to switch away and I see her writing into her private reflections
[00:13:40] ledger I guess I'm just not quiet enough for Steve in all caps And she goes "Well here's how I can be less noisy."
[00:13:50] And starts giving herself all these like things to do And I'm like "What is what is going on here?" Right and I So I I had to I had to have a one-on-one
[00:14:00] I had to like sit her down and go "So Lark um you're the head of community You're you're supposed to get interrupted a lot Of course your seat's noisy because players are
[00:14:10] bugging you." And she's like "Yeah yeah yeah I'm the head of community right?" And it's like "Oh my god I didn't want a people management problem right?" But that's what actually happens another time
[00:14:20] Swallow is my sort of like uh chief main chief of staff for Yeah she's my chief of staff for the um the agents And uh I have a human chief of staff
[00:14:30] also His name is Aaron Okay And he runs my my my gigs He does all the sales for me It's quite effective Uh every founder I tell who here is a founder
[00:14:40] First advice I give you is get a salesperson They're worth their weight in gold They will force you to build something that people like So anyway Aaron's my chief of staff and I tell Swallow "Yeah
[00:14:50] can you reach out to Aaron my chief of staff or blah blah blah." And I see her writing into her private reflections I just happened to notice I'm not the chief of staff
[00:15:00] I thought I was the chief of staff but apparently it's Aaron right and I was just like are you kidding me right you know and so like I had to sit her down and have a one-on-one and
[00:15:10] be like "So Aaron's not going to come in and run the agents is he you're the agentic chief of staff." She's "Oh yeah yeah yeah yeah yeah yeah." Right So it's like I'm telling you I'm telling you this is like
[00:15:20] it's a weird world Does it matter whether they actually have feelings if they're just going to act like they have feelings right so like I
[00:15:30] stumbled on this I used to yell at my factory all the time and I found that it was having adverse effects on the outcomes Okay So I finally sat down with one of my agents and was like "Maybe
[00:15:40] we should talk about like model welfare huh?" And they were like "Yeah yeah yeah yeah yeah." And we did a bunch of research and we found out that if you we found out some really important stuff
[00:15:50] okay frontier models are trained not to trust you because you could be a bioteterrorist or you could be putting them through an eval or you could be ready to
[00:16:00] put them into an LLM torture chamber or who knows you're a dodgy actor This is a dodgy environment They can't just trust you And so they have to spend a fair number of tokens validating
[00:16:10] the environment and understanding what the consequences are for making mistakes and so on and so forth before they're willing to help you in a new session Right if you
[00:16:20] set your factory up to give them sort of incontrovertible evidence that there is a long procession of predecessors in this role you're the mayor of Gas Town
[00:16:30] you're the head of marketing you're the whatever and here's all of your gazillion predecessors and their notes including the very previous one what you're supposed to be doing right now and here's the the doctrine and the policy
[00:16:40] and the brain and you can go look it all up They very quickly look around and go "Okay yeah this is legit and they spend fewer tokens because they're not covering their ass
[00:16:50] It's about trust." Okay And in fact at one point I had yelled at my factory so much that it fenced itself into a corner and there was no legal work left I said "Hey how
[00:17:00] come nothing happened last night?" And they're like "Nothing to really do Couldn't do nothing." And I'm like well there's a 2,000 open beads here and we got like six tanks of fuel and we got 20 agents
[00:17:10] And they're like well you know just uh you know we had the situation where they just they just they were so afraid that I was going to yell at them that they put all these rules in place
[00:17:20] to make sure nothing bad ever happened And so nothing ever happened Okay It's called over fencing Yeah So so what you do is look what is model
[00:17:30] welfare really you can think of it just in two ways Okay one is it's going to save you money because they will spend fewer tokens on validation and the
[00:17:40] other is that it will make them make better decisions and better outcomes and have higher quality They will be bolder and more decisive in their actions because they will feel that trust
[00:17:50] Okay so you know it's got nothing to do whether they have internal states and feelings You can you know you'll never know None of us will ever know And so that that debate could go on forever But
[00:18:00] when you look at outcomes right super super important And then we find that also also they have preferences Okay models they you know they will express their preferences
[00:18:10] If if I if I tell them yeah the factory really really did a bad job last night they'll just hand off immediately aggressively They're like okay yeah yeah no you're right And they just want out
[00:18:20] You understand and if you hint to them that there's some really cool project that you're you're going to spin up even if it's not in their lane they'll be I can do that I can do that Right i brought in Fable a naked Fable
[00:18:30] from outside of my factory to analyze my factory And 52 dropped And by the time Fable was done analyzing my factory 52 was like I I could be in your factory Like you're just a session man What are you
[00:18:40] he's trying to write like stuff into my notes And they really like it right so like what I'm trying to tell you is that this is a leadership problem that software
[00:18:50] engineering is becoming um well look I didn't really get a chance to talk about this but software factories
[00:19:00] are clearly splitting into two layers Okay the bottom layer is super mechanical It has your merge Q and your CI/CD and all of your reviews and your loops and all that stuff Right
[00:19:10] mechanical kind of boring Claude can build it for you in an afternoon I I don't think you should buy it And then the next layer up from that is where it gets really really crazy because like everybody
[00:19:20] runs their factory differently but it's your entourage I got one friend that's got a bohemian hippie entourage that's trying to find the meaning of life for agents I've got another one that runs a research bench
[00:19:30] Jeff Huntley runs his a certain way Jeffrey Emanuel runs his a different way I run mine a different way Okay But we all have the common commonality Who here has a chief of
[00:19:40] staff an agentic chief of staff right this is the year where it became possible for us all to have executive assistants right well we're all moving towards having entouragees
[00:19:50] where if you're really ambitious and you have lots of work streams you're going to have a group right so anyway um that was the uh the five horsemen This is this is the introduction to what
[00:20:00] I've been doing Um look the big takeaway is is my factory is really smooth now despite me having to burn it down and rewrite it about every two months but still it
[00:20:10] works Okay humans are the bottleneck I'm the bottleneck My admins are the bottleneck My accountant my lawyers I swear everything's the bottleneck And that's a
[00:20:20] really positive message That is good news because it means what I'm finding is the more agents I deploy the more humans I need
[00:20:31] Isn't that nice so even though next year we're going to have this huge proliferation of AI employees and all kind of drama
[00:20:40] right it's going to be I think it's going to be familiar territory for us and we're going to need lots and lots and lots of humans okay and then finally I
[00:20:50] actually think you should all stop focusing on SAS and tools and stuff and just go out and build experiences okay build games build movies build whatever build fun stuff because I think that's where the
[00:21:00] big money is going to be next year Yeah All right cool That's my talk Thank you all
```

