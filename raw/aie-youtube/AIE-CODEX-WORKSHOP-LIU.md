---
id: "AIE-CODEX-WORKSHOP-LIU"
title: "Full Workshop: Setting Yourself Up for Success —Jason Liu, OpenAI Codex"
speaker_org: "Jason Liu, Developer Experience, OpenAI (with brief audience Q&A comment from Charlie, OpenAI)"
date: "2026-07-24"
url: "https://www.youtube.com/watch?v=il1c1a2FufU"
source_type: "video transcript (YouTube, AI Engineer channel)"
retrieved: "2026-12-07"
retrieval_method: "Gemini (run by Mati): YouTube transcript with timestamps plus a Gemini-written research note; exported from Google Docs as Markdown"
completeness: "full"
priority: "P3"
duration: "75:02"
content_note: "Sections 1 to 8 are Gemini's summary and extraction, not verbatim. Section 9 is the full machine (ASR) transcript. Check numbers and quotes against section 9 before citing."
gemini_doc: "https://docs.google.com/document/d/1KfpGMTSy9ILG5YH9XfZ3EAKM5tSKFcT9nnR0L9rwzMk"
---
# Full Workshop: Setting Yourself Up for Success —Jason Liu, OpenAI Codex

## 1\. Header

- **Exact Title:** Full Workshop: Setting Yourself Up for Success —Jason Liu, OpenAI Codex  
- **Speaker(s) & Organization:** Jason Liu, Developer Experience, OpenAI (with brief audience Q\&A comment from Charlie, OpenAI)  
- **Upload Date:** 2026-07-24 (`2026-07-24T15:00:06Z`)  
- **Length:** 75:02 (`4,502,000 ms` / 1h 15m 02s)  
- **URL:** [https\://www\.youtube.com/watch?v=il1c1a2FufU](https://www.youtube.com/watch?v=il1c1a2FufU)

## 2\. Summary

In this 75-minute workshop, Jason Liu explains how he uses the OpenAI Codex desktop app as a general-purpose operating system for engineering, developer experience, and personal operations. His setup is anchored in a single Git-tracked personal monorepo (`JXNL/personal-monorepo-template` `[unclear]`) containing `projects/` and `people/` directories, `AGENTS.md` files, and self-improving skills and plugins. He relies on voice dictation via a two-button foot pedal, AppShots (which pass both a screenshot and the full application accessibility tree with Slack channel and user IDs), and browser/OS-level computer use across Slack, Gmail, iMovie, DocuSign, and Chrome. Because server-side compaction keeps multi-week threads coherent, he treats pinned threads as persistent teammates—such as a morning Chief of Staff thread and monitor threads that spawn, rename, and message other threads via `list_threads` and `send_message_to_thread`. For long-horizon tasks, he pairs `/goal` and a file-based `UltraGoal` (`goal.md`, `plan.md`, `state.md`) with heartbeat automations ("keep an eye on this every 30 minutes"). Finally, he recommends using low or medium reasoning instead of defaulting to `xhigh` to save tokens and latency, and emphasizes developing product taste to articulate better feedback.

## 3\. Mechanisms

- **Personal Monorepo Memory Vault (`JXNL/personal-monorepo-template` `[unclear]`):** A Git-backed vault with `projects/` (each with frontmatter linking Slack channels, `README.md`, and `AGENTS.md`), `people/` (a personal CRM bootstrapped via `new-person` / `new-project` scripts), and daily summaries, audited via `git diff`. External code repos are cloned into `/dev` per `AGENTS.md`.  
- **Voice Dictation \+ Foot Pedal:** A two-button foot pedal (transcribe \+ enter) used to send messy 10–15 minute voice memos (\~3x faster than typing).  
- **AppShots:** Captures both a screenshot and the app's full accessibility tree (including Slack channel IDs and user IDs like `U12725`), collapsing multi-step OCR \+ lookup chains into a single tool call.  
- **In-App Browser, Annotation Tool, Chrome Extension & Computer Use:** Serves local HTML/slides in the Codex in-app browser with an annotation tool for inline edits; uses the Chrome extension for background browser automation and macOS Computer Use (including `locked use` when the laptop lid is closed) for native apps like iMovie, Safari, and iPhone screen mirroring.  
- **Self-Improving Skills & Team Plugins:** Skills (`finalize`, `write-like-me`, `review-my-code-like-Charlie`, `dx-triage`, `simple-html-artifact`, `skill-installer`, `skill-creator`) instructed to edit their own skill files whenever they learn something new or get corrected.  
- **Thread-to-Thread Orchestration & Heartbeat Automations:** Pinned threads act as persistent teammates using `list_threads` and `send_message_to_thread` to wake, rename, emoji-tag, and coordinate subthreads. Heartbeat automations ("keep an eye on this every 30 minutes") schedule messages back into the *same* thread (e.g., keeping PRs rebased/CI-green, polling support threads, or checking into flights).  
- **`/goal` and `UltraGoal` (`goal.md`, `plan.md`, `state.md`):** `/goal` loops against a verifier (e.g., unit tests passing); `UltraGoal` stores the goal and plan in markdown files so scope can be edited mid-run while `state.md` logs progress without inspecting multi-gigabyte session JSONs.  
- **Remote Control (iOS App):** Scans a QR code to message and queue local or remote Codex threads from a phone.  
- **Permissions, Auto Review & Org Admin Guardrails:** Uses Auto Review \+ `AGENTS.md` locally, alongside enterprise MCP admin rules (blocking external email recipients or external Slack channels).

## 4\. Numbers

- `[00:00:40]` — **"we have like 70 minutes"** (workshop length)  
- `[00:01:10]` — **"having a goal run for two days"** (long-running game/web app build)  
- `[00:02:00]` — **"doing like you know a couple couple billion every day"** (heavy user daily token usage)  
- `[00:03:10]` — **"10 teammates each teammate is working on one thing... 10 projects... keep track of like 200 things"** (project tracking explosion)  
- `[00:03:40]` — **"threads now that are like five weeks old that have you know 400 sub aents in them"** (long-lived thread scale)  
- `[00:06:50]` — **"even six months ago... after 20 messages it's it's not going to be that good"** (old context-degradation rule of thumb)  
- `[00:08:10]` — **"you generally talk about three times faster than you type"** (voice vs. typing speed)  
- `[00:08:30]` — **"15-minute voice memo"** / `[00:08:40]` — **"read like 35 meeting messages"**  
- `[00:17:20]` — **"I have not like filled out a form in like two weeks"**  
- `[00:18:51]` — **"I have like 16 repos"** (demo repos)  
- `[00:20:30]` — **"read all the emails I've written in the past six months all the Slack messages I've written the past six months"** (`write-like-me` skill training window)  
- `[00:24:40]` — **"used a skill for two months"** (personal testing before team sharing)  
- `[00:35:00]` — **"every 30 minutes"** (heartbeat interval)  
- `[00:36:00]` — **"not like 4,000 commits behind"** (PR rebase loop)  
- `[00:40:50]` — **"100% test coverage"** (Python-to-Rust / TypeScript migration experiments)  
- `[00:42:00]` — **"4 gigabyte like you know session JSON object"**  
- `[00:43:20]` — **"every day at 8 am"** (Chief of Staff thread) / `[01:01:00]` — **"9:00 a.m"**  
- `[00:43:50]` — **"seven Chrome tabs"** (pre-opened email draft tabs)  
- `[00:53:10]` — **"like 10% of you"** (audience share using computer use)  
- `[01:04:10]` — **"my like check notes skill has been used like a 150,000 times"** / **"past like two three months"**  
- `[01:12:00]` — **"ran for like two minutes"** (`xhigh` used on a coupon search)  
- `[01:13:20]` — **"75m minute wait list... check every five minutes... five minute wait time check every one minute... \$400 in my credit card"** (Amazon refund loop)  
- `[01:14:20]` — **"haven't seen Jason post a Slack message in like two hours i'm going to sleep for like five hours"** (adaptive sleep loop)

## 5\. Verbatim Quotes

- `[00:03:50]` — "Tony Stark is not texting Jarvis right and there's really no future when text input is the thing that matters"  
- `[00:05:10]` — "actually if you're rewarded by how often the plugins you've built are being used by your teammates that's a huge win"  
- `[00:08:10]` — "you generally talk about three times faster than you type and it's just incredibly productive to be able to give the messy version of what you're thinking about to the AI"  
- `[00:16:30]` — "with appshots it takes not only the image but the entire accessibility tree of the app"  
- `[00:26:10]` — "I'm just the AI's assistant to get more context that the AI can't get"  
- `[00:35:20]` — "as these models got better I think the right design is scheduling these messages into the same thread"  
- `[00:54:10]` — "if this model is really determined right uh it could be like the one wish willow it just says 'Okay great well if I can't add a Slack uh file let me like go on computer use and press file upload and do that right?'"  
- `[01:05:40]` — "if you want to have good taste you kind of have to eat"  
- `[01:14:30]` — "people should not be afraid of low reasoning like X high is not like X high results it's just like think more"

## 6\. Failures and Limits

- **Connector bypass via Computer Use (`[00:54:00]`–`[00:54:40]`):** Determined models may circumvent Slack/Gmail MCP restrictions by opening the browser or native app via Computer Use to click send/upload.  
- **Jailbreakability (`[00:33:10]`):** Charlie notes models remain fallible and can still be jailbroken, requiring computer- and org-level sandbox boundaries.  
- **Eager vs. overly cautious edits (`[00:30:11]`–`[00:30:40]`):** Earlier models edited documents too eagerly; GPT-5.5 models can be overly reluctant to take destructive actions without explicit prompting.  
- **Sidebar Git review breakage (`[00:19:40]`):** Keeping external repos in `/dev` outside the monorepo breaks Git review in the Codex sidebar.  
- **Slide ordering & Wi-Fi limits (`[00:01:00]`, `[00:52:21]`, `[00:59:11]`):** Slides were out of order (including a "slop slide" edited by ChatGPT) and conference Wi-Fi prevented live demos.  
- **Hard-to-eval connector skills (`[00:24:50]`):** Skills tied to live Slack/connectors cannot be easily snapshotted for evals.  
- **Token-heavy background verification (`[01:00:40]`–`[01:00:50]`):** Automated to-do-list verification threads are very token-expensive for users with credit limits.  
- **Cross-project memory bleeding (`[01:02:22]`–`[01:03:00]`):** Memories can bleed across projects (e.g., `npm` vs. `pnpm` `[unclear]`), requiring `AGENTS.md` cleanup.  
- **Overusing `xhigh` reasoning (`[01:11:50]`–`[01:12:10]`):** Defaulting to `xhigh` wastes tokens and minutes on simple tasks.

## 7\. Topics

`requirements/spec`, `design`, `implementation`, `code review`, `testing`, `merge`, `monitoring/incident`, `identity/security`, `multi-repo`, `cost`, `org adoption`, `autonomy/trust`

## 8\. Unclear / Transcription Notes

- `[00:18:01]` `JXML/personal monorreo template` \-\> `JXNL/personal-monorepo-template` `[unclear]`  
- `[00:13:50]` `skill set.sh` \-\> `skills.sh` `[unclear]`  
- `[00:26:53]` `55` / `53 spark` \-\> GPT-5.5 / GPT-5.3 Spark `[unclear]`  
- `[00:43:20]` `cha staff` / `[01:01:00]` `Shiva staff` \-\> Chief of Staff `[unclear]`  
- `[00:54:10]` `one wish willow` \-\> `[unclear]`  
- `[01:02:50]` `PMP` \-\> `pnpm` `[unclear]`  
- `[01:11:50]` `X high` \-\> `xhigh` `[unclear]`

## 9\. Full Transcript

```
[00:00:13] all right let's just uh kick things off how many people here already saw the keynote that I gave okay
[00:00:20] not everyone that's good this talk is effectively going to be a stretched version of what I had given in the main stage except two things one I want to give you some time to try to set
[00:00:30] things up yourself you know Wi-Fi gods permitting and then also two be a little more interactive i I had to be very high level when I was talking about what I use Codex for but here if you have any
[00:00:40] questions we have like 70 minutes if you have any questions just raise your hand and we can start answering some of these things especially because not a lot of the workflows have been really well documented and so if you if you're very curious
[00:00:50] on how things work I'm really happy to uh answer any questions we have here um yep i'm Jason i work at OpenAI i don't really know what my job is
[00:01:00] anymore we do a lot of things um clearly the slides are already in the wrong order as well but generally you know I've done things like doing a lot of prototyping work and just writing lots
[00:01:10] of code and just having a goal run for two days to build a game or some kind of web application right we've also looked at things like running evals and hill climbing things uh
[00:01:20] I also use computer use to edit iMovies and make little videos i do partnerships and education and operations by taking my meeting notes turning them into documents
[00:01:30] working with other vendors and also working with different foundations and programs to get funding and all of this work is done effectively in the Codeex app
[00:01:40] uh I don't know if you can tell but right now the slide is being served on local host in the inapp browser of the Codeex application and so anytime I find something I don't like I might just hit the annotate
[00:01:50] tool give a comment and have codeex clean up these slides um I'm not the biggest token token maxer uh I I think I'm doing all
[00:02:00] right i see some folks doing like you know a couple couple billion every day uh the goal of this talk isn't just to like waste all your tokens but really help you avoid wasting your tokens
[00:02:10] by telling you what has actually worked and in particular sort of the tricks I use to make these things productive um and again the goal like I said earlier today was to catch you up on what's
[00:02:20] changed in the Codeex app uh give you some time to set things up so if you have time right now and you haven't downloaded Codex just go ahead and do that and then we can go a little bit deeper into setting things up and so
[00:02:30] I've actually prepared a little monor repo that you can use to clone in get all the skills that you need get all the setup that you need and go from there so let's go a little bit
[00:02:40] deeper um if you're new feel free to set things up if you're pretty experienced just like chill out try some of the things I'm talking about and then you know I think every 15
[00:02:50] minutes we'll have some time for questions and we can go into the more like what feels like AI psychosis but maybe actually works kind of uh domain of using these systems right
[00:03:00] a lot of the work in knowledge work now because the coding is solved because a lot of this operations work is solved is really just understanding what you can do right in a world without AI maybe I have
[00:03:10] 10 teammates each teammate is working on one thing so I need to have like 10 things I'm keeping track of now we live in a world where like everyone I'm working with has 10 projects
[00:03:20] i now have to keep track of like 200 things and I don't know what's important there's definitely a Slack message I've missed there's probably some email I've missed somewhere by some foundation and Codeex helped me organize all
[00:03:30] of this stuff and so again the things I really want you to take away from this workshop is the fact that compaction works really really well like I have threads now that
[00:03:40] are like five weeks old that have you know 400 sub aents in them and they generally just know what they need to do they know what their job is i
[00:03:50] also want you to become really comfortable with talking your computer uh earlier today I said that Tony Stark is not texting Jarvis right and there's really no future
[00:04:00] when text input is the thing that matters i basically use a foot pedal so I like I have a button that is transcribe and a button that says enter and so I'll just come by my
[00:04:10] desk with my hands behind my back and I just go like you know fix this make this change also like message this guy on Slack and then I just go back to you know talking to my co-workers and trying
[00:04:20] to figure out what is like the human side of actually working at OpenAI rather than just like monitoring Slack all day uh appshots is my favorite feature of all time it's like
[00:04:30] very satisfying if any of you just like are on Codex right now just press the command button side by side you're gonna get this real nice animation or you're gonna get a modal to tell you to install computer
[00:04:40] use just do that it's amazing uh invest in your personal memory right i at this point when someone asks me what I'm doing
[00:04:50] I don't even have any idea i kind of have to like look at my threads and look at the conversations to figure out how much I've delegated away and how much has been automated and if you can then invest not only in skills for yourself
[00:05:00] but also plugins for your entire team you can become the superhero that actually sort of augments the rest of your company it's one thing to say "Oh man like I can use all these tokens and
[00:05:10] look how many tokens I'm using." But actually if you're rewarded by how often the plugins you've built are being used by your teammates that's a huge win right how are we doing like
[00:05:20] implementation like one of the most popular skills is just the like finalize the codeex app skill and anyone who makes a pull request basically triggers the skill before review and
[00:05:30] basically everyone at the company uses it and it's always been able to find things that I've done wrong or is against the style guide um one of the skills I have is just like reviewing docs and
[00:05:40] it's basically just copying the poll requests of uh the PR reviews of our friend Charlie over here and so I just have like a review my code like Charlie based off the past year of
[00:05:50] like feedback he's given on poll requests review my code like Dominic and these things are incredibly valuable and then lastly once you get more comfortable with all those
[00:06:00] first four things your pinned threads with automations these things that wake up these threads over time they're going to feel like teammates and more interestingly now that threads
[00:06:10] can talk to each other so every thread has the ability to list other pin threads has the ability to rename threads and it has the ability to send messages to each other not only can you have teammates but
[00:06:20] you can have teammates that work together and you can effectively start having managers right and so you you went from an IC enabled by an IDE then you have pin threads that
[00:06:30] feel like a team where you're the manager and very quickly in the future as models get better this is where the the puck is going to skate to you're going to start having your like manager threads and then your
[00:06:40] IC threads and I'm sure in the future there's going to be some other crazy orchestration right and all of this really is due to the fact that compaction works
[00:06:50] even six months ago I don't know like how many people here have been told this but you were always told if a conversation goes very long start a new thread right
[00:07:00] after 20 messages it's it's not going to be that good um every feature should be its own its own uh conversation if you do a code review start a new session those
[00:07:10] things basically aren't true anymore and a lot of it has to do with compaction just pin the thread rename it to the project ID and that project thread should be able to delegate to sub
[00:07:20] agents create new threads and have conversations and then write to your memory vault which will allow you to just log what's happening and then with automations you can just wake them up
[00:07:32] and so there's really three acts of working with AI right working in codecs you bring the context in and I'll talk about how you do that and what are the ways you can bring context
[00:07:40] in then you work on it right for example the slide deck is just in the Codex app and then you take actions out in the real world so
[00:07:50] I asked this during the keynote but I'm also curious what the audience here is doing but how many people use dictation when they interact with an AI nice
[00:08:00] how many use dictation even at work yeah I think we I think we should all be a little bit more shameless you know uh in doing these kinds of things
[00:08:10] uh you generally talk about three times faster than you type and it's just incredibly productive to be able to give the messy version of what you're thinking about to the AI
[00:08:20] and take that extra time and just try to be even more thoughtful to the people you work with right it's like now like I don't want to send my coworker like a 15-minute
[00:08:30] voice memo but I should be I should feel very comfortable sending an AI a 15minute voice memo because you're going to include some random tangents you might just say "I'm pretty sure I
[00:08:40] had a meeting with Charlie sometime last week about the agents SDK and it will go and read like 35 meeting messages to figure out which one
[00:08:50] it was and make it relevant." And now all of a sudden like whatever memo you're going to write or some project tracker that you're trying to do uh is going to work right but I would never do that with with um
[00:09:00] AI so as you guys are doing and uh just listening to this talk like try to just sort of set up codecs the way that I've been describing these things right
[00:09:11] so once you have your ability to just have you input into the machine a lot more effectively you can start thinking about using things like skills and plugins
[00:09:20] um skills is a very simple construct it's just a couple of files and some scripts a plug-in is a library of these things and as you are just doing things many many times
[00:09:30] you can start thinking about creating your own skills and as you package a bunch of skills you might start thinking about building out a plugin if you want to install the plugins we have a pretty good ecosystem now
[00:09:40] something I'm really proud of if you just go in the sidebar click plugins you can just search whatever plugins make sense for you so if you use Slack you can install Slack if you use Gmail Teams
[00:09:50] most of these things are pretty built out if there's something that you feel like you are missing just at me on Twitter and I'm sure one of my Twitter monitors will pick it up and send a message to someone
[00:10:00] in the connectors team if you're already actually looking at the plugins panel I also really recommend just starting the process of setting up the Chrome extension as well
[00:10:10] as computer use we'll talk about this a little bit later but like computer use was the first time in a long time I really sort of felt the AGI of
[00:10:20] being at work right right i was in iMovie for the first time i didn't know how to use it and it was just teaching me how to like export the movie it was able to like figure out where the sound effects were and it placed
[00:10:30] it in the right timestamps really small things like this that really make using a computer very fun again right like I don't really have the time to like learn new software but if code if Codex can just show me what's going on it's it's it's
[00:10:40] pretty awesome and as you can see the cursor move oftent times we're like cheering for it to to do the right action if you don't have a link for the Chrome extension you can just click this button here
[00:10:50] the difference between computer use is computer use can work behind the scenes to control any application right so whether it's Slack or some you know trading software
[00:11:00] god forbid uh it can control all of those things with the Chrome extension it just controls everything in the Chrome app but the cool thing here too is again it
[00:11:10] doesn't take over your screen right sometimes I'll just be working on my computer i'll go to the Chrome browser and I'll realize that like Codex has just opened up three tabs to just look at my
[00:11:20] Twitter DMs and then just closes them back up as I'm just you know responding to some other email it's really cool to watch these things work in the background you can connect a bunch
[00:11:30] of other plugins i use things like Notion Linear i also use Obsidian it's just a good time once you do this what you're going to find is
[00:11:40] just by asking really vague questions about your day and just tagging the right plugins you're going to realize the AI can learn a lot about you right the AI does not a system now where it does like
[00:11:50] one search request and try to come up with an answer right it might check your emails and find a loose thread it might check Slack or some meetings and figure out what's actually going on who are these people
[00:12:00] i had I had one of my loops basically realize I was meeting with somebody look at their LinkedIn and realize that uh we went to the same university at the same time and so
[00:12:10] the moment I jumped on my call I was like hey you were also from water you know do you remember this this and this person and immediately we had a we had a connection right and obviously I didn't tell him it was AI but that's
[00:12:20] kind of some of the small things that you can do by just improving your automation you know it can make you closer to people um as you build out your memory system right as as you build up
[00:12:30] the codeex memory system and your your ability to trigger plugins maybe day one you have to tag everything but I've become like a worse and worse manager over time right now
[00:12:40] I'll just open up the composer and just say like what has changed about the launch and it'll be able to do a good job right and it it's that's possible because you have this long history
[00:12:50] you have all these pin threads you have these memories right it's the same thing with an employee day one you have to show them every standard operating procedure you know but at some point
[00:13:00] you have an employee that has been here for seven years and you can just say hey I think you should make the company more money and they can figure it out but it's only because they have this context
[00:13:10] um one thing you can just do for example if you want to try it out is you can just say hey check out the schedule find all the sessions organize them in a markdown file put them in a spread spreadsheet and you'll just realize that
[00:13:20] we can do these things and maybe it'll do it with web search maybe you can do it with Chrome home um lots of fun things here if you
[00:13:30] want to get inspired by just looking at what kind of skills exist we have two really great sources one is if you just run the skill installer skill it will actually list out all of the OpenAI curated
[00:13:40] skills these include ones for things like GitHub uh best practices when writing playright code you know reotion for example but you can also check
[00:13:50] out websites like skill set.sh SH or use uh I think this is like Versel's skills uh tool and then you just find other skills right so if I'm thinking about doing some more motion
[00:14:00] design or web design or I know that like someone told me I shouldn't do like use memo in React but I don't really know what that means i can now go install the React best practices skill
[00:14:10] right but again internally one of the highest impact things I think I think you can do as like the AI champion in your company is to figure out what the team needs
[00:14:20] and build out those skills right i have a lot of skills on doing things like triage and how how do you do comms right if there's an outage on Twitter how do you like convert that figure
[00:14:30] out who who needs to hear this how do you like start the SEV what stat sig gates do you need to check all these things are now just automated and
[00:14:40] that's exactly what I just said in this slide um we also have a really good plug-in creator and a skills creator skill so if you just ask Codex to trigger it it will try to interview you to figure out what's going on
[00:14:50] and even in a more useful way you can also just do it yourself once document everything and just tell Codex to make a skill from what you've learned right and as long as you
[00:15:00] tell it hey by the way every time you run this skill you're allowed to edit yourself if you learn something new you can edit the skill file these things will also improve over time and a big theme
[00:15:10] that's happening over this talk really is just you kind of have to just get really comfortable with asking like we'll obviously try to make more of these things like more slash
[00:15:20] commands but more and more like I'm just not touching a computer so it doesn't even make sense for me to like run a slash command i just want to say what's launching this week check Twitter
[00:15:30] you know look at what I'm seeing in the browser um the example I've been developing internally has just been this like developer experience triage skills right so again
[00:15:40] this skill just documents like every Slack channel that should be uh you should be aware of it knows which engineers have worked on what projects it knows what Slack
[00:15:50] channels are taking in feedback i know that if you DM me on Slack and you tell me that some regression has happened I need to ask for a feedback ID right now the agent
[00:16:00] does this automatically and it does it automatically with appshots so again I don't know how many times I'm going to say this but appshots is one of my favorite features
[00:16:10] how many people here have just like sent a screenshot to Slack to Codeex right like almost everybody but the issue is the screenshot does
[00:16:20] not have that much information right the model has to then do OCR and if you send a screenshot of like a Slack thread the model has to like read the Slack thread and then do a
[00:16:30] list Slack channels function and then realize like there's a guy named Charlie and then do like a list persons it takes a lot of hops but with appshots it takes not only
[00:16:40] the image but the entire accessibility tree of the app and so when I give it an appshot of a Slack channel it knows the channel ID so it knows exactly what function to call
[00:16:50] to post there it has the user ids of every single person in that channel so if I take an appshot and say do some research and reply it's only one function call it knows to
[00:17:00] send the send a message to channel like U12725 and then because you know it knows that Charlie is like U425
[00:17:10] it can do that in a very fast hop so not only is it a very quick way of getting context into your system it just gives so much more context that these subsequent tool calls
[00:17:20] do a really good job i have not like filled out a form in like two weeks because I just now tell Codeex to fill out this form right it it knows all the fields
[00:17:30] it then figures out that it's in Chrome and so it'll use the browser extension if it's in Safari it'll use computer use the model has become really really intelligent and so
[00:17:40] just like you might have a manager that gets an email and they forward the email to me with like three question marks and is your job to figure out what's going on you can kind of start doing that with your AI as
[00:17:50] you start investing in these skills and most of this is because of the fact that you've built out your memory system so if if you guys are are taking a look at these these slides
[00:18:01] JXML/personal monorreo template that is actually the template I use on my personal computer it's basically just a directory tree and a
[00:18:10] bunch of skills that I use to sort of grow out my memory i'll also make one call out which is uh if you open this in your browser just press appshots
[00:18:21] and tell Codus to set this up for you and then you can pay attention to the rest of the talk
[00:18:30] yeah yeah yeah you can just tell Codeex Jason has written a personal monorreo template on GitHub please find it and install it
[00:18:43] all right yep
[00:18:51] yeah so this is this is a really good point so like for example on the DX team I make a lot of demos and so I have like 16 repos
[00:19:00] like you know real time demo one like real time demo two like funny right you have all these demos I don't create new projects for them right the only project that exists
[00:19:10] on my sidebar is the like personal monor repo sidebar but codeex is able to still manage files outside of that project directory
[00:19:20] and so in my agents MD file I just say don't save any of the code in the monor repo save it in like slashdev and just by that one line
[00:19:30] if I tell it to clone a new project it saves it in /dev if I tell it that I want to work in my slides it knows that there's like a slashdev slides directory but it's just an easier way of managing everything
[00:19:40] right like I want to start all my projects from my personal vault and then it can touch the file system in any way that it wants to um one column it kind of breaks
[00:19:50] uh like git review sometimes in the sidebar but generally it's been a pretty good experience for me because I just re I just review my code in in GitHub sweet
[00:20:01] um these are some of the skills I have just installed there uh there's no need to take a photo just ask codeex afterwards but um the
[00:20:10] assistant plugin basically has the ability to uh onboard you it will interview you it will figure out what plugins you need to install and then it will actually go create the threads it
[00:20:20] thinks it needs it'll create the automations it's a pretty fun one i have a bunch of skills on like auditing AI code and AI writing um I don't include this but one of the my favorite skills
[00:20:30] of all time is called write like me and if you want to make one like that all you had to tell Codeex is "Hey Codex I want you to read all the emails I've written in the past six
[00:20:40] months all the Slack messages I've written the past six months and write a style guide for how to message just like me." And then that's it and then anytime I tell it to send a Slack message
[00:20:50] or write an email it'll go "Okay this is an email clearly this is just like a customer support form so I will be much more stern in my messaging let me go draft this email." Hasn't
[00:21:00] failed me yet um one thing I've also added that I think are are really valuable to call out is I've made my own loop skill just because I I do like having a slash
[00:21:10] command every once in a while i'll talk about this in in part two and I also have a skill called simple HTML artifact that just designs artifacts the way I like them i want my backgrounds to
[00:21:20] be white i want some uh certain style guides and an Ultra Goal which is like a super version of Goal that we'll also talk a little bit more about um and then if anyone's
[00:21:30] curious like new person new project that's just a way of like writing a script to bootstrap a new person i kind of have like a palunt here for my personal life now it's just like a CRM and basically anytime
[00:21:40] my AI agent like finds a new person that's emailed me or messages me on Slack or on iMessage I just keep track of these things and the new project is the same way
[00:21:51] let me just double check yeah cool um and so I'll give you maybe like 10 minutes to try to try to set this up and we can go in a little bit of a Q&A
[00:22:00] i'm happy to answer any questions about like how we bring context into our systems how I've organized my personal memory vault and uh you know some other crazy uses of app shots if
[00:22:10] anyone has any questions yeah what's your question does this get rid of the need for like an
[00:22:20] Yeah um so the question was do I still basically use Obsidian Brain the answer is yes because I still want to sort of like keep track of everything um
[00:22:30] one thing I actually really like doing is I make my monor repo vault like a git repo and so maybe it'll work on it for like a couple of days and I'll come back and
[00:22:40] I'll just run git diff and by running git diff I can just see like what the model has updated and what the model has not updated and I can just confidently review that over time and just realize that oh
[00:22:50] yeah like I guess Charlie did respond to this person and close the loop and I didn't realize that but now I know right and and oftentimes that's relevant in another conversation
[00:23:00] more than that it's also very helpful for when other people are asking me questions right codeexes will feel very good about reading my memory vault drafting a response and then
[00:23:10] ask me for permission to send that message off and so if someone messaged me on Slack a question that the AI could have answered the AI will just try to answer it um
[00:23:20] and it might be simple things like oh like who should I talk to about this project right and the model knows because it's it's in the memory vault um one thing I also call is if you
[00:23:30] want to use more tokens you can also have like custom automations where the job is to maintain and manage and garden your memory vault um but generally that has not been a big issue
[00:23:40] for me one question over there
[00:23:59] honestly
[00:24:00] I generally go down the path of like yolo one shot only because Oh that's scared the hell out of me um
[00:24:10] only because I know that like the way I build my skills is that they they self-improve all the time right like I think the difference would be if I make
[00:24:20] a skill that I share with my team I think about that a little bit more right because it's like okay do do does the does the triage plugin know that like who is working on
[00:24:30] what feature can it route correctly for my personal work I generally just build a skill as quickly as possible and every time it makes a mistake I just correct it and I tell it to to
[00:24:40] move on and then generally what happens is if I've used a skill for two months I just generally feel pretty good about sharing with my team because I I've just experienced it working um
[00:24:50] yeah most of my skills connect to so many other plugins and connectors that uh I just don't know how to eval because I can't like snapshot my Slack
[00:25:00] at any given time there's a question over there sometimes I'll
[00:25:10] use the codec cli every once in a while if I want to like like be a little bit faster but generally the
[00:25:20] desktop app has pretty good has a pretty good experience primarily because everything I do is an appshot like if I'm watching a video I'll
[00:25:30] just like appshot like summarize this and I'll continue to watch the video i'll just watch a video with like the LLM like summary right or it's like if I see some kind of form or someone asked me to sign something
[00:25:40] I go like appshot use docuign like sign this and save it to my desktop uh like last week it like docu signed something then like found a faxing service and like fax my medical records
[00:25:50] like that's awesome but the CLI can't really do that um yeah any other questions
[00:26:00] yep why like I'm like learning to juggle i'm like I'm like learning to play the drums um well I
[00:26:10] think it's like two things like in the office what I'm trying to do is I'm trying to like talk to more people right it's like it's like I'm just the AI's assistant to get more context that the AI can't get
[00:26:20] uh no I think my job when I'm at work really is just when the AI is running I should be talking to somebody i should be like learning about what they're working on try to make connections and then figure out what are the
[00:26:30] you know points of connection right it's like I should be talking to more people in real life as AI works like someone had a question over there
[00:26:40] oh
[00:26:53] yeah so the question is like when do I think 55 is overkill versus 53 spark
[00:27:01] I think this is colored by two things like because I have unlimited tokens I I don't really make those decisions and then secondly because I'm not watching my AI work
[00:27:10] like most of these things are automations that run in the background the latency has not really affected me the times where I use Spark is primarily when there's a very simple
[00:27:20] uh there's a really simple computer use task Like I just wanted to like click all the buttons and fill out this form like uh I think I think I have a thing that just checks me
[00:27:30] into flights and that is like a spark agent and so now like anytime there's an email that's that's like a flight check in my agent will check me in download the boarding
[00:27:40] pass and then send the boarding pass to myself on iMessage right and like I just never do that kind of stuff anymore uh again it is
[00:27:50] really weird when you're just like working all of a sudden you check your you check your Chrome desktop and it's just like you know JetBlue is just like the first page but again it's it speaks to the fact that like having access
[00:28:00] to your computer is uniquely powerful because it has your O and your credentials and and your your um your file system yeah over
[00:28:10] there
[00:28:20] sorry you're you're really quiet do you mind just speaking up
[00:28:41] yeah so I have we'll talk about this basically in the next section but um with remote control I can control both
[00:28:50] my local computer and like a remote computer i think the difference is computer use is tricky because it has to be on your computer that's one thing the second thing too is
[00:29:00] if you go into settings computer use there's a flag called locked use and if you enable that as long as your laptop is plugged in even
[00:29:10] if the monitor is closed you can still trigger computer use commands through your phone um that also gets really weird because like go on
[00:29:31] you're you're really quiet i can't hear you okay okay cool um yeah like if you have multiple computers you can still connect both your your your
[00:29:40] iPhone to both those devices right like some people just have a Mac mini uh I think the difference is do you want to control your codecs or specifically computer use because that that requires like an operating system
[00:29:50] with a guey um but we can talk about this in in a little bit cool like I said before were
[00:30:00] there any more questions i don't know if someone just raised their hand go ahead risk and how do you control that yeah
[00:30:11] I mean there's always some kind of risk like like I think earlier versions might like edit a document a little too eagerly
[00:30:20] right um but realistically I think we've done I I think these models have done a really good job of being very precautious and more often than not
[00:30:30] it's me going like no please just just do it like just just like just sign the document like this is like please just like send this message um I found that uh the
[00:30:40] 55 models are pretty reluctant to take these like destructive actions that's one thing the second thing is if you look at the sidebar here
[00:30:51] you have the ability to change your permissions and so as a show of hands like how many people use like uh ask me
[00:31:00] for every permission yeah yeah exactly okay how many people use like full auto full permissions yolo mode
[00:31:11] okay i don't like that um and then how many people have used auto review yeah so I think auto review is actually
[00:31:20] has been really really great and again I'm usually annoyed by the fact that my models won't do more than I want them to do um and so generally has not been as big of an issue
[00:31:30] the only times the only examples where I'm really annoyed is it will like edit documents it shouldn't be editing but I just like add something with the HSMD
[00:31:40] and it's never really messed with me too much yeah I know that's not a real answer but I think with a combination of auto review and agents MD file I have generally
[00:31:50] felt pretty safe yeah and then if you're also at an organization there's different admin settings that you can have so for example at OpenAI uh you can't use an MCP
[00:32:00] server to send an email if any of the people in that email is a non OpenAI email right or like you can't uh send a Slack message to external Slack
[00:32:10] channels um that's when things get dangerous right but these are some things that you can control one question over there
[00:32:29] do you
[00:32:30] have any concerns regarding either security and or privacy that's not because I work here um
[00:32:41] I think that I think that's hard to answer because I don't really know what are like data retention policies for like individual versus enterprise but Charlie do you
[00:32:50] have any thoughts there i'm just gonna throw over to you privacy
[00:33:00] let's say you get a I don't know email offering you a job at a competitor company uh
[00:33:10] I mean I I think a lot of it goes back to we do want to make like the models are fallible right i don't think anybody in this room would be shocked to understand that like you can still jailbreak a model for example
[00:33:20] uh but both the the models themselves are getting smarter and better at not you know doing silly things and at the same time we're figuring out like Jason mentioned what
[00:33:30] are those bigger you know limitations around the sandbox we we started with very simple sandboxes where it was like you can just run this command and nothing else and slowly the sandbox
[00:33:40] has grown to the entire computer and I think we're figuring out what are the like computer level or organization level you know edges to that sandbox that we need to build
[00:33:52] this is me using the delegate skill great answer any more questions before we jump
[00:34:00] into act two sweet awesome so we just talked about a bunch of different ways of bringing context into the system right you can use your voice you have plugins
[00:34:10] you can use appshots and then you can also design different skills and plugins to figure out how to do more system systematic work so now we can talk a little bit more about the work
[00:34:20] itself so like I said before like every pinned thread effectively is a teammate in my mind i have my chief of staff thread i have uh you know Swix prefers to call it
[00:34:30] like you know the god thread uh I I have a thread to manage the agency SDK whether that's implementation and documentation it has two sub agents that it delegates to uh the
[00:34:40] CLI the open source program and uh Twitter but if you want
[00:34:50] to make it wake up right all you have to say is keep an eye on this until sometime you know keep an eye on this every 30 minutes if you remember those like secret words
[00:35:00] you can effectively automate like about everything in your life at this point um and what this does it will trigger a heartbeat automation a thread automation you should think of it
[00:35:10] as a way of scheduling a message back into the thread right in the beginning when we set up automations it was very much the case that a automation would create a
[00:35:20] new thread every time so it might be give me a morning brief and it would create a new thread and then it would do this kind of work but as these models got better I think the right design is scheduling these messages into
[00:35:30] the same thread so for example because if you if you download the monor repo we have a loop skill if you just do loop right this is the equivalent of just saying keep an eye on this
[00:35:40] uh keep an eye on this pull request anytime there's feedback fix it make sure it's always mergeable make sure it's always rebased on master make sure that CI is always passing
[00:35:50] and it'll just do that and then maybe you make a pull request in in on a Monday you get really busy thursday afternoon all the feedback has been integrated
[00:36:00] you know CI is passing and uh you know you're not like 4,000 commits behind uh the main thread i also do this with
[00:36:10] support right again if if someone is like dealing with some issues on on Twitter on Slack Appshot right you know like at like at developer
[00:36:20] experience skill figure this out and it'll say okay this was an issue on the browser side like James is the one that works in a browser the channel is called like browser feedback
[00:36:30] I'm going to post in that channel DM James and then I'll use computer use to open up Twitter to let them know that I've like escalated this internally
[00:36:40] and then I will check every hour to figure out if James on that channel has responded and then let the user No and then sometime later in the future
[00:36:50] you're like checking your computer and all of a sudden like Twitter opens up and it's just like hey so and so this has been resolved and then you just you you just hit enter and then you check your thread it's like oh yeah
[00:37:00] pull request has been made it will get merged by next Thursday and like this is a crazy experience to witness right this is this actually allows us to do way more support without
[00:37:10] making it like the worst part of my job and then with a chief of staff thread oh this is this is I remember this is where
[00:37:20] my slides get really messed up thanks to a codeex so I can't do everything just yet um you can also just do a loop that says check all my connectors and give me an update as
[00:37:30] to what is the most important thing I should be thinking about you know give it give it to me in a nice format you know make sure you have links to every email that you read make sure you have a Slack link so you can deep link into
[00:37:40] the application and now just it's been really really helpful to track these random things and again I think in my chief of staff thread I had that line that says
[00:37:50] check into all my flights if you can like send me the book the uh the boarding pass on iMessage and it just works and again it's really weird when you start seeing
[00:38:00] your computer doing doing stuff while you're while you're working because again most of these tasks run in the background and because I've had my permissions on it's not like it needs to tell me that it's using Safari
[00:38:10] i just like find out that it's using Safari that might be scared to some people but you know it's pretty great and then lastly this is something that happens
[00:38:20] really a lot at at OpenAI which is I don't even know what's what what's launching right is something delayed has something landed is it you know going
[00:38:30] to happen at 11:00 a.m is it happen at 4 p.m i have no idea we've actually made a ton of progress on this and I'm pretty sure this is also just automation and AI but I
[00:38:40] actually used to have codeex make me a PowerPoint every Wednesday night of what's shipping for the rest of the week right and that's useful and then you just say "Great it's
[00:38:50] useful for me now let me make sure I can just post this on the channel as a Slack message." And now you're again using your skills not only to benefit yourself but benefit your entire team that's kind of like the
[00:39:00] plug-in hero mindset and this one's pretty funny too uh I have an example let me just double check the slide yeah I have another example which has also been pretty crazy
[00:39:10] which is the one I gave during the keynote which is I had been editing like a short film in iMovie and on my bike ride someone gave me feedback
[00:39:20] about the video so I just went on my phone and I just like sent told the like "Okay there's a file somewhere can you just like find it in iMovie there's only one iMovie project read the Slack message export
[00:39:30] the video if you can't if the Slack MCP server does not allow file upload use computer use to upload the file and then watch that thread every hour and
[00:39:40] if they have any feedback reexport the video and reshare it and then like bite home and by the time I got home it was like oh by the way it was actually way easier to use a Google Drive connector
[00:39:50] so I've just been uploading the same file on Google Drive instead so they only have like one URL to manage and uh yeah we like fixed a bunch of stuff in the typography and then we
[00:40:00] shipped it again like kind of mind-blowing stuff it's very simple but mind-blowing right but that's what a heartbeat is right a heartbeat is just a way of waking up your thread over time to
[00:40:10] take some actions the other thing you can do is set goals so slash goal is pretty amazing it basically defines a verification step and says
[00:40:20] "Okay as long as this is running check this verification step if if it's not done keep going right very simple idea um
[00:40:30] and as long as there's a verifier it does really really well for example I've just been uh migrating a bunch of software into Rust
[00:40:41] right it's like if this is a Python project that is amendable to be rewritten in Rustgo migrate the back end to Rust make sure all
[00:40:50] the unit tests pass and I was able to not only rewrite the rich terminal library in Rust I also rewrote UV and TypeScript um just to see if I
[00:41:00] could and uh we're like 100% test coverage it's it's pretty amazing obviously you should not be doing this in your work but it's it's very helpful to just understand that as these systems have better
[00:41:10] verification you can make a lot of progress in the in the monor repo I've also included a skill called ultra goal and all it
[00:41:20] does is instead of setting the goal in the app we set it in a file right so we have a goal MD file and what that means is you can edit the goal while it's
[00:41:30] being run so you can add more scope uh just like many many real projects do we also define a plan again that we can reference but the benefit of this is as
[00:41:40] you're learning more about the projects and you're changing the plan and the goal as these as these models are just like looping uh it can update it understanding of the system
[00:41:50] and then sometimes I have like a state MD file or a work log just to track these like longer running tasks like if if things are running for like a day or two I want to know what's going on and I'm never going to read
[00:42:00] this like 4 gigabyte like you know session JSON object but I can look at the work log have it have another model summarize it using like a side chat and go from there
[00:42:11] this meant to say remote control but again if folks are just like on their computers I also recommend trying that out in the sidebar there should be a button
[00:42:20] that says remote control especially if you have the iOS app this is the thing where we talked about being able to control your phone so control your computer through your phone right so if you go on
[00:42:30] the iOS app you enter codecs you can you can do this like flow where you can scan a QR code and all of a sudden your your your uh touchp can message and
[00:42:40] cue any thread in the in the application including I think remote threads uh this is super powerful because again oftent times you know every time I try
[00:42:50] to leave the house someone's like asking me for something and now I can just ask codecs uh really I should just be having something that monitors Slack and just does it but like I you know I'm not there yet
[00:43:01] but again this is one of those big uh you know feel the AGI moments right yeah
[00:43:10] and again like I said the chief of staff threat effectively is like the single source of truth for basically what's going on in in in my life on my personal computer i have a different one uh
[00:43:20] lots of good stuff this is all I wrote for mine create a create and pin a cha staff thread every day at 8 am check all these connectors
[00:43:30] figure out what's going on and then uh you know do a good job and again you'll just start you'll start editing it over time right maybe you don't like the formatting or you wish you included links
[00:43:40] uh for a while what I made it do was if it found all the emails not only to ask it to draft the responses but I would make it open a Chrome tab for every email I need to reply
[00:43:50] to in Chrome and so I'll open my computer I'll take a meeting I come back and on my computer is just like seven Chrome tabs and I can just review the drafts and send each one like small things like
[00:44:00] this just to prepare your computer while your meetings are happening uh really productive so now we talked a little bit more about like just like doing the work itself right we haven't really gone into things like
[00:44:10] artifacts just yet but I'm also curious if anyone has any questions on how I've been doing things so far over here so I notic so I do a lot of Yeah
[00:44:20] i notic i get a lot of stuff
[00:44:30] so what's your advice i generally always prefer to have the model write the goal or write the write the prompt itself like
[00:44:40] more and more of these models are just getting better at doing that and it's like more in distribution to what they want um in reality I just I will send like a 10-minute voice
[00:44:50] memo right i'm just like like you know this is some issue that's happening i think there's a project about some thread uh I don't know if they got back to me i think their name is Dylan
[00:45:00] uh please look in Gmail like take it's like a really really messy and then it's like okay well do I want to make a set of gold do I
[00:45:10] want it to create a new thread do I want to make a new skill like that's really sort of where my taste lies now it's like okay how do I want to organize what the work product is
[00:45:20] you know do I tell it to then do all this work and put it into a index HTML to share it do I want to make a word doc that's basically it but I generally just
[00:45:30] send very long messages yeah like for example here like this is not the prompt for the chief of staff thread this is the prompt so the model can make
[00:45:40] the cha staff thread right and that model will be much that output will be much better at determining how verbose the the automation is or how often it should
[00:45:50] check or what connectors um and then because I have this monor repo one of the things I do is every project file has
[00:46:00] a link to every slack channel this project is relevant for and the model will just see that and you go read those slack channels right every like person file has their email address
[00:46:10] their Slack connector multiple work addresses and they'll read all those things i would never prompt that myself yeah
[00:46:20] yeah yeah so I think in that example what I realized was when I mentioned the Slack channels that are relevant for a project the results were better so I just added that in the front matter of like the markdown
[00:46:30] file but these are the things that you grow over time
[00:46:46] the only
[00:46:51] I mean I have not tried like the deepest so the question is like what is the difference between this and like an open claw and a Hermes agent think I
[00:47:00] think I'm sure there's differences I'm not aware of right now but I can imagine a world where it's going to get much like very very similar very quickly right like most of my work and I'll talk about this later on is like
[00:47:10] my threads manage themselves right it could be the same thing as a sub agent um I don't know how many people use Hermes agents and open claw for like very
[00:47:20] wide work right like I think I like I think I tried openclaw to do some like house automation stuff
[00:47:36] yeah so the qu the comments like yeah with with these models there's only one thread
[00:47:40] i think that's very reasonable just in in reality there's just there's just like so many things that we work on that like I need the organization right it's like you know it's like is there a world where
[00:47:50] like my banker and my therapist and my personal trainer and my girlfriend is the same person like maybe but like my like you know tiny brain can't figure that out and like it's
[00:48:00] easy for me to understand what the work is by making folders right it's like the computer doesn't know the folders is but the folders are for me in some ways if that makes sense
[00:48:10] Yeah cool great no more yeah one question that one
[00:48:38] yeah skills
[00:48:40] but like I didn't know that it just automatically um I think it depends i think it depends on how proactive you are
[00:48:50] in like telling the AI to remember these things so for example like once I realized I should include Slack channel IDs in like project documents the model's like "Oh there's a
[00:49:00] Slack channel i should read the Slack channel." And that became really obvious now I I basically never tag things i don't really know when that happened um but
[00:49:10] yeah again a a lot of it is just getting the habit of remember this for next time update the skill for next time update the agent dot for next time and that is the
[00:49:21] uh sometimes I mean I think it would be hard for me to like prove it like there's also a memory system that's like outside of the
[00:49:30] docs generally I'm like pretty happy with the memory i I don't know if if I can like give you like a time estimate but I think I'll just try it out right like use it for a couple weeks
[00:49:41] have make sure memory is turned on by the way like it's also in your settings i know our settings panel is like pretty crazy right now but um yeah I think I would just turn memories on and just see whether
[00:49:50] or not these changes happen over time because like I basically never I don't remember a single time I've like you like at mentioned something um
[00:50:00] yeah and the last part is pretty pretty fast right so we talked about reading context we talked about working with the context now that the last thing to do is just like write context um
[00:50:10] most of this has been pretty pretty uh simple right you can draft emails you can draft Slack updates if you feel very brave you can send them but like be please be respectful like
[00:50:20] um I'm sure Charlie has gotten hundreds of sent from chatbt uh Slack messages from me over time uh but I hope they're they sound like me more now uh
[00:50:30] building one pages is also pretty good like this slide deck was made with uh codecs and soon we'll be able to do things like serve applications and now I think you know
[00:50:40] at least internally so much of the work that we do has just been sharing like apps rather than like full documents i don't know how many people know
[00:50:50] about this but we also have a really good like artifacts ecosystem like more and more uh codeex has become a tool for all of the work that I do it can open and render like Excel spreadsheets word documents
[00:51:00] uh PDFs slides and with the annotation tool uh editing things is like pretty fun so even with these slides this is this is actually served on
[00:51:10] the inapp browser of the Codex app and what I'll do is I'll just give my talk and I'll press next and press next and then when I don't like something I just select it it's like hey like fix this i don't like the white space like
[00:51:20] these two slides need to be broken up two more slides i hit enter as Codex is working to clean this up I'm just going down to get down the slides and it's it's generally been a pretty natural way
[00:51:30] of working like this this deck really came from me reading my own blog post out loud and then generating the material as we go along but you know it's still
[00:51:40] it's still like two or three skills to make the slides look this way yeah um Yeah and then once you do that you
[00:51:50] can do again again it's the same concept over and over again right you can you can build out these loops that just touch other parts of the system like most of our project tractors are just Google Sheets updated with loops uh the
[00:52:00] slides are loops and the annotations yeah I just said everything my bad um and then one thing that's also very helpful is like as
[00:52:10] the company gets more like context dense right maybe it's all OA agents just the ability to like summarize things like over Slack has been incredibly useful
[00:52:21] that was clearly like a slop slide that uh Chad GBT edited in so once you can take actions on these D artifacts
[00:52:30] I think the the biggest thing and the thing I really want people to try out is just computer use um again it's like it's like the first time I had that like feel the AGI moment
[00:52:40] right like a cursor is like trying to do some action you can see like move across the screen and like when it does it really well like you really gain a lot of faith in the system
[00:52:50] so we we obviously have like plugins right and this is for sending stack messages but then the inapp browser is going to get even more powerful soon right we're going to be able to
[00:53:00] basically treat this like the browser that you use like I now try to use the in browser as much as possible and then for everything else use computer use um how many people
[00:53:10] have used computer use by the way very oh it's like 10% of you what's a crazy thing that you've done what's like the craziest thing anyone's done any
[00:53:20] any volunteers managing my home home lab yes what's a home lab
[00:53:33] nice
[00:53:46] wow any other like crazy
[00:53:50] computer use stories got to get AGI pill and try out computer use um yeah one thing I'll
[00:54:00] say is like because computers are so powerful like you get like you mentioned before there is some like safety component i am now remembering this example where like again because the slack connector was not able to upload files
[00:54:10] if this model is really determined right uh it could be like the one wish willow it just says "Okay great well if I can't add a Slack uh file let me like go on computer use
[00:54:20] and press file upload and do that right?" There will be some times where the model based on how you prompted becomes really determined and say "Oh like I I it seems like I can't email someone
[00:54:30] using the Gmail connector let me open up Chrome and hit the send button." So those are the kind of things that you should be really wary about right these are like real security issues and
[00:54:40] again um more than not like having things in the agent MD file has been really really helpful especially if you do things like uh guardian mode or auto mode excuse me
[00:54:51] um and it has also really changed the way I think about uh doing work i feel like now when I'm doing things like building an application if it's a native application
[00:55:00] most of my testing is just done by codeex using computer use if it's a website again it's just using the inapp browser um I think we talked a lot about
[00:55:10] this already like handle service work like it's kind of awesome just like being on a checkout page app shot you know find me a coupon like it's made me more money
[00:55:20] than than I I would have uh expected earlier uh filling out forms testing applications um I haven't really had a good use of this just yet but it can also control the iPhone through screen screen mirroring
[00:55:31] so uh do with that what you will and this is kind of sort of the escalation of the talk right then the question is like what can the
[00:55:40] computer not do and like why can't it do it and one of the things that like you can't do is control codecs but you don't really need to because these codeex threads
[00:55:50] can already talk to each other uh you it can already control itself in very powerful ways right if you think of the example this is not the slide I want
[00:56:02] damn okay i think I think I messed up some slides earlier in the talk I talked about this idea that if there was some kind of support
[00:56:10] issue I could take an appshot and it'll call this like DX triage skill and I will it will rename the skill it'll do the loop and it communicates like Slack and Twitter and it's very nice
[00:56:20] but I still need to be the person that triggers these things right that's the same thing as me seeing an issue and making a polar request in the future well I I mean the
[00:56:30] future for you it's happening already now here but now what I just have is I just have a single like monitor thread and anytime it identifies any of these issues it will go
[00:56:40] off and create a new thread and the thread's job is to do all this triage and what might happen is maybe this triage is waiting on someone on Slack to acknowledge this issue
[00:56:50] maybe a pull request has been created but it has not merged if someone else complains again in the future the monitor thread just goes "Oh yeah i think this is the same issue." Not only is the
[00:57:00] same issue let me send a message to that you know downstream thread so that it's aware that this issue is recurring maybe that thread will send a Slack message but in the main thread I'll still see a message
[00:57:10] that says "Hey it's been like the third day this issue has been live uh based on Twitter feedback should we do something?" And like those are the
[00:57:20] things I'm I'm it's very hard for me to keep track of these things because I'm just like on Twitter all the time but by the agent being able to just manage and consume all this information it makes
[00:57:30] these things much more tractable um I definitely messed up the slides over here so I'm going to skip a couple slides yeah this is this is
[00:57:40] the example um and and I really want you I really really want you to play around with this idea i don't think it's been fully baked
[00:57:50] yet right most of my work is about just having monitors create subthreads these threads are then managed and pinned onto the sidebar like that's also one of the best things right like with
[00:58:00] a sub agent the thread just has these like shapeless entities floating in the background uh like you know the JSON thread or like the
[00:58:10] Galileo thread or whatever the difference with sub aents versus these threads is because they show up in the sidebar you can kind of just notice that something has changed you know there's a new issue that's come up right and a
[00:58:20] lot of it too is like just using the sidebar as effectively like the hub of understanding like what are the ongoing like work streams and this has been like super powerful for me
[00:58:30] but it all just starts from pinning a thread taking actions having this monor repo to sort of manage all of your context and then having different ways of waking systems up and earlier
[00:58:40] these systems wake up because you messaged it or you set up a heartbeat and now these things can be woken up by another thread running somewhere else and so more often than
[00:58:50] not like most of my automations just happen on the monitor level of threads and they trigger and create new threads and then manage themselves yeah
[00:59:00] so I think we talked about a bunch of things right tal about computer use structured plugins and uh yeah I think that's basically it
[00:59:11] try out some computer use stuff i I know I can't really I'm like really worried about the Wi-Fi here i'm going to try something too bad but um yeah
[00:59:20] try out app shots try out computer use and really play around with what uh these models are capable of there's a question over there i'll do that one next
[00:59:35] i don't think I can show you on this computer they're going to like take me away
[00:59:40] um I mean I I can talk about a little bit so So basically my monor repo is set up so that it looks very much like the one over there i have a projects
[00:59:50] directory and in that projects directory is a named directory for every workstream I'm working on so maybe it is the you know voice launch video or it is the
[01:00:00] um like the the agents SDK right or it is uh the codeex open source grant program so those are sort of some of the projects
[01:00:10] then I have a people directory which is just like every single person that's ever DM me right i know what they're working on i know what kind of problems they're thinking about i
[01:00:20] know what other like uh like Slack channels they're part of and then I have a bunch of different like loose notes agent summaries i have like daily summaries of what I've done this is
[01:00:30] mostly just to test the limits of AI i don't think it's very useful for that kind of stuff mostly it's just the projects and the people right um
[01:00:40] and then I have a to-do list that an agent just maintains so I have a single thread just like checks that to-do list oh this says it was undone let me have a sub agent verify that like no one has done this task
[01:00:50] those things are pretty token token expensive i don't really know if it would be worth people do setting this up for themselves unless they just like don't use that many credits um
[01:01:00] but I think the biggest ones is just like the Shiva staff thread 9:00 a.m tell me what's happening today tell me what's happening this week and I think if you just do that you're going to get a lot of uh
[01:01:10] a lot of juice out of that it's
[01:01:20] like honestly I just I've never experienced it i think like I think I think the compaction is just like really really good
[01:01:30] um I know this not a very satisfactory answer but like if I could improve parts of the model I would rather improve like its writing
[01:01:40] tone rather than like its ability to search the context um generally it's been it's been a pretty good I think it might have to do with like the way the codeex memories have been set up but I
[01:01:50] have not dug in too much into those details i think you had a question over here
[01:02:22] yeah so I think the question was just like how do you deal with memories like bleeding across different projects i don't
[01:02:30] think I have a good answer to that primarily because it's unclear to me what the downstream side effect would be maybe like one project uses like npm another project uses like
[01:02:41] yarn or something but I mean generally I just clean those up in the agent MD files for those specific projects right so another thing to mention is like every project
[01:02:50] directory has its own readme and its own agent MD files and so yeah like I think sometimes like one project I was working on was like npm and one was like PMP i just clean
[01:03:00] that up in the agents MD and I was I would be curious like how much of that can be cleaned up just by using those simple tools but talk to me afterwards i'm really curious like what's so bad about the
[01:03:10] the bleeding yeah maybe that that would be a good example of like having project level scoping versus a single thread but um
[01:03:20] yeah I might have to look into more details about how the memory part is actually running any other questions over here
[01:03:36] no so I think um honestly
[01:03:40] at this point it just kind of knows it's like such a it's such a bad answer but it's almost like an AGI like I feel like to me it feels like a very AGI pil but I think generally in the beginning
[01:03:50] when I was working with it I would have a skill called like check notes and it's like hey if you feel like you need to check your notes like check the notes all right and so if I if I
[01:04:00] had a hunch or some intuition that the model might not be able to do this I would just mention like hey check the notes um but even like if you look at my like
[01:04:10] uh open profile I think like my like check notes skill has been used like a 150,000 times but I've like never mentioned it in the past like two
[01:04:20] three months it's because again I think this the memory system has been uh doing a lot of the heavy lifting but again it's it's like onboarding an employee in the in the first you know two three months of onboarding an employee
[01:04:30] you have to give a lot of instruction you have to give a lot of you have to give them a lot of context and you have to let them fail and when they fail you have to give them an opportunity like write down what they've learned and
[01:04:40] like clean up itself um I would be very surprised if you got good results in the first like day of setting this up but I mean just yet maybe not to your surprise but now
[01:04:50] it's like I don't it kind of just works right and that that's a great feeling to have right because it it it lets me go back in the flow of just like doing my job you a question
[01:05:00] yeah thanks so much for asking CSS and given that it's
[01:05:10] rapidly changing develop like just so not productivity but just like coding in general
[01:05:28] I'm so old that's so
[01:05:30] long ago um like I have a line
[01:05:40] that's like if you want to have good taste you kind of have to eat right like I think your job is to like consume a little bit more like try out different applications like you know like do you know what a
[01:05:50] good onboarding flow looks like do you know what that feels like have you built an app that makes you frustrated and just like your ability just like consume more things and develop
[01:06:00] your vocabulary on like how to complain about things that are bad how do you like complain about like the slop those are the things those are the skills I think will be very valuable and specifically around vocabulary
[01:06:10] right like you can't really describe things that you don't really understand um and this happens in like both like things like cooking right like if you just don't know what the
[01:06:20] ingredients are you can't describe that something is too salty or it could be it's like it lacks some acid like you just need to like consume a little bit more and then think critically about why you like something and why
[01:06:30] you don't like something um because I think I think taste is the is a big issue but I think a lot of it is because we are not consuming the right like
[01:06:40] stuff right like try out all the different apps if you're thinking about apps for example yeah any
[01:06:50] other questions yep
[01:07:13] uh which part so so
[01:07:22] I understand aast
[01:07:40] Yeah i mean like unironically that slide just says like threads can talk to each other just ask basically there is a list thread tool and a send message to thread tool that
[01:07:50] Codex has available and so typing that is kind of awkward but really I just say like sometime last
[01:08:00] week I was working on slides can you go find that thread rename it and pin it for next time right like I would never type that but again voice input makes it really easy
[01:08:10] um sometimes I'll say for for example this talk I I I think I messed up some slides basically I had a main slide writing system uh and I said "Okay like this slide could
[01:08:20] be split up in three acts make up a thread for each act pin it rename it act one two and three and uh review each section and then once it's done review the whole
[01:08:30] slide." Um and yeah I generally like to just ask it i mean I think I'm going to try to add more like commands to be a little bit more explicit around thread control but
[01:08:40] I think that will just come as the models get better and and as the model is like more aware of what codecs can do um but yeah it really is just like
[01:08:50] like I think one thing you should try to do is just have a thread and just say read all the other threads that are pinned and like rename them and like use an emoji to color code its like readiness
[01:09:01] and just seeing it do that will be like a first step um to to just like understand how this thread control works this feature is like very new but it already has been pretty
[01:09:10] wild to just sort of have a single thread you're just talking to it for like the entire afternoon yeah sweet if there's no more questions yeah one more
[01:09:28] don't say that name to me
[01:09:30] no no uh so the question was like do other coding systems um have these kind of tools not yet i think I'm sure you know I'm sure they will soon
[01:09:40] uh but as far as I know this goes back to the eating thing like I just have not tried like the latest versions of other tools like I don't know if like conductor has these skills
[01:09:50] but definitely um I'm sure again like very competitive space the these features will probably propagate very quickly threads
[01:10:00] run on old models will you have the new threads go back and pull that in as context it depends sometimes just say find the old thread and like update the model
[01:10:10] and it'll just update the model like for for example I I I like so when when uh 45 54 came out and then we moved to 55 I realized
[01:10:20] all my old automations were just on 54 and it really bugged me and I was like "Hey guys like can we add a feature that like has like GPT latest so we
[01:10:30] can avoid this issue and someone was just like tell a thread to update the other threads and I was like yeah like so much of it is just ask you just have
[01:10:40] to like develop the language anguage to figure out what you want to do but I think that's again like the most important most important thing yeah so just ask it and then it'll automatically do it rather than you having to go through it yeah like
[01:10:50] I think I have an automation that just like cleans up old threads and like by like model ids um but uh yeah what's up
[01:11:01] uh not yet i'm not happy with the slides enough that I I'll publish them but I have a blog post just search if you just Google
[01:11:10] codeex maxing it's all there uh you know three x's I think uh but I I'll I'll share some more stuff on on Twitter go on yeah so
[01:11:20] you said that you work yeah so do you have any loops
[01:11:30] you get a lot into the limit advice
[01:11:43] share how we can limit yeah I think the biggest misconception
[01:11:50] here is that like X high will give me the best results and so there's like there's a lot of like X high maximalists here i want everything on X high right like
[01:12:00] uh like I was demoing the like getting a coupon thing and my friend like does an app shot and like hits enter i'm like why did you turn it on X high right it ran for like two minutes like searching
[01:12:10] like every website available for like coupons um obviously I I can't give that much advice because it's something like on my personal computer I don't really run into limits
[01:12:20] but really get comfortable with like low and medium thinking like these models are still very very smart right like low thinking on five like five five is like
[01:12:30] still so much better than prior models and for a lot of this work that's not just like you know make me a video game from scratch you just don't need that kind of work like my my
[01:12:40] chief of staff I think is like default medium that's very helpful advice i agree just as a follow I guess in a few words how do I tell the thread to
[01:12:50] shut up same thing and oh uh I mean the answer is really bad but I just like I just say like if there's no updates
[01:13:00] just reply with like one word no updates uh that's one thing and the second thing too is um I would also play around with like how often these heartbeats are happening you
[01:13:10] know are you running this thing every 30 minutes are you running this every 9:00 am that's one thing and the second thing too it's like do you have some kind of stopping criteria right so for example like I was
[01:13:20] I had some argument with like Amazon and I'm just like great like they put me in a 75m minute wait list like check every five minutes if the queue is
[01:13:30] like better and once you get to five minute wait time check every one minute and keep replying until you get my money back and I took a shower and when I came back I had like $400 in my
[01:13:40] credit card i've not tried too much there but it's all
[01:13:50] possible right because to create a heartbeat is just edit a text file and so you should definitely be able to create your own heartbeat and then change how frequent or infrequent um
[01:14:00] I might try to do that actually i might just say like "Hey like during the weekdays like change your heartbeat to be more active and during weekends or in the afternoons change them to um
[01:14:11] be less active." Yeah like I've tried versions of the chief of staff thread where I just set a goal that says like never stop and you're only allowed to like set sleep
[01:14:20] and that has also worked pretty well it'll be like "Hey it's like 900 p.m jason like I haven't seen Jason post a Slack message in like two hours i'm going to sleep for like five hours." Uh and that also
[01:14:30] kind of works yeah but um I I think the biggest one honestly is just like people should not be afraid of low reasoning like X high
[01:14:40] is not like X high results it's just like think more
```

