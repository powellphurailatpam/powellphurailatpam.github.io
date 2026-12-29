---
layout: article
title: Can AI Detectors Actually Tell Who Wrote an Article?
seo_title: Can AI Detectors Actually Tell Who Wrote an Article?
permalink: /blog/can-ai-detectors-actually-tell-who-wrote-an-article/
date: 2026-12-29 12:22:00 +0530
description: GPTZero and QuillBot gave different verdicts on the same 586 words. See what each AI score means and how to respond if a client flags your writing.
image: /assets/detector-cover.webp
image_alt: A magnifying glass reveals a fingerprint breaking into pixels on a handwritten page.
---

I asked ChatGPT to explain what happens when you delete a file on Windows. It gave me a 586-word explanation, which I ran through two AI detectors without changing a single word.

According to QuillBot, the entire thing was written by a human.

I’d love to know who.

GPTZero was considerably less generous. It gave the same passage an 81% chance of being AI-generated.

Now, I knew where those 586 words came from. But suppose you’re an editor, you’ve just received an article from a freelance writer and you have these two reports sitting in front of you.

Which one do you go with?

## Can an AI detector tell if you used ChatGPT?

Sometimes. And that's being generous.

GPTZero got this one right. The trouble is, if you’d had only the QuillBot report to go by, you’d have had very little reason to ask the writer a second question. And the poor writer would have been scratching his head at that point.

And there’s another problem with those two reports. Even the percentages mean different things.

## What happened when I gave both detectors the same passage?

For this comparison, I wanted a sample where I could account for every word. So I used the unedited response from ChatGPT. It started with a fairly straightforward observation.

“Deleting a file in Windows can take just a few seconds, even if the file contains hours of high-resolution video. Copying that same video to an external hard drive might take several minutes.”

The passage went on to explain what the Recycle Bin does and how Windows keeps track of the files on your drive.

I used ChatGPT Work to submit the same plain text once each to [GPTZero](https://gptzero.me/) and [QuillBot](https://quillbot.com/ai-content-detector). The reports showed model 5.0b for GPTZero and v7.1.0 for QuillBot.

**GPTZero** gave the passage an 81% chance of being AI-generated, a 19% chance of being a mix of human and AI writing, and a 0% chance of being entirely human-written.

**QuillBot** classified 100% of the text as human-written. Both the AI-generated and AI-refined categories came back at 0%.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/detector-1.png" alt="GPTZero 5.0b gave AI 81%, mixed 19% and human 0%. QuillBot v7.1.0 marked 100% human, 0% AI-generated and 0% AI-refined." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">The same 586 words went to both tools on 29 December 2026.</figcaption></figure>

Would I recommend GPTZero over QuillBot based on this?

No. In fact, I’d be a little wary of anyone recommending a piece of software after testing it on a single passage about the Recycle Bin.

### What does an AI score of 81% actually mean?

If you were to go looking for the 19% of the passage a human supposedly wrote, where would you start?

[GPTZero explains](https://support.gptzero.me/articles/4965048546-How-do-I-interpret-a-GPTZero-result) that its percentages tell you how confident the model is about the classification of the entire text. That 19% went to the possibility that the passage was a mix of human and AI writing.

QuillBot’s report described its score as the percentage of words it considered likely to have been generated or refined by AI.

So, if a client tells you that your article came back as “40% AI”, I’d ask to see the full report before offering to rewrite 40% of anything.

## Can an AI detector flag something you wrote yourself?

Yes. And as amusing as I found QuillBot’s assessment of ChatGPT’s writing abilities, I’d imagine getting it wrong the other way around would be considerably less amusing for the writer involved.

In a [2023 study published in Patterns](https://doi.org/10.1016/j.patter.2023.100779), Weixin Liang and his colleagues tested seven AI detectors on 91 essays written by non-native English speakers for the Test of English as a Foreign Language (TOEFL).

They also tested 88 essays written by eighth-grade students in the US.

The detectors did well on the US students’ essays. Across the seven tools, the average false positive rate for the TOEFL essays was **61.3%**. A false positive, in this case, meant a detector flagged something a person wrote as AI-generated.

There’s another figure in the paper that I found more interesting.

**All seven detectors agreed that 18 of the 91 TOEFL essays were AI-generated.**

All 18 were written by people.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/detector-2.png" alt="Of 91 human-written essays, 18 were flagged by all seven tools, 71 by some but not all, and two by none." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">Each symbol is one TOEFL essay. Counts are calculated from the percentages reported by Liang and colleagues in Patterns (2023).</figcaption></figure>

Now, if a client questioned an article I’d written, one of the first things I’d be tempted to do is run it through another detector for a second opinion.

In the case of those 18 essays, a seventh opinion wouldn’t have helped either.

Keep in mind that the researchers tested specific tools in 2023 on two very different groups of essays. You can’t take that 61.3% and apply it to a blog post you wrote this morning.

The two groups were also working on different assignments, so their first language wasn’t the only thing that differed.

## Why do AI detectors get it wrong?

Let’s say you’re writing a guide for someone who’s accidentally deleted a file. You’ve already explained how to open the Recycle Bin. What do you tell them to do next?

“Right-click on the file and select Restore.”

You could spend a fair amount of time coming up with a more original way of saying “right-click”. I suspect the person trying to get their file back would prefer you didn’t.

AI detectors can look for patterns in word choice and sentence structure that they’ve learnt to associate with AI writing. A person can produce similar patterns.

And when you paste a paragraph into a detector, it has no record of the three earlier versions you discarded before settling on that one.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/detector-3.png" alt="Three drafts progress from a vague assurance to a specific right-click instruction. Only the final version goes into the scan." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">An example of how a writer might revise an instruction before submitting the final line.</figcaption></figure>

That instruction is just an example. I couldn’t tell you which particular words, if any, accounted for the difference between the two reports.

The AI tool that generated the text also matters. In a [pilot study by the US National Institute of Standards and Technology](https://www.nist.gov/publications/2024-nist-genai-pilot-study-text-text-evaluation-overview-and-results), researchers tested detectors on summaries written by people and AI systems.

Some detectors picked up writing from nearly every generator in the study. Some generators managed to fool most of the detectors.

## What should you do if a client flags your article?

I’d start by asking which section of the article they’re concerned about and checking what you both agreed to in the brief.

Say you’re reviewing a laptop. Your client wants to know how you arrived at a battery life of seven hours and 26 minutes. You could send them a screenshot of a detector that says your review is 100% human-written.

But, they’d still have absolutely no idea where you got those 26 minutes from.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/detector-4.png" alt="Check the brightness, video source, timing and original test log behind the hypothetical seven-hour, 26-minute battery life." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">The test conditions help a reader judge whether to expect the same battery life.</figcaption></figure>

If you ran the test yourself, show them your notes. What was the screen brightness set to? Were you streaming a video or playing one stored on the laptop? At what point did you stop the timer?

If you took the figure from somebody else’s review, link to the original test and make the attribution clear. It's always better to be honest.

And if the concern is specifically about how you wrote the article, share the relevant drafts or version history and explain what you used AI for, if anything. A record of your work gives an editor something specific to follow up on.

## Conclusion

If you’d asked me how I knew ChatGPT wrote those 586 words, I could’ve shown you the conversation. It would’ve taken you all of five seconds to settle a question two AI detectors couldn’t agree on.

You won’t always have something quite as conclusive to go on. But if you’re reviewing a writer’s work, asking for the source of a figure or an earlier draft will often get you a more useful answer than running the article through yet another website.

Besides, I’m still waiting for QuillBot to tell me which human to credit.

## Frequently Asked Questions

### 1. Is a 100% AI score proof that someone used ChatGPT?

No. Check what the percentage means in that particular report. Even a confident classification can be wrong, and a generic AI score won’t tell you which tool someone used.

### 2. Can an AI detector tell if I only used AI for proofreading?

Some tools offer a separate category for AI-assisted editing. A label on the finished text alone can’t establish whether you corrected a few grammatical errors or rewrote entire paragraphs.

### 3. Is AI detection the same as plagiarism detection?

No. A similarity checker looks for text that matches existing material. An AI detector estimates whether the writing resembles AI output. An article can contain copied passages even if an AI detector labels it human-written.

### 4. Does Turnitin’s AI score mean the same thing as GPTZero’s?

No. [Turnitin’s AI Writing Report](https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report) shows the share of eligible prose it flags. GPTZero gives probabilities for the whole text. I didn’t run the passage through Turnitin.

### 5. Should I upload a client’s article to an AI detector?

Check your agreement and the service’s data handling terms first. If the draft contains confidential information, ask the client which tools they’ve approved before sharing it.
