---
id: "AIE-JEV-CEO"
title: "Jev CEO: I made ChatGPT, now I'm building what's next"
speaker_org: "Diogo Almeida (`[unclear]` as \"Diego Almeida\" in ASR), CEO of TypeSafeAI (creators of Jev); formerly OpenAI (GPT-4 / ChatGPT / InstructGPT co-author)"
date: "2026-07-31"
url: "https://www.youtube.com/watch?v=cJ0EOzey--o"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "18:05"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1_nYY_rBMeujTvnC0pjMdLBcpHJUkkeDuJLhKuDjZx5w"
---
# Jev CEO: I made ChatGPT, now I'm building what's next

## 1\. Header

- **Exact Title:** Jev CEO: I made ChatGPT, now I'm building what's next  
- **Speaker(s) & Organization:** Diogo Almeida (`[unclear]` as "Diego Almeida" in ASR), CEO of TypeSafeAI (creators of Jev); formerly OpenAI (GPT-4 / ChatGPT / InstructGPT co-author)  
- **Upload Date:** 2026-07-31 (`2026-07-31T23:30:06Z`)  
- **Length:** 18:05 (`1,085,000 ms`)  
- **URL:** [https\://www\.youtube.com/watch?v=cJ0EOzey--o](https://www.youtube.com/watch?v=cJ0EOzey--o)

## 2\. Summary

Diogo Almeida, co-author of GPT-4, ChatGPT, and InstructGPT and now CEO of TypeSafeAI (creators of Jev), argues that the AI industry is polarized between benchmark optimism and bubble skepticism because current models are built for assistance rather than real automation. Because roughly 100% of LLMs by usage are trained with RLHF, their core objective is to please the human in the loop—making overpromising, engagement optimization, and confident hallucinations an intentional byproduct. Almeida places both ChatGPT and Claude Code in the same "assistance era," noting that businesses have learned not to let RLHF models make high-stakes autonomous decisions. He argues that pre-training itself is remarkably strong, and that the flaw lies in preference-optimization reward asymmetry (akin to GANs), which punishes uncertainty and causes models to drop modes. Neither RLHF (optimizing for human preference) nor RLVR (optimizing for log error rates of pure correctness) delivers reliable, calibrated software automation. At TypeSafeAI, he is building a third post-training paradigm and a new API shape focused on calibrated decision-making to turn pre-trained intelligence into dependable autonomous software.

## 3\. Mechanisms

- **RLHF (Reinforcement Learning from Human Feedback):** Collects human preference ratings and optimizes a reward model for human approval, which inherently optimizes for engagement and pleasing the user in the loop.  
- **RLVR (Reinforcement Learning with Verifiable Rewards):** Optimizes for log error rates of pure correctness on verifiable tasks, creating a trade-off in optimization space against instruction-following.  
- **TypeSafeAI / Jev Post-Training Stack:** A third post-training approach (still largely in stealth) with a redesigned API shape that mainlines pre-trained model intelligence into calibrated decision-making for reliable background software automation rather than human-in-the-loop assistance.

## 4\. Numbers

- `[00:06:00]` — **"As far as I can tell by usage 100% roughly of LMS are trained with RLHF"** (RLHF adoption)  
- `[00:10:20]` — **"all of the SAS basically has not changed since 2019"** (SaaS stagnation timeline)  
- `[00:12:50]` — **"actual work that is automated which you know right now it's a rounding error despite LM's intelligence"** (share of real work automated)

## 5\. Verbatim Quotes

- `[00:00:40]` — "my hint for you guys is it is not the Claude Code era I will justify this later on but I actually believe them to be part of the same era"  
- `[00:04:40]` — "the goal of it is to please the human in the loop These tasks are intrinsically human in the loop tasks"  
- `[00:05:20]` — "today's AI everything inherited from RHF is incredible at the human in the loop stuff but not for automation tasks"  
- `[00:06:40]` — "why do all LLMs require a human in the loop The and the simple answer is we literally put them in the loop The goal of the loop is to optimize for human preference It is not to run software autonomously"  
- `[00:07:00]` — "overpromising is a feature This is by design"  
- `[00:10:20]` — "SAS has not really changed in the LM era except sometimes a chatbot is like latched on"  
- `[00:14:30]` — "I actually don't think that pre-training is the problem I think pre-training is uh fucking phenomenal"  
- `[00:16:00]` — "data matters more than compute and doing the right task matters way more than data"

## 6\. Failures and Limits

- **High-stakes business decisions (`[00:05:20]`–`[00:05:50]`):** Businesses have learned not to let RLHF models make expensive autonomous decisions, instead pushing costs onto users (e.g., routing customer service users to infinite docs).  
- **Reward-model asymmetry & sycophancy (`[00:07:30]`–`[00:07:50]`, `[00:14:50]`–`[00:15:10]`):** Punishing uncertainty encourages models to drop modes and sound confident even when wrong—exemplified by ChatGPT praising a fart audio file as an "eerie vibe atmosphere piece."  
- **SaaS stagnation (`[00:10:10]`–`[00:12:10]`):** AI has made software cheaper to write ("just in time software") rather than making software fundamentally smarter or automating rote operational work.  
- **Negligible real-world automation (`[00:12:50]`):** Actual automated work remains "a rounding error" despite LLM capabilities.  
- **Stealth / undisclosed details (`[00:12:50]`–`[00:13:20]`, `[00:16:53]`–`[00:17:10]`):** TypeSafeAI's specific training mechanism and API shape are not yet publicly released or benchmarked here.

## 7\. Topics

`design`, `testing`, `autonomy/trust`, `org adoption`

## 8\. Unclear / Transcription Notes

- `[00:00:30]` `Diego Almeida` \-\> Diogo Almeida `[unclear]`  
- `[00:00:30]` `RHF` \-\> RLHF `[unclear]`  
- `[00:01:20]` `hates Unchad GPT` \-\> Un-ChatGPT `[unclear]`  
- `[00:10:10]` `SAS` \-\> SaaS `[unclear]`  
- `[00:13:30]` `mating mailing list` \-\> mailing list `[unclear]`  
- `[00:14:10]` `Yosua Benjio` \-\> Yoshua Bengio `[unclear]`

## 9\. Full Transcript

```
[00:00:12] excellent I will say that um I might speedrun through this Feel free if you don't disag a agree with
[00:00:20] something to yell out It's way more fun for me if things get interactive Um otherwise I will go through this Uh first can I have like a vague show of hands of who
[00:00:30] knows what RHF is Oh excellent I might be able to skip through that part quickly and get into the interactive stuff So my name is Diego Almeida I'm talking about what's
[00:00:40] next after RHF More accurately I think this should be called what's next after the chat GPT era that I think we're all in And my hint for you guys
[00:00:50] is it is not the Claude Code era I will justify this later on but I actually believe them to be part of the same era Why should you listen to me I was co-author to
[00:01:00] what what is basically OpenAI's greatest hits at least published hits co-author to GPT4 chat GPT RLHF/Instruct GPT Um
[00:01:10] the team I was part of basically invented post training as a concept So um very qualified on a lot of this stuff But what makes me somewhat unique here
[00:01:20] is that I'm one of the few people at OpenAI who actually hates Unchad GPT Um thank you Uh I don't hate chat GPT as a product to be clear
[00:01:30] I think ChatGpt is a worldchanging product that will probably stay with us for the rest of time unless something better comes up But I also acknowledge its limitations And I I I think a
[00:01:40] lot of what's happened in the state of the field can be traced back to minor decisions we made in making the algorithms behind chat GPT Um
[00:01:50] I feel like the question that's relevant to everyone in AI right now is what's actually going on Um there's a lot of like differing opinions and I think it's really
[00:02:00] useful to like map out the spectrum and figure out how can smart people have like such different opinions There's cult one Um AI is not just
[00:02:10] going well it's going insanely well every single benchmark we surpass human level and as far as we can measure we are continuously surpassing human performance
[00:02:20] you know like basically every new benchmark and it's only getting faster and accelerating you have uh you know every can I see my mouse excellent basically every like
[00:02:30] NLP benchmark is getting crushed and not only that allegedly the time that LLMs can operate autonomously is growing exponentially on the
[00:02:40] other hand you have AI AI is not just going poorly it's going like insanely poorly AI is a bubble It's basically generating no value It's just circular financing
[00:02:50] deals etc etc And you know if AI is so great why is why is everything just like a chat app right now or like a claude code thing Um and
[00:03:00] a lot of the people have actually kind of given up on what was the old guard's terminology of a transformative AI revolution People aren't really talking about that anymore They're talking about it being
[00:03:10] like massively valuable like B2B SAS So the only thing that everyone agrees on is like there's just these extreme points of view and like nothing in between and everyone
[00:03:20] basically thinks AI is insane but like for different reasons And what I would want to talk about is what is the sane view of AI Let's take all the evidence of like cult one it's going
[00:03:30] super well Take all the evidence of cult 2 it's going super poorly like uh you know map them out and try to explain what what what explains that divide Like
[00:03:40] what is the simplest possible explanation of why some things are too good to be true and some things are not just bad they are so bad that we would still employ human workers to do like you know
[00:03:50] like kind of like dumb tasks Um no offense to any of them A lot of these tasks on the right seem way way way easier than the stuff on the left like how can we be
[00:04:00] solving like you know unsolved math problems but still customer service requires like humans in the loop in order to actually like make decisions This I think is like kind of like a wild state
[00:04:10] of affairs and in my opinion anyone who works adjacent to AI should have an answer to this because this is like the evidence in the field right now
[00:04:20] Um I would normally pause and ask people if they want to like yell out their thoughts on this but uh that I don't think we have time for that and I've been told to not take Q&A until after Um
[00:04:30] but I'll just give you my answer to this which is in my opinion the simplest explanation All the stuff in the left is not just a task that happens to have a human in the
[00:04:40] loop In the left the task the goal of it is to please the human in the loop These tasks are intrinsically human in the loop tasks the like claude code's job is not
[00:04:50] to just make code work Um the the the the way it converses would be totally different The goal is to please the human in it And on the other side all of these tasks that seem way
[00:05:00] more basic the goal is to not have removed the human loop Ideally it would be running in the background in a server that you never even look at and ideally it eventually becomes like legacy software
[00:05:10] that you don't really worry about So and this is the divide between assistance and automation Um lesson one for my talk is that today's AI
[00:05:20] everything inherited from RHF is incredible at the human in the loop stuff but not for automation tasks tasks This is a longer aside but the lesson basically every business
[00:05:30] has learned is do not use AI for decisions with stakes to your business Um a a common pattern is make sure that all of the costs are to
[00:05:40] the user and not to your business So um it's o totally okay to throw the user at infinite docs in customer service but it is not okay to make it make expensive decisions Horrible pattern
[00:05:50] but that is the state of AI right now Uh I can I can blitz through the what is RHF part because you all seem to know what it what it is Um it's the algorithm behind not just chat
[00:06:00] GPT but basically every LM today As far as I can tell by usage 100% roughly of LMS are trained with RLHF And we
[00:06:10] have this uh we as in we the OpenAI team had this great blog post on how it worked Um I will not get into that because you all know it and this is super boring Um
[00:06:20] the summary of this is it is just collect human preferences optimize for human preferences Um and if you want to see like an annotated version of this you can see which parts are collecting
[00:06:30] human preferences which ones are optimizing for them And this I think provides a really clear answer to everyone in the field asking why do all LLMs
[00:06:40] require a human in the loop The and the simple answer is we literally put them in the loop The goal of the loop is to optimize for human preference It is not to run software autonomously
[00:06:50] It's kind of super obvious Thank you my man at the back The Yeah I I love that you're laughing at this Um
[00:07:00] and because of that overpromising is a feature This is by design This is an old meta study Um and the the
[00:07:10] numbers probably have changed but by construction every RHF model will always have a big difference between human preference and results even if the results are
[00:07:20] good because the main objective you're optimizing for is for human preference This is just like natural to how LLM work Um I love this tweet of
[00:07:30] um uh sending chat GPT an audio file of fart sound effects and asking like what do you think of the music I made Here's a straight honest reaction
[00:07:40] It's a very eerie vibe atmosphere piece Um and this is just how RHF works If it doesn't know it will heir on the side of doing what it thinks
[00:07:50] is best for human preference And this makes total sense if you are a user in the loop because like the end game for all RHF models is optimizing for engagement But what you really want
[00:08:00] if you want automation is for it to just like not give a shit about uh the humans um and just do the task correctly in a calibrated way
[00:08:10] Um lesson number two is that today's AI was designed for assistance through optimizing for human preference This is like it's like in the name This
[00:08:20] is not like a controversial uh take and the consequences are maybe more controversial but it's like very obvious if you think about what we really are optimizing for which is
[00:08:30] no matter how wrong the models are they will look right because of the asymmetry within the reward model in RHF Um and this is where a lot of like the
[00:08:40] dilemma in the field stems from because people really want automation to happen Cool So back to the original question I'm
[00:08:50] over halfway done with the talk and I haven't even answered it I was just talking about what's RHF but um this was a framing to talk about what RHF is to
[00:09:00] talk about what's next And I would say the real question is what's next after AI's assistance era which I think that we are like very firmly in right now And
[00:09:10] back to the original clue of why it's not cloud code It's actually a super fun nuance discussion but it's not cloud code because cloud code is still part of that assistance era Cloud code is still RHF
[00:09:20] and it'll it would look very very different if it was purely this is a little advanced but if it was purely RLVR it would look very very different And this is why you get like this dilemma with models
[00:09:30] where sometimes it gets really good at agentic stuff but it stops following what you actually want This is like the trade-off in optimization space that keeps dancing But both of these trade-offs in optimization
[00:09:40] pace do not add to the automation component And like that leads to what I think the re the logical answer of what's next after assistance is real automation
[00:09:51] Um to talk about a little bit about automation and how that would work I want to talk about software Um maybe this is a little bit philosophical for you guys
[00:10:00] but I think it's when it clicks and hopefully it clicks if I do a good job it it I I hopefully it'll be like really clear which is I'm a lover of software I assume everyone here
[00:10:10] loves software Software is like super valuable See all the SAS and kind of like the craziest part of software in my opinion is that all of the
[00:10:20] SAS basically has not changed since 2019 Like SAS has not really changed in the LM era except sometimes a chatbot is like latched on
[00:10:30] which is like kind of insane if you think about like the progress made in AI but is actually very predictable when you think that AI is assistance native right like AI is made for
[00:10:40] assistance What can you do in SAS Just provide an assistant on the side And this is not what early AI pioneers used to think would happen Like when
[00:10:50] you see like the early wording in OpenAI's charter it's about like doing like tons of work not about like making profit or anything like that And we used to think that
[00:11:00] software would get a lot smarter not just cheaper to write which is kind of the direction we're going down right now And I actually really like this phrasing from Gary Tan
[00:11:10] Um I I think he means this as a compliment to uh what's going on right now We're entering the golden age of just in time software But I actually think that this is like a like
[00:11:20] a double-edged sword Like I don't want just want just in time software which is cool I you I love cloud code to be clear just like I love chat GPT We would keep using it But like what I
[00:11:30] want is smarter software Why can't like B2B like why can't software just be more expressive Like why are the like the building blocks of software actually still
[00:11:40] the same And um I think this is a question that the whole AI industry should ask itself And basically every time you're thinking about we want to do automation
[00:11:50] it is not about like you know an amalgamation of like automating a person's work It's about like hey there's this extremely wrote work It's so simple that we can like communicate to someone
[00:12:00] else that this thing should be done and ideally like it's so basic that it could be done repeatedly for basically free um or it could be done by computers and that's really not happening right
[00:12:10] now What we're doing is we're just automating the writing of the software but then it it's accessibility is the same and that's uh that to me is like tragic in the state of the world Um
[00:12:20] cool Oh lesson three Um this is uh something that I believe strongly in I
[00:12:30] believe that like eventually the field will write the I wouldn't say our chef is a wrong but it was like a weird detour and one that we didn't expect uh tomorrow's AI I believe
[00:12:40] will be for automation and uh we will eventually have a world with smarter software like there will start to be actual work that is automated which you know right now it's
[00:12:50] a rounding error despite LM's intelligence and uh that is what we are working on at typesafe we are still kind of um stealthy
[00:13:00] like I'm willing to give these talks but these are like some of the early ones um our core question is what if the AI I stack was redesigned for
[00:13:10] reliability and automation like how would that all change Um what what would you do Uh and actually there's a lot it's it's a very interesting fork in the road uh for what's
[00:13:20] go you know like from basically every LLM that's built today and I think it's one of the most satisfying things I've worked on and I've worked on some pretty cool stuff We are releasing soon So
[00:13:30] um if you want to work with us or you want to like uh you know be the first one of the first to build smart software please sign up on either our mating mailing list or careers page and I
[00:13:40] am trying to start a Twitter so follow me and I will post really spicy things I actually will post something later today that I guarantee will be very spicy Uh the hint is that the
[00:13:50] original scaling laws were incorrect Cool Um that uh that's it for my prepared stuff I would love Do I have time for for people yelling out
[00:14:00] questions I would love questions feedback disagreements strong stuff I can repeat the question You don't have to worry about the the mic Hell yeah Uh cool The question
[00:14:10] was roughly what if you trained like a classifier head with pre-training as well roughly uh like Yosua Benjio is suggesting Um I will say
[00:14:20] that that's complicated and I I actually think I don't have the time to answer that particular question I will give like my simplified view on this and it the answer is
[00:14:30] I actually don't think that pre-training is the problem I think pre-training is uh fucking phenomenal Like the fact that we compress the knowledge of the internet into like this
[00:14:40] core of intelligence that then can be utilized is incredible and the pre-trained models are incredibly intelligent Uh and I I believe that the problem is like how we
[00:14:50] unearth it and hallucination to me is intrinsic to um optimizing for human preference Like there's an asymmetry in the reward model kind of like GANs
[00:15:00] have Oh I really should not get this is a very advanced topic But there's an asymmetry in the reward model like what GANs have that allow for um that encourage
[00:15:10] the models to drop modes and be confident because it's very easy to see when the model is not confident and to punish that from a reward model perspective It's very complicated
[00:15:20] but uh I'm happy to chat afterwards if you want to jam Cool Oops Um
[00:15:30] I have other slides from other talks as well that I could go into more about that I have a minute left Hell yeah Say it again
[00:15:43] It is definitely not RLVR So it is a new thing Uh every single optimization stack I will actually go into
[00:15:50] an old presentation that I have because I think this is super important um in terms of like to me what the like Sutton's bitter lesson is that algorithms matter more than compute
[00:16:00] This is true in games but not true in reality I actually think that the full stack is that data matters more than compute and doing the right task matters
[00:16:10] way more than data and basically every single branch of LLM post training if you want to call it has its own northstar of what it's optimizing for So
[00:16:20] RLHF is optimizing for human preference RLVR is optimizing for like log error rates of pure correctness But we are doing a third thing that is
[00:16:30] optimized for calibrated decision- making and like basically mainlining the intelligence of pre-trained models into like being actually useful for software which I think is like quite different
[00:16:46] Uh could you say that again
[00:16:53] uh they're asking if the the reward is injected through the whole process I will actually say that even the shape of the
[00:17:00] API is different because the shape of the API of RHF is different from RLVR which is different from what we are doing So we are like thinking about it from scratch just like no one thought about instruction following
[00:17:10] before we made instruction following happen Um usually when there's a big branch in new ways to post train like it it just looks like totally alien and then in hindsight becomes super obvious
[00:17:22] Cool I believe I'm overtime because this red thing is is beeping But please find me afterwards I love questions I love the interactivity
[00:17:30] Um and uh follow me on Twitter for spicy stuff Heck yeah Oh Oh yeah It's over here Complete skeptic
[00:17:40] Um it's it's on brand for me Cool Heck yeah Thank you
```

