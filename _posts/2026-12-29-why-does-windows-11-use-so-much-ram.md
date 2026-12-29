---
layout: article
title: Why Does Windows 11 Use So Much RAM Even When Nothing Is Running?
seo_title: Why Does Windows 11 Use So Much RAM at Idle?
permalink: /blog/why-does-windows-11-use-so-much-ram/
date: 2026-12-29 23:24:00 +0530
description: I tested Windows 11 on a 16 GB PC before and after opening 10 Chrome tabs. See where the RAM went and how to check your own PC with Task Manager and RAMMap.
image: /assets/ram-cover.webp
image_alt: A magnifying glass over a green desktop RAM module.
---

I restarted my PC, waited five minutes and opened Task Manager. Out of the 16 GB of RAM I had installed, 5.1 GB was already in use.

I hadn’t even opened Google Chrome yet, which was a bit inconvenient considering I’d have liked to blame Google Chrome.

So I opened it, loaded 10 websites and closed it again. I then used a tool from Microsoft called RAMMap to see where all that memory was going.

According to RAMMap, I had roughly 56 MB of free RAM left.

Now, if I’d stopped reading at the column marked “Free”, this would’ve been an article about buying more RAM. But buying RAM in the current market? That's a horror story if there ever is one.

## Is 32% RAM usage normal when your PC is idle?

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/ram-1.png" alt="RAMMap showed 56 MB free and 10.75 GB available." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">The same RAMMap snapshot gave me both figures.</figcaption></figure>

On my PC, 32% left me with 10.8 GB available. I could open all 10 tabs, switch between them and use the computer without noticing any slowdown. That tells me a lot more about whether I had enough RAM for the job than the percentage did.

<figure style="margin:1.65em 0;padding:0"><div style="font:700 .78rem/1.5 DM,sans-serif;color:#99411c;letter-spacing:.03em;margin-bottom:9px">SCREENSHOT 01   /   AFTER STARTUP</div><button type="button" popovertarget="view-idle" aria-label="Enlarge screenshot 1, After startup" style="position:relative;display:block;width:100%;background:none;border:0;padding:0;cursor:zoom-in"><img loading="lazy" src="/assets/ram-idle.webp" width="413" height="116" alt="Task Manager after startup with 5.1 GB in use and 0 MB compressed." style="width:100%;height:auto;display:block"><span style="position:absolute;box-sizing:border-box;left:2.179176755447942%;top:6.0344827586206895%;width:52.78450363196126%;height:44.827586206896555%;border:1.5px solid #ee742b;border-radius:3px;pointer-events:none"></span></button><figcaption style="font-size:.87em;line-height:1.5;margin-top:.65em">5.1 GB in use, 10.8 GB available. <button type="button" popovertarget="view-idle" style="border:0;padding:0;background:none;color:#96380e;font:inherit;text-decoration:underline;cursor:zoom-in">Enlarge</button></figcaption><div popover id="view-idle" style="box-sizing:border-box;margin:auto;width:min(96vw,1150px);max-height:96vh;padding:12px;border:1px solid #746d61;border-radius:10px;background:#faf9f4;color:#25231f;box-shadow:0 0 0 100vmax #000a"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:10px"><strong style="font-size:1rem">After startup</strong><button type="button" popovertarget="view-idle" popovertargetaction="hide" style="background:#18514b;color:white;border:0;border-radius:6px;padding:10px 15px;cursor:pointer">Close</button></div><div tabindex="0" role="region" aria-label="Enlarged screenshot, scroll horizontally for details" style="overflow:auto"><img loading="lazy" src="/assets/ram-idle.webp" alt="Task Manager after startup with 5.1 GB in use and 0 MB compressed." style="display:block;width:100%;min-width:611px;max-width:none;height:auto"></div><div style="font-size:1rem;margin-top:10px">5.1 GB in use, 10.8 GB available. <small style="display:block;font-size:.85rem;color:#555;margin-top:4px">Scroll sideways if the image extends beyond the frame.</small></div></div></figure>

Windows 11 needs memory to run the operating system, load drivers and keep services running in the background. Then there’s everything you’ve allowed to start when you log in.

In my case, Steam had made itself comfortable with 368.4 MB. Microsoft Defender was using 241 MB and Windows Search another 147.2 MB. Even the Snipping Tool I used to take the screenshot was using 104.8 MB by the time I checked the Processes tab.

So when I say “nothing was running”, what I really mean is that I hadn’t opened anything to get any work done. There’s a fairly substantial difference between the two.

## How much RAM did 10 Chrome tabs use?

I ran this test on a Windows 11 Pro desktop with a Ryzen 5 5500, a Radeon RX 7600 and 16 GB of DDR4 RAM. I left my usual startup apps enabled. Brave, my regular browser, stayed closed throughout the test.

I opened YouTube, Reddit, Wikipedia, Amazon India, Flipkart, Google News, IMDb, GitHub, my portfolio and BBC News in Chrome. I visited each tab, left the videos alone and waited two minutes before checking Task Manager again.

With all 10 tabs open, RAM usage went from **5.1 GB to 8 GB**. I still had 7.9 GB available. Two minutes after closing Chrome, usage was down to **5 GB**, with 10.9 GB available.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/ram-2.png" alt="RAM usage rose from 5.1 GB to 8 GB with Chrome open, then fell to 5 GB." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">The figures cover the whole PC, including background apps.</figcaption></figure>

Does that mean 10 Chrome tabs use 2.9 GB of RAM? Well, the entry for Chrome itself showed 2,652 MB across 35 processes. The 2.9 GB was how much memory usage increased across my entire PC.

<figure style="margin:1.65em 0;padding:0"><div style="font:700 .78rem/1.5 DM,sans-serif;color:#99411c;letter-spacing:.03em;margin-bottom:9px">SCREENSHOT 02   /   WITH 10 TABS OPEN</div><button type="button" popovertarget="view-chrome" aria-label="Enlarge screenshot 2, With 10 tabs open" style="position:relative;display:block;width:100%;background:none;border:0;padding:0;cursor:zoom-in"><img loading="lazy" src="/assets/ram-chrome.webp" width="512" height="88" alt="Chrome’s row in Task Manager shows 35 processes and 2,652 MB of memory." style="width:100%;height:auto;display:block"><span style="position:absolute;box-sizing:border-box;left:84.1796875%;top:63.63636363636363%;width:14.0625%;height:35.22727272727273%;border:1.5px solid #ee742b;border-radius:3px;pointer-events:none"></span></button><figcaption style="font-size:.87em;line-height:1.5;margin-top:.65em">The 35 beside Chrome counts processes. The browser group used 2,652 MB. <button type="button" popovertarget="view-chrome" style="border:0;padding:0;background:none;color:#96380e;font:inherit;text-decoration:underline;cursor:zoom-in">Enlarge</button></figcaption><div popover id="view-chrome" style="box-sizing:border-box;margin:auto;width:min(96vw,1150px);max-height:96vh;padding:12px;border:1px solid #746d61;border-radius:10px;background:#faf9f4;color:#25231f;box-shadow:0 0 0 100vmax #000a"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:10px"><strong style="font-size:1rem">With 10 tabs open</strong><button type="button" popovertarget="view-chrome" popovertargetaction="hide" style="background:#18514b;color:white;border:0;border-radius:6px;padding:10px 15px;cursor:pointer">Close</button></div><div tabindex="0" role="region" aria-label="Enlarged screenshot, scroll horizontally for details" style="overflow:auto"><img loading="lazy" src="/assets/ram-chrome.webp" alt="Chrome’s row in Task Manager shows 35 processes and 2,652 MB of memory." style="display:block;width:100%;min-width:758px;max-width:none;height:auto"></div><div style="font-size:1rem;margin-top:10px">The 35 beside Chrome counts processes. The browser group used 2,652 MB. <small style="display:block;font-size:.85rem;color:#555;margin-top:4px">Scroll sideways if the image extends beyond the frame.</small></div></div></figure>

Steam, for instance, went from 368.4 MB to 134.8 MB while Chrome was open. By the time I’d closed Chrome, Steam was down to 87 MB. I hadn’t touched it once.

This was one run with a particular set of websites. Open a few spreadsheets, join a video call and play something on YouTube, and you’ve got a very different workload with fewer tabs.

### Why was there still compressed memory after I closed Chrome?

Task Manager showed 0 MB of compressed memory after startup, 249 MB with Chrome open and 274 MB after I closed it.

<figure style="margin:1.65em 0;padding:0"><div style="font:700 .78rem/1.5 DM,sans-serif;color:#99411c;letter-spacing:.03em;margin-bottom:9px">SCREENSHOT 03   /   TWO MINUTES AFTER CLOSING CHROME</div><button type="button" popovertarget="view-closed" aria-label="Enlarge screenshot 3, Two minutes after closing Chrome" style="position:relative;display:block;width:100%;background:none;border:0;padding:0;cursor:zoom-in"><img loading="lazy" src="/assets/ram-closed.webp" width="425" height="116" alt="Task Manager shows 5 GB in use, 274 MB compressed and 10.9 GB available." style="width:100%;height:auto;display:block"><span style="position:absolute;box-sizing:border-box;left:2.1176470588235294%;top:6.0344827586206895%;width:55.529411764705884%;height:44.827586206896555%;border:1.5px solid #ee742b;border-radius:3px;pointer-events:none"></span></button><figcaption style="font-size:.87em;line-height:1.5;margin-top:.65em">Usage fell to 5 GB. The 274 MB compressed is included in that figure. <button type="button" popovertarget="view-closed" style="border:0;padding:0;background:none;color:#96380e;font:inherit;text-decoration:underline;cursor:zoom-in">Enlarge</button></figcaption><div popover id="view-closed" style="box-sizing:border-box;margin:auto;width:min(96vw,1150px);max-height:96vh;padding:12px;border:1px solid #746d61;border-radius:10px;background:#faf9f4;color:#25231f;box-shadow:0 0 0 100vmax #000a"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:10px"><strong style="font-size:1rem">Two minutes after closing Chrome</strong><button type="button" popovertarget="view-closed" popovertargetaction="hide" style="background:#18514b;color:white;border:0;border-radius:6px;padding:10px 15px;cursor:pointer">Close</button></div><div tabindex="0" role="region" aria-label="Enlarged screenshot, scroll horizontally for details" style="overflow:auto"><img loading="lazy" src="/assets/ram-closed.webp" alt="Task Manager shows 5 GB in use, 274 MB compressed and 10.9 GB available." style="display:block;width:100%;min-width:629px;max-width:none;height:auto"></div><div style="font-size:1rem;margin-top:10px">Usage fell to 5 GB. The 274 MB compressed is included in that figure. <small style="display:block;font-size:.85rem;color:#555;margin-top:4px">Scroll sideways if the image extends beyond the frame.</small></div></div></figure>

Windows can compress some of the data it keeps in RAM so it takes up less space. The figure in brackets next to **In use** is already included in that total.

So yes, compressed memory went up by 25 MB while overall usage fell by 3 GB. Those readings don’t tell me which app the compressed data belonged to, let alone whether Chrome left it behind.

## Why don’t the numbers in Task Manager add up?

At startup, I added up the first 10 entries in the Processes tab. They came to 1,247.7 MB. Task Manager was showing 5.1 GB in use.

Of course, I’d left out every process below the first 10. But even if I’d spent the evening adding up the rest, I’d still have had to account for the memory Windows uses for things like drivers and keeping track of memory itself.

To see what that looked like, I downloaded [RAMMap from Microsoft Sysinternals](https://learn.microsoft.com/en-us/sysinternals/downloads/rammap) and opened the **Use Counts** tab.

<figure style="margin:1.65em 0;padding:0"><div style="font:700 .78rem/1.5 DM,sans-serif;color:#99411c;letter-spacing:.03em;margin-bottom:9px">SCREENSHOT 04   /   RAMMAP  /  USE COUNTS</div><button type="button" popovertarget="view-active" aria-label="Enlarge screenshot 4, RAMMap  /  Use Counts" style="position:relative;display:block;width:100%;background:none;border:0;padding:0;cursor:zoom-in"><img loading="lazy" src="/assets/ram-active.webp" width="500" height="293" alt="Use Counts showing 1,650,356 K of active process private memory and 1,292,336 K of active mapped files." style="width:100%;height:auto;display:block"><span style="position:absolute;box-sizing:border-box;left:40.2%;top:2.3890784982935154%;width:19.6%;height:97.26962457337883%;border:1.5px solid #ee742b;border-radius:3px;pointer-events:none"></span></button><figcaption style="font-size:.87em;line-height:1.5;margin-top:.65em">Read down the Active column to see which categories make up the 5,134,424 K total. <button type="button" popovertarget="view-active" style="border:0;padding:0;background:none;color:#96380e;font:inherit;text-decoration:underline;cursor:zoom-in">Enlarge</button></figcaption><div popover id="view-active" style="box-sizing:border-box;margin:auto;width:min(96vw,1150px);max-height:96vh;padding:12px;border:1px solid #746d61;border-radius:10px;background:#faf9f4;color:#25231f;box-shadow:0 0 0 100vmax #000a"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:10px"><strong style="font-size:1rem">RAMMap  /  Use Counts</strong><button type="button" popovertarget="view-active" popovertargetaction="hide" style="background:#18514b;color:white;border:0;border-radius:6px;padding:10px 15px;cursor:pointer">Close</button></div><div tabindex="0" role="region" aria-label="Enlarged screenshot, scroll horizontally for details" style="overflow:auto"><img loading="lazy" src="/assets/ram-active.webp" alt="Use Counts showing 1,650,356 K of active process private memory and 1,292,336 K of active mapped files." style="display:block;width:100%;min-width:740px;max-width:none;height:auto"></div><div style="font-size:1rem;margin-top:10px">Read down the Active column to see which categories make up the 5,134,424 K total. <small style="display:block;font-size:.85rem;color:#555;margin-top:4px">Scroll sideways if the image extends beyond the frame.</small></div></div></figure>

The first column I’d suggest looking at is **Active**. Here’s how the roughly 4.90 GB of active memory broke down in that later snapshot.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/ram-3.png" alt="Active memory comprised 1.57 GB private, 1.23 GB mapped files, 0.99 GB pools and 1.10 GB other uses." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">RAMMap was open for this reading. Figures are rounded independently.</figcaption></figure>

**Process Private** accounted for about 1.57 GB. This is memory private to individual processes. **Mapped File** accounted for another 1.23 GB of active memory, including file contents mapped into memory.

The active portions of **Paged Pool** and **Nonpaged Pool** came to just under 1 GB combined. These are pools of memory used by Windows and drivers. The rest included things like page tables, kernel stacks and memory locked by drivers.

Incidentally, the first entry in RAMMap’s Processes tab was RAMMap itself. There were two entries for it, in fact. Between them, they accounted for about 434 MB in the Total column.

That’s worth mentioning because I opened RAMMap several minutes after taking the Task Manager screenshots. It gives us a breakdown of what was in memory at that point. It can’t tell us exactly what occupied every last MB immediately after startup.

## How did I have 56 MB free and nearly 11 GB available?

Go back to RAMMap’s Use Counts tab and follow the Total row all the way to the right. You’ll find a column labelled **Free**. Mine showed 57,012 K, or about 56 MB.

<figure style="margin:1.65em 0;padding:0"><div style="font:700 .78rem/1.5 DM,sans-serif;color:#99411c;letter-spacing:.03em;margin-bottom:9px">SCREENSHOT 05   /   RAMMAP  /  TOTAL ROW</div><button type="button" popovertarget="view-lists" aria-label="Enlarge screenshot 5, RAMMap  /  Total row" style="position:relative;display:block;width:100%;background:none;border:0;padding:0;cursor:zoom-in"><img loading="lazy" src="/assets/ram-lists.webp" width="600" height="59" alt="Standby 3,471,088 K, Zeroed 7,745,844 K and Free 57,012 K in the RAMMap Total row." style="width:100%;height:auto;display:block"><span style="position:absolute;box-sizing:border-box;left:83.5%;top:1.694915254237288%;width:16.333333333333332%;height:96.61016949152543%;border:1.5px solid #ee742b;border-radius:3px;pointer-events:none"></span></button><figcaption style="font-size:.87em;line-height:1.5;margin-top:.65em">Column headings and totals shown together. Intermediate rows omitted. <button type="button" popovertarget="view-lists" style="border:0;padding:0;background:none;color:#96380e;font:inherit;text-decoration:underline;cursor:zoom-in">Enlarge</button></figcaption><div popover id="view-lists" style="box-sizing:border-box;margin:auto;width:min(96vw,1150px);max-height:96vh;padding:12px;border:1px solid #746d61;border-radius:10px;background:#faf9f4;color:#25231f;box-shadow:0 0 0 100vmax #000a"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:10px"><strong style="font-size:1rem">RAMMap  /  Total row</strong><button type="button" popovertarget="view-lists" popovertargetaction="hide" style="background:#18514b;color:white;border:0;border-radius:6px;padding:10px 15px;cursor:pointer">Close</button></div><div tabindex="0" role="region" aria-label="Enlarged screenshot, scroll horizontally for details" style="overflow:auto"><img loading="lazy" src="/assets/ram-lists.webp" alt="Standby 3,471,088 K, Zeroed 7,745,844 K and Free 57,012 K in the RAMMap Total row." style="display:block;width:100%;min-width:888px;max-width:none;height:auto"></div><div style="font-size:1rem;margin-top:10px">Column headings and totals shown together. Intermediate rows omitted. <small style="display:block;font-size:.85rem;color:#555;margin-top:4px">Scroll sideways if the image extends beyond the frame.</small></div></div></figure>

A couple of columns over, under **Zeroed**, I had another 7.39 GB. Windows had already cleared those pages of memory so they were ready for use.

Then there was **Standby**. That accounted for another 3.31 GB. These pages still held data that might come in handy again. Windows could also reuse them if something else needed the space.

[Microsoft counts all three towards available physical memory](https://learn.microsoft.com/en-us/windows/win32/api/sysinfoapi/ns-sysinfoapi-memorystatusex). Add up the original readings before rounding and you get **10.75 GB available**.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/ram-4.png" alt="Available memory included 7.39 GB zeroed, 3.31 GB standby and 55.68 MB free." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">Standby pages can be reused even while they hold cached data.</figcaption></figure>

### Should you clear cached RAM?

Take the Mapped File row in the same screenshot. At first glance, it looks like files were taking up 4.42 GB. Look across the row and you’ll find that about 3.18 GB of it was on standby.

That 3.18 GB was already part of the memory Windows could reuse. If I counted it as occupied and then deducted it from available memory, I’d be counting the same RAM twice.

It also explains why I wouldn’t rush to clear the cache. If Windows can use a file it already has in memory, it saves having to fetch it from storage again. And if another application needs the space, those standby pages are available to it.

## How to check if you’re actually running out of RAM

Press **Ctrl + Shift + Esc**, select **Performance** and click **Memory**. Check how much is available when your computer is doing the thing you bought it for. If it slows down while you’re editing a video, check during the edit. Closing the editor first makes the numbers look considerably better and the exercise considerably less useful.

If available memory stays very low while the PC struggles, open **Processes** and click **Memory** to sort the list. Save your work, close one large application you can do without and repeat the task. See if the slowdown goes away.

If an app you rarely use keeps showing up after every restart, check [Startup apps in Task Manager](https://support.microsoft.com/en-us/windows/experience/startup-boot/configure-startup-applications-in-windows). I’d start with an optional launcher I recognise and leave security software and unfamiliar system processes alone.

### What if one application keeps using more memory?

Repeat the same task a few times and see whether the app’s memory use settles down. A steady climb under a similar workload is worth investigating. [Microsoft’s guide to tracking memory leaks](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/using-performance-monitor-to-find-a-user-mode-memory-leak) explains how to monitor a process’s Private Bytes over time.

### How to repeat the test on your own PC

You can do this with your usual browser. If you already have 40 tabs open for reasons you’d rather keep to yourself, save your session before you start.

**After startup.** Restart your PC, give it five minutes and take a screenshot of the Memory screen under Performance. Note the In use, Available and Cached figures.

**With your tabs open.** Open a set of sites you visit regularly. Give them a couple of minutes to load, then take the same screenshot. Switch between tabs and check whether anything feels sluggish.

**After closing the browser.** Exit it normally, wait another two minutes and check again. If usage stays high, look at the Processes tab to see what’s still running. Repeat the test with the same pages before drawing any conclusions.

## Conclusion

Opening 10 tabs brought my RAM usage up to 50%. I wouldn’t have known if I hadn’t been staring at Task Manager. The PC felt just as smooth as it did before.

Would I upgrade to 32 GB based on this test? No. I’d have to try the games and applications I actually struggle with before spending money on more RAM.

In the meantime, I’m quite happy to let Windows keep those files on standby. I may need them again. I certainly don’t need a screenshot of an empty cache.

## Frequently Asked Questions

### Is 50% RAM usage bad on Windows 11?

My PC had 7.9 GB available at 50% usage. Check how much memory you have left and whether your usual applications are slowing down. The same percentage on a PC with 8 GB leaves you with considerably less room.

### Why does Task Manager say 15.9 GB when I installed 16 GB?

On my PC, Task Manager listed 107 MB as hardware reserved. That accounts for the difference after rounding. You can check yours under Performance and then Memory.

### Why does the Committed figure say 12.9/51.6 GB on a 16 GB PC?

The first figure is the amount of memory Windows has committed. The second is the [commit limit](https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/introduction-to-the-page-file), which takes RAM and page files into account. I was using 8 GB of physical RAM when I took that reading.

### Do I need to install RAMMap to check RAM usage?

No. Task Manager is enough to see how much RAM you’re using and what’s available. RAMMap is useful if you want to dig into the details, particularly how much file data is active and how much is on standby.

**Related reading**  
[What Actually Happens When You Delete a File?](https://powellphurailatpam.github.io/blog/what-actually-happens-when-you-delete-a-file/)
