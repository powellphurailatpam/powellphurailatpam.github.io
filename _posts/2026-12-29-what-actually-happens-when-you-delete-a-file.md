---
layout: article
title: What Actually Happens When You Delete a File?
seo_title: What Actually Happens When You Delete a File?
permalink: /blog/what-actually-happens-when-you-delete-a-file/
date: 2026-12-29 01:51:00 +0530
description: Why can you sometimes recover a file after emptying the Recycle Bin? See what Windows does on hard drives and SSDs, and what to try after an accidental deletion.
image: /assets/delete-file.webp
image_alt: A sheet of paper breaks into pixels above an orange wastebasket beside an open hard drive.
---

You select a file, hit Delete, empty the Recycle Bin and go about your day, fairly confident that the file is gone.

Then someone tells you that it can still be recovered.

Which does make you wonder what exactly the Delete button has been doing all this time.

And if the file is still somewhere on your computer, how did you get your storage space back?

Say you have 2 GB of free space on your PC. You delete a 10 GB video, empty the Recycle Bin and now have roughly 12 GB to work with. Can you go ahead and download another 10 GB file?

You can. Although, if you want that video back, I’d hold off on the download.

**When you delete a file and empty the Recycle Bin, Windows generally makes the space it occupied available for reuse.** Whether you can still get the file back depends, in part, on the type of drive you’re using.

## What happens when you press Delete?

Let’s say you’ve just finished editing a video. You have the original recording, the edited version and a third file called Final.mp4, which, as anyone who’s ever edited a video will tell you, is rarely the final version.

Regardless, you decide to get rid of the original recording.

Under the usual settings, deleting it from a local folder on your Windows PC sends it to the Recycle Bin, provided the file fits. Open the bin and you’ll see the name of the recording, where you deleted it from and when you deleted it.

Right-click on it, select **Restore** and Windows puts it back where it came from.

Now, if you deleted the recording because you were running out of space, you may have noticed a slight inconvenience. You’re still running out of space.

The recording is sitting in the Recycle Bin on the same drive. You’ll need to remove it from there as well to reclaim the space. You can also use [Shift + Delete](https://support.microsoft.com/en-gb/accessibility/windows/keyboard-shortcuts-in-windows) to skip the Recycle Bin altogether.

<figure style="margin:1.6em 0;break-inside:avoid"><img src="/assets/file-deletion-1.png" loading="lazy" style="width:100%;height:auto" alt="Free space stays at 2 GB until the bin is emptied, then rises to 12 GB."><figcaption style="font-size:.87em;line-height:1.45;border-left:3px solid #de511a;padding-left:1em;margin-top:.85em">The orange squares show the space Windows still reserves for the video. Moving it to the bin changes where you find it.</figcaption></figure>

At this point, Windows uses a word that’s caused quite a bit of confusion.

*Permanently.*

## How can a permanently deleted file still be on your PC?

Still confused? Here’s a little experiment you can try without deleting anything.

Open File Explorer, go to **This PC**, right-click on your C drive and select **Properties**. Look for **File system** under the General tab. Chances are, it says NTFS.

One of the things NTFS maintains is a [Master File Table](https://learn.microsoft.com/en-us/windows/desktop/FileIO/master-file-table), or MFT. Every file on an NTFS drive has at least one entry in this table.

Among other things, the entry keeps track of the file’s name, its size and where Windows can find its contents. In fact, if a file is small enough, its contents can fit right inside the entry.

Our 10 GB recording is going to need a little more room.

Windows can store different parts of the recording in different places on the drive. When you double-click on the video, the file system knows where to find those parts and in what order to read them.

Once you empty the Recycle Bin, NTFS can reuse the file’s entry and the space occupied by the recording. On a conventional hard disk drive (HDD), the old data can remain there until something else overwrites it.

That’s how you can have 12 GB of free space and still have parts of your 10 GB video sitting on the drive. **Free space tells you how much room Windows can use. It tells you very little about what’s currently in it.**

## So, how does file recovery software work?

Suppose you’ve just realised that the edited video has no audio. Quite a hefty realisation to have at this stage of the process too, if you ask me.

The original recording would come in quite handy right about now.

If enough of the old file information is intact, recovery software may be able to locate the pieces of the recording and put them back together. Tools such as [PhotoRec](https://www.cgsecurity.org/wiki/PhotoRec) can also scan the drive for recognisable patterns in the data itself.

There’s a catch, though. Remember how Windows could store parts of your recording in different places?

If a recovery tool finds the beginning of the video but loses track of where the next part is, you could end up with a file that plays perfectly for a few minutes and then stops. You might even get the original filename back without a playable video.

And that 10 GB download I asked you to hold off on? Windows was free to put some of it right where your recording used to be.

<figure style="margin:1.6em 0;break-inside:avoid"><img src="/assets/file-deletion-2.png" loading="lazy" style="width:100%;height:auto" alt="A new write replaces two of six old video segments, leaving only the beginning and end."><figcaption style="font-size:.87em;line-height:1.45;border-left:3px solid #de511a;padding-left:1em;margin-top:.85em">In this simplified example, the download overwrites the middle of the video. Finding the beginning and end won’t bring those missing seconds back.</figcaption></figure>

## What if you’re using an SSD?

If you’ve been reading this on a fairly recent laptop, there’s a good chance you’ve been waiting for me to get to this bit.

Solid-state drives (SSDs) store data in flash memory. To understand why that makes a difference, imagine you have a notebook with a rather odd restriction. You can write on individual pages, but if you want to erase anything, you have to erase an entire chapter.

Now say you’ve filled a chapter and only three pages are worth keeping. You’d copy those three pages elsewhere before erasing the chapter.

An SSD does something similar. It writes data in **pages** and erases larger groups of pages called **blocks**. The process of moving the data that’s still in use and erasing blocks to make room for new data is called [garbage collection](https://www.kingston.com/en/blog/pc-performance/ssd-garbage-collection-trim-explained).

<figure style="margin:1.6em 0;break-inside:avoid"><img src="/assets/file-deletion-3.png" loading="lazy" style="width:100%;height:auto" alt="Three valid pages are copied into another block before all eight pages of the original are erased."><figcaption style="font-size:.87em;line-height:1.45;border-left:3px solid #de511a;padding-left:1em;margin-top:.85em">Each square is a page. The SSD preserves the three pages marked with a tick before erasing the original block.</figcaption></figure>

How does the SSD know which pages are worth keeping?

That’s where **TRIM** comes in. On supported drives, Windows can tell the SSD which areas it no longer needs after you delete a file.

Now, the SSD may get around to physically erasing those cells later. In the meantime, [some drives can return zeros](https://learn.microsoft.com/en-us/windows-hardware/drivers/storage/thin-provisioning) when software tries to read those areas.

As far as your recovery software is concerned, there’s very little it can do with 10 GB worth of zeros.

So, even if you haven’t saved a single file since emptying the Recycle Bin, you could still have trouble recovering that video from an SSD.

## What should you do if you accidentally deleted a file?

First, **stop using the affected drive as much as you can**. If you’re reading this on the very PC you deleted the file from, now would be a good time to switch to your phone.

Check the Recycle Bin. If you’ve already emptied it, think about where the file came from. Is the original recording still on your camera’s memory card? Did you send a copy to someone? If you had backups running, check those too.

There’s one other place I’d look before downloading anything.

### Check OneDrive’s Recycle Bin

If you saved the file in a folder that syncs with OneDrive, deleting it on your PC can delete it from OneDrive and your other synced devices too.

But OneDrive has a Recycle Bin of its own. Sign in to [OneDrive](https://onedrive.live.com/) using the account you synced the folder with, open **Recycle bin**, select the file and click **Restore**. Microsoft says deleted files in a [personal OneDrive account](https://support.microsoft.com/en-gb/sharepoint/sync/work-with-synced-files-in-file-explorer) stay there for up to 30 days.

Incidentally, if all you wanted was more space on your laptop, there’s a much simpler way to go about it. Once you’ve confirmed the file has synced, right-click on it in your OneDrive folder in File Explorer and select **Free up space**.

With Files On-Demand enabled, that leaves you with an online-only copy you can download again.

<figure style="margin:1.6em 0;break-inside:avoid"><img src="/assets/file-deletion-4.png" loading="lazy" style="width:100%;height:auto" alt="Free up space keeps a synced cloud copy. Delete also removes the file from OneDrive and synced devices."><figcaption style="font-size:.87em;line-height:1.45;border-left:3px solid #de511a;padding-left:1em;margin-top:.85em">For a fully synced file with Files On-Demand enabled, choose Free up space if you still want the cloud copy.</figcaption></figure>

### If you don’t have another copy

Luckily for all of us, Microsoft offers a free command-line tool called [Windows File Recovery](https://support.microsoft.com/en-gb/windows/experience/backup-recovery/windows-file-recovery) for local storage. Though, you’ll need a different drive to save any files it recovers.

But before you install it, consider where the installation files are going. If the missing video was on your C drive, downloading and installing a recovery tool on that very drive could overwrite some of the data you’re hoping to recover.

If it’s the only copy of something you can’t afford to lose, consider speaking to a data recovery professional before trying a series of tools.

## Conclusion

There are two very different reasons you might want to know what happens when you delete a file.

You’ve either deleted something you’d very much like to have back, or you’re about to hand your old laptop over to someone and would very much like them to never see it.

In the first case, check for another copy before you start installing recovery software. In the second, don’t rely on an empty Recycle Bin as proof that you’ve wiped the drive.

And if you happen to be editing a video, you might want to play it back with the sound on before deleting the original.

## Frequently Asked Questions

### 1. Does Shift + Delete make a file unrecoverable?

It skips the Windows Recycle Bin. Your chances of recovering the file still depend on the drive and what happened to the data after you deleted it.

### 2. How long do deleted files stay on a hard drive?

There’s no fixed time limit. A new file could overwrite part of a deleted one within minutes. On a conventional hard drive that sees very little use, the data could remain intact for much longer.

### 3. Can I recover a deleted file from an SSD?

Possibly. Check the Recycle Bin, cloud storage and backups first. If the SSD has processed a TRIM request for the space your file occupied, recovery software may already be unable to read the old data.

### 4. Why did my file disappear without going to the Recycle Bin?

Windows may ask you to permanently delete a file if it’s too large for the bin. You can check the size limit for each listed drive by right-clicking on the Recycle Bin and selecting **Properties**.

### 5. Will emptying the Recycle Bin delete a file I emailed to someone?

If you attached a copy to the email, the recipient still has that copy. If you sent a link to a file in cloud storage, deleting the original could leave them with a link that no longer works.
