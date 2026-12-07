---
id: "AIE-COMPANY-AROUND-AGENT-TRANSCRIPT"
title: "How 21 People Built a $100M+ Agent Company — Quinn Slack, Amp"
speaker_org: "Quinn Slack, CEO of Amp (spun out of Sourcegraph)"
date: "2026-11-25"
url: "https://www.youtube.com/watch?v=Xyb1Bn_L2U4"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "18:01"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
transcript_of: "AIE-COMPANY-AROUND-AGENT"
gemini_doc: "https://docs.google.com/document/d/1wFhI29wffUR8RF5L462RwHaAsmUdgiWauZ2wCaevNdM"
---
# How 21 People Built a \$100M+ Agent Company — Quinn Slack, Amp

## 1\. Header

- **Title:** How 21 People Built a \$100M+ Agent Company — Quinn Slack, Amp  
- **Speaker(s) & Organization:** Quinn Slack, CEO of Amp (spun out of Sourcegraph)  
- **Upload Date:** 2026-11-25  
- **Length:** 18:01 (1,081 seconds)  
- **Video URL:** [https\://www\.youtube.com/watch?v=Xyb1Bn\_L2U4](https://www.youtube.com/watch?v=Xyb1Bn_L2U4)

## 2\. Summary

Quinn Slack recounts how seeing an early coding agent give itself feedback loops in January 2025 convinced him that software development, company formation, and SaaS distribution were about to fundamentally change. Inside Sourcegraph, a 200-person enterprise software company, he initially carved out a 20-person team to build Amp without traditional executive or sales distractions, and eventually spun Amp out as an independent 21-person company. Unable to hire or grant options for roughly a year due to legal spin-off constraints, the team was forced to operate radically differently—eliminating Jira, task trackers, support systems, mandatory pull request reviews, PMs, and all but one weekly meeting. Instead, all work, communication, and debugging happen directly inside shared Amp agent threads, supported by tiny monitored production pushes, shadow systems, and automated visual/behavioral verification. Amp also built an automated bug-report loop that fixes reported issues, apologizes with free credits, scans logs to find every other affected user, and proactively emails them as well. Slack explains why Amp built its own 4%-subset CRM instead of using Salesforce, arguing that traditional enterprise SaaS and commissioned sales models are breaking down. Finally, he reports that Amp is profitable at over \$100M ARR with 40–50x higher capital efficiency than traditional companies, and urges engineers to "get out of the cage" of legacy corporate processes.

## 3\. Mechanisms

- **Agent-Centric Workspace ("Threads"):** Replaced Jira, task trackers, and external support systems so that all work and team communication happen inside Amp's multiplayer agent threads (`[00:07:00]–[00:07:20]`). Because threads are shared rather than trapped on a local laptop, teammates can jump in when someone is in over their head.  
- **Tiny, Monitored Pushes & Shadow Systems:** Instead of large releases or mandatory PR code reviews, engineers break changes into tiny pieces (`[00:07:30]–[00:08:10]`): add logging first to verify the agent's understanding of the system, push a small change, have the agent monitor it for an hour, and push the next change—or run a full shadow system side-by-side with the old system to verify identical results in every case.  
- **Irrefutable Agent Proof & Parallel Variations:** Engineers instruct the agent to prove its work—for example, capturing and visually comparing every single frame to eliminate UI jitter (`[00:08:40]–[00:09:00]`)—and ask the agent to generate many variations at once (e.g., nine styles/iterations of the dictation waveform) rather than iterating sequentially (`[00:09:00]–[00:09:30]`).  
- **Full-Loop Bug Report & Proactive Outreach System:** When a user reports a bug in Amp (`[00:09:40]–[00:10:50]`): (1) the agent fixes it, (2) the system emails the reporter thanking them and granting free credits (e.g., \$10), and (3) the agent searches production logs to identify all other users who hit that same obscure error (e.g., 17 other people) and proactively emails them with an apology and credits.  
- **Voice Dictation Input:** Engineers dictate directly to their agents as the fastest way to transfer bits of information from brain to agent (`[00:11:10]–[00:11:50]`).  
- **Bespoke Internal Tooling Over SaaS (Custom CRM):** Instead of buying and integrating Salesforce, Amp had agents build a custom CRM covering the \~2% of Salesforce features they actually use plus \~2% custom integrations with the rest of their stack (`[00:12:20]–[00:13:20]`).  
- **Flat, High-Ownership Org Structure:** 21-person team where everyone has significant equity ("100% divided by 21"), everyone talks directly to customers (e.g., a former SDR two years out of college building wire-transfer billing flows with agents), no PMs, and only one meeting per week with "follow your energy" as the operating principle (`[00:14:40]–[00:16:10]`).

## 4\. Numbers

- **January 2025:** `[00:00:12]` "there was a moment in January of 2025 when I was just coding and I wanted to see what if you just make an agent"  
- **200-person company:** `[00:01:20]` "inside of source graph which was a 200 person enterprise software company I was the CEO"  
- **20 people (initial internal team):** `[00:02:00]` "what we did is we ended up taking 20 people uh from the company and inside of source graph still we made a little team the AMP team"  
- **3 months (obsolescence timeline):** `[00:02:50]` "your product was going to go obsolete in like 3 months"  
- **21 people (spin-out team size):** `[00:05:00]` "we were forced to make do with the 21 people that we brought over" (also `[00:06:30]` "we had to stay at 21 people", `[00:14:40]` "now we just got 21 people on AMP")  
- **1 year (hiring freeze):** `[00:05:00]` "for a year until last Friday we couldn't hire anyone we couldn't grant options"  
- **8 months (no options for one joiner):** `[00:06:40]` "I don't care that I can't get options for like eight months and I'm gonna come join"  
- **1 hour (monitoring window):** `[00:08:00]` "let me push a little change a little change you know and then the agent can monitor it for an hour then push the next change."  
- **9 iterations / styles:** `[00:09:10]` "if you ask a designer go make nine iterations or nine styles of this they're going to get really annoyed"  
- **17 other people (example affected users):** `[00:10:30]` "so you find the 17 other people that hit that same obscure error"  
- **\$10 (example bug credit):** `[00:10:40]` "i'm really sorry about that here's \$10 we fixed it."  
- **100% built with AI:** `[00:11:00]` "amp is basically 100% built with AI"  
- **2% \+ 2% \= 4% of Salesforce features:** `[00:12:40]`–`[00:13:00]` "you've used like 2% of the features of Salesforce... would you code the 2% subset of Salesforce features and then another 2% that integrate with the rest of your stack... and that you know 4% of Salesforce total that's like the easy shit"  
- **100K / 10 years (traditional SaaS sales math):** `[00:14:00]` "you can pay a salesperson 100K for closing a and that deal is going to last for 10 years"  
- **Two orders of magnitude smaller:** `[00:14:30]` "the new kind of companies that are two orders of magnitude smaller where everyone can do everything"  
- **2 years out of college:** `[00:15:00]` "he's like two years out of college and he's just doing that"  
- **1 meeting per week:** `[00:15:40]` "we have one meeting per week and then everything else the guidance is follow your energy"  
- **100% divided by 21 (equity):** `[00:15:50]` "you know take 100% divide it by 21"  
- **\$100M+ ARR and 40–50x efficiency:** `[00:16:20]`–`[00:16:30]` "this new kind of company that is profitable that's more than 100 million ARR that is doing so on a dollar in dollar out you know basis that's 40 to 50 times more efficient than old-fashioned companies"

## 5\. Verbatim Quotes

- `[00:00:20]` "it just blew my mind when I saw an agent actually work for the first time it ran commands it looked at itself it gave itself its own feedback loops"  
- `[00:02:50]` "if you had you know a taste of success and then you started doing all the enterprise checklist bullshit to make the median enterprise buyer happy your product was going to go obsolete in like 3 months"  
- `[00:05:30]` "skin in the game it's like this spiritual thing for the soul of of great people it makes them better at everything they do it makes them grow faster"  
- `[00:07:00]` "we got rid of all of the other tools we got rid of all of the other things you got to check obviously not Jira no task tracking we don't have a support system everything we do in the agent"  
- `[00:10:50]` "amp is basically 100% built with AI and people say it's very high quality"  
- `[00:11:20]` "it is the fastest way to get bits of information from your brain to the agent"  
- `[00:12:50]` "would you code the 2% subset of Salesforce features and then another 2% that integrate with the rest of your stack in the most perfect way because the agent is so good at that"  
- `[00:15:40]` "we have one meeting per week and then everything else the guidance is follow your energy"  
- `[00:16:20]` "we're serving as proof that this new kind of company that is profitable that's more than 100 million ARR that is doing so on a dollar in dollar out you know basis that's 40 to 50 times more efficient than old-fashioned companies"  
- `[00:17:20]` "just get out of that cage let agents really shape how you work and get to a company that's willing to be shaped by the agents"

## 6\. Failures and Limits

- **Changing a 200-person company from within:** Even as CEO of Sourcegraph with theoretical authority to eliminate PR reviews and legacy processes, transforming the 200-person enterprise company was "very hard" (`[00:01:40]`–`[00:02:10]`), which ultimately forced spinning out a 21-person team.  
- **Enterprise-ready checklists & slow sales cycles:** Pursuing traditional enterprise readiness, sales teams, and multi-month procurement cycles causes products to go obsolete in \~3 months (`[00:02:40]`–`[00:03:10]`, `[00:05:20]`).  
- **Feature-based differentiation:** Any feature proven to work (like cloud agents or multiplayer) can be quickly copied by competitors' agents, making traditional feature-checklist marketing unsustainable (`[00:03:20]`–`[00:04:00]`).  
- **Local laptop agents:** Local agents running on a single laptop prevent bringing teammates into the session when you get stuck (`[00:07:20]`).  
- **Sequential single-item prompting:** Asking an agent for one small change at a time and waiting leads to frustration; generating many variations in parallel works better (`[00:09:20]`–`[00:09:30]`).  
- **In-office dictation awkwardness:** Voice dictation in a shared office was "very annoying" when another co-founder was dictating nearby (`[00:11:30]`–`[00:11:40]`).  
- **Legal spin-off constraints:** The legal spin-off process was a "huge pain" and prevented hiring or granting options for a full year (`[00:05:00]`).

## 7\. Topics

- design  
- implementation  
- code review  
- testing  
- deployment/rollout  
- monitoring/incident  
- cost  
- org adoption  
- autonomy/trust

## 8\. Unclear / ASR Notes

- `[00:01:00]` "Thorston Ball" — refers to Thorsten Ball \[unclear spelling in ASR\].  
- `[00:03:40]` "AMP has orbs" — \[unclear\] whether "orbs" is a specific Amp feature name or an ASR artifact.  
- `[00:04:10]` "Adam Wan who's the uh tailwind guy" — refers to Adam Wathan \[unclear spelling in ASR\].  
- `[00:06:40]` "Hamish" — \[unclear\] exact full name/spelling.  
- `[00:15:20]` "Alex Keer" — \[unclear\] exact surname spelling.  
- `[00:13:50]` "closing a and that deal" — \[unclear\] missing word(s) after "closing a".

## 9\. Full Transcript

```
[00:00:12] all right uh there was a moment in January of 2025 when I was just coding and
[00:00:20] I wanted to see what if you just make an agent this was before Claude code and it was like the dumbest stuff ever it was like change its background color but it just blew my mind when
[00:00:30] I saw an agent actually work for the first time it ran commands it looked at itself it gave itself its own feedback loops that blew my mind and
[00:00:40] I had this sense I think that everyone has when they first see an agent that everything is going to change after that everything is going to change about how you build software i think we've all felt that
[00:00:50] everything is going to change about how you form companies to work on software and how you sell software how you distribute software all other work is going to change and it was just an
[00:01:00] absolutely crazy crazy moment um I was actually at the Frankfurt airport with Thorston Ball on our team um he wrote that compiler book anyone who knows Thorston
[00:01:10] on our team yeah he's a cool guy um we were just like mindblowing at the Frankfurt airport and we knew that everything was going to change we didn't know where this was all going to go
[00:01:20] but we just wanted to go we just wanted to go run at it so inside of source graph which was a 200 person enterprise software company I was the CEO
[00:01:30] and we made code search we decided to just start building this to tune out everything else and just start building this thing not go to sales calls not go
[00:01:40] to like exec meeting none of that stuff just tune out all the distractions and I was in this position that I think a lot of people say you know wow you know I'm a software developer
[00:01:50] at a company and I want to change i want my company to be more AI forward and I can't um you know I was a CEO and in theory I could change anything i could change teams i could say you don't need to get poll request code
[00:02:00] review uh you don't need to you know do any of the other processes we used to do and yet it was very hard what we did is we ended up taking 20 people
[00:02:10] uh from the company and inside of source graph still we made a little team the AMP team and uh that's what we tried so for those of you who are trying to push back against your company
[00:02:20] to try to make it more agent friendly I have a lot of sympathy for you and I hope you can take away some things from here um I know how hard it is and also have some empathy for your
[00:02:30] CEO too it's hard for them too this is a really hard kind of change and transformation but we knew that there are some things that were going to change and this all seems kind of obvious now but back in 2025
[00:02:40] early 2025 this idea of enterprise ready you do this thing and then you can build a sales team and go sell it we knew that that was just going to totally die off you had
[00:02:50] to be on the frontier if you had you know a taste of success and then you started doing all the enterprise checklist bullshit to make the median enterprise buyer happy your
[00:03:00] product was going to go obsolete in like 3 months and the whole game had to change nothing mattered other than making it so that the people at these other companies loved your
[00:03:10] product and the CEO the budget was infinite and all bets were off so we knew that we didn't quite know uh all the challenges we'd run into
[00:03:20] um also you know in this world where agents can build a product or build a feature how do you even think about differentiation i mean to this day there's people who say well why is AMP better why is
[00:03:30] you know cloud code better than codeex or whatever and so many people are begging to have the answer in the form of well it's these three features you know uh AMP has orbs which are
[00:03:40] really good cloud agents and we have multiplayer but the crazy thing is you all know that if we can do that if we prove it then any of our competitors could as well you know why even
[00:03:50] play that game like what does it even mean to build and sell software why would you go and hire a sales team why would you go and do anything in the traditional way if you don't even know what it's going to look like in a month and
[00:04:00] if you don't even know how to describe differentiation there's no sustainable differentiation um for AMP you know people end up loving it um but you can even see like um you know Adam
[00:04:10] Wan who's the uh tailwind guy he loves AMP but he's like you know it's one of those things where you can't understand it uh you know it's can't understand why it's good until you use it can you imagine
[00:04:21] having a whole product management team a design team an engineering team that's so disconnected from the actual customers a whole company apparatus if that's the best way that
[00:04:30] you can market a product it's really tough so we knew that we just had to change everything and we we rethought so many things because kind of unintentionally we were
[00:04:40] in under some weird constraints we decided to spin out AMP so for those of you who've been at a company like a small uh you know you're on a small team in a company you're trying
[00:04:50] to do things different you're trying to be the startup within a startup you probably have these fantasies of let's just go off and start a new company well we actually did that we you know did the right thing by investors and employees and everyone has
[00:05:00] ownership in both but we actually spun out and for a year until last Friday we couldn't hire anyone we couldn't grant options the legal spin-off process was a huge pain
[00:05:10] and we were forced to make do with the 21 people that we brought over we didn't have time in this crazy competitive environment to do uh you know we couldn't move as
[00:05:20] as slowly in order to do um you know mandatory pull requests we couldn't have meetings we couldn't have our time be sucked up by enterprises that would need to take you know many months to
[00:05:30] decide on something and so we were forced into this radically different way of working and we also had this environment where every single person on the team has a huge stake in the company and that skin
[00:05:40] in the game that you get when AI makes it so you can operate with way less people skin in the game it's like this spiritual thing for the soul of of great people it makes them
[00:05:50] better at everything they do it makes them grow faster and so this is what we have seen uh this I think when you've seen a company that operates like this without any of that bullshit it's obvious
[00:06:00] how companies like this are going to crush everyone else and how every company in the future is going to look a lot more like that so yeah we spun AMP out and
[00:06:10] we had to figure out a lot of new ways of working with these constraints that we had no idea that we were going to be under and we couldn't hire as I said so as a result while our
[00:06:20] uh this is a log chart by the way while you know all the other big competitors in the space were growing and building old-fashioned companies in order to go and exploit this amazing technology of AI we
[00:06:30] had to stay at 21 people but that was awesome because it was a forcing function for us to work differently and to figure out how can you do so much more with an agent where we we couldn't hire people there's actually one
[00:06:40] guy who was like I don't care that I can't get options for like eight months and I'm gonna come join and Hamish is uh pretty awesome so I want to talk about the ways in which we built AMP
[00:06:50] which is our agent product around the way that these constraints forced us to work and how we grew up around the agent here
[00:07:00] we got rid of all of the other tools we got rid of all of the other things you got to check obviously not Jira no task tracking we don't have a support system everything we do in the
[00:07:10] agent in AMP they're called threads we even communicate in the agent you can say um you know I made a something's bad in the product let's do it the agent can listen to everything and then
[00:07:20] go fix it if you're in like a a local agent that runs on your laptop you can't bring someone else in if you realize you're in over your head really valuable we push
[00:07:30] way too often um and I want to show you know how we actually reduce the risk here because you might say uh let me let me start that again you might say well if you're pushing constantly
[00:07:40] then how do you not take down the site all the time and the difference is when you can push and you can do it any time a day just by yourself you can chunk up your
[00:07:50] work into way smaller pieces before you're going and doing a big change you can go and say "Let me add the logging to make sure that my understanding the agents understanding the system is correct let me push a little change a
[00:08:00] little change you know and then the agent can monitor it for an hour then push the next change." You can run a whole shadow system side by side with the old system to see does it compute the exact same results in every single case
[00:08:10] and that way of working actually reduces the risk because by the time you know you finish the old way of doing it and the pace that things have to move these days and
[00:08:20] what your customers expect you probably forgotten what you're building and it just totally sucks um let me give us some more hats who wants some more hats all right there we go
[00:08:31] sorry the one guy who's on his laptop that's a lesson right there we go all right um
[00:08:40] another thing is making it so the agent is able to irrefutably prove what uh the the thing it's building is correct um there's a lot of ways it can do
[00:08:50] this turns out they're really good at proving these things so if you're trying to remove like jitter in the UI make sure that when you load it's like nice and crisp you can ask the agent to do something that no human would ever have
[00:09:00] the patience to do which is take every single frame and compare them visually and that's what I did here you can ask the agent to go make a ton of different versions of something you
[00:09:10] can never ask a human to like you know if you ask a designer go make nine iterations or nine styles of this they're going to get really annoyed i know because I've worked with designers and I know they don't like that but for the agent
[00:09:20] yeah you know you can have it make a ton of different things this is the uh waveform for dictation in AMP and this is one of the solutions that people who say "I don't like waiting on my agent." You know they're
[00:09:30] asking for one thing at a time and then they say "Make this little change you shouldn't do that go have it make a ton of things at once and you're going to get a lot more done we have this magical
[00:09:40] system where if you report a bug in AMP has anyone here reported a bug in AMP all right cool uh I apologize for the bug but we
[00:09:50] have a system that is a full loop where when you report a bug we will fix it of course you know Android app we'll fix
[00:10:00] it obviously with the agent i think everyone does that now i'm mostly everyone a lot of times still the engineers are different from the support team which is kind of crazy um we'll send an email to the person
[00:10:10] thanking them we give them free credits which is always kind of nice i think it sucks i think it sucks when there's a bug in a product and the company doesn't apologize i just think that's like morally wrong
[00:10:20] and then what we'll do is we'll go through the logs and this is something that no human would ever do by themselves we'll see everyone else who was affected by that issue because where there's smoke there's fire
[00:10:30] so you find the 17 other people that hit that same obscure error they remember it probably and you proactively tell them "How many times have you gotten an email from some product that says "Hey
[00:10:40] I know that you saw an error yesterday and that was really annoying i'm really sorry about that here's $10 we fixed it." And by the way that it's a self-perpetuating cycle where then people who get that know that you care and they're going to
[00:10:50] send more feedback in the future and then you ship those all out and then you know boom and that's the cycle that people talk about vibecoded products
[00:11:00] being junk amp is basically 100% built with AI and people say it's very high quality and this is one of the things that you can do differently with an agent but there's no way
[00:11:10] in hell you could do this if you had to go through a PM or go to the team that owns this bug and the designers each time um dictation who dictates to their agents
[00:11:20] yeah wow that's that's pretty good that's a lot more than I thought it is the fastest way to get bits of information from your brain to the agent
[00:11:30] and uh I think that there's probably something around it uh ushering in the return of remote work because I was just in an office today with um
[00:11:40] another AMP co-founder dictating and it was uh very annoying um dictation if you're not doing it yet you got to do it just overcome the embarrassment
[00:11:50] uh you know uh channel Nathan Fielder and uh tell yourself that you can withstand any amount of awkwardness as you talk we've hooked up our agent to a lot of different tools
[00:12:00] i think a lot of companies have gotten here you know to this point we've been doing this in production for a long time and what we found is the more that
[00:12:10] we start using these tools where just the agent is using it directly we don't even need the software product on the other end and it's a very small number of products that we think actually have sticking power for us
[00:12:20] so um you know we built some um new things in AMP for example a CRM and a year ago you heard people talking about oh no one's going
[00:12:30] to vibe code Salesforce from scratch and yeah that's totally true why would you want to it's have you ever used it you would you be proud if you vibe coded that and that came out the other end and also you've
[00:12:40] used like 2% of the features of Salesforce so actually you know this people ridiculed this idea but actually would you code the
[00:12:50] 2% subset of Salesforce features and then another 2% that integrate with the rest of your stack in the most perfect way because the agent is so good at that
[00:13:00] and that you know 4% of Salesforce total that's like the easy shit and you know what you want out of that better than Salesforce and you certainly don't want to spend your time talking to some Salesforce product manager
[00:13:10] and hearing from them i'm going to advocate with my PM and my executive team to get that on our Q4 roadmap all that bullshit so compared to that it's actually
[00:13:20] getting easier and easier to just build the tools that you want from scratch and this goes back to some of the existential kind of dread but also
[00:13:30] mindblowing feeling that we felt when we first tried an agent this is what we kind of thought would happen that it would change everything about the software industry
[00:13:40] if Salesforce which is like the king cobra of SAS they have the most reliable customers most reliable renewals all that they like invented the category
[00:13:50] if we're starting to see you know why would we use them well everything is starting to fall and all of SAS starts to break down if you can no longer assume that you
[00:14:00] can pay a salesperson 100K for closing a and that deal is going to last for 10 years and it's going to get bigger by a little bit not all of that is called into question now so if you're
[00:14:10] at a software company and that is how you ultimately make money and you're trying to ring the bell you're trying to raise the alarm here
[00:14:20] uh absolutely raise it and get out of the cage that you are in because uh in my opinion once you have
[00:14:30] seen how the new kind of companies that are two orders of magnitude smaller where everyone can do everything and where everyone has skin in the game then you know you don't want anything else and so this is what
[00:14:40] we call this new kind of company where you know we take that old or chart and now we just got 21 people on AMP everyone
[00:14:50] talks to customers brady is this guy who is an SDR at source graph really smart guy i love the guy and one day he's like I'm going to make a wire a wire transfer thing so customers
[00:15:00] can pay us you know if it's too big for credit card and I'm and he's like two years out of college and he's just doing that and nobody knows on the other end it's like that old New Yorker cartoon on the internet nobody knows you're a dog
[00:15:10] you know nobody knows that he's an SDR that we're all kind of you know devs and doing everything but you can and you also get people that are really real with customers and I think sometimes customers need real
[00:15:20] talk so Alex Keer on our team you know just today uh he was like "Hey you know to a customer who wanted our stuff that sounds like we're just going to get bogged down in a bunch of BS and I
[00:15:30] don't think that's a good use of anyone's time." If you can get to a place where you have people that feel empowered to say that and to truly say the best thing for the customer that's great you're not going to get that out of a salesperson who
[00:15:40] is commissioned we have this some people's favorite part uh we have one meeting per week and then everything else the guidance is follow your energy um you couldn't run
[00:15:50] most companies like that but if everyone at the company has a massive stake in the company you know take 100% divide it by 21 you know and all that you can actually
[00:16:00] trust people because again when people have skin in the game it makes them better at everything they do it's like an incentive to make them think whole company to make them do more to make them work harder
[00:16:10] and that's why I included uh Saturday and Sunday as well on this and we are shipping uh just you know so much more um I think that you know AMP for many
[00:16:20] people is a product that they love we also have a great business and we're serving as proof that this new kind of company that is profitable that's more than 100 million ARR
[00:16:30] that is doing so on a dollar in dollar out you know basis that's 40 to 50 times more efficient than old-fashioned companies here that that that can work and
[00:16:40] so if this is appealing to you if you want to push your company in this direction if you want to go start a company like this then um reach out i'm happy to help and my
[00:16:50] guidance is just get out of the cage i've heard from so many people who say "I hate that there's a gossip channel with the people at my company we're all talking about the change." You know what the the
[00:17:00] longer that you are in the gossip channel the longer that you are at a company getting paid a lot of money and you're really smart and you're not doing shit about it you're starting to become part of the problem and the longer that you let yourself
[00:17:10] be just a developer when agents have completely changed the game you're really hurting yourself so if this is you know the one thing that you
[00:17:20] take away just get out of that cage let agents really shape how you work and get to a company that's willing to be shaped by the agents thank you
[00:17:30] and um if you want to try AMP you can get up there you can copy that i've got more hats so find me afterwards and I'll probably be getting dinner at Chipotle or something so come find me if you want
[00:17:40] to uh chat about all this stuff all right thank you all
```

