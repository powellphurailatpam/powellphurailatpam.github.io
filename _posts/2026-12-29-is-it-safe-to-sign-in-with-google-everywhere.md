---
layout: article
title: Is It Safe to Sign In With Google Everywhere?
seo_title: Is It Safe to Sign In With Google Everywhere?
permalink: /blog/is-it-safe-to-sign-in-with-google-everywhere/
date: 2026-12-29 22:39:00 +0530
description: Is Sign in with Google safe? Learn what websites can see, how to review Google Drive permissions and how to disconnect apps without losing your login.
image: /assets/sign-cover.webp
image_alt: A brass key and an identity card in front of a browser window.
---

You’ve just spent a good 20 minutes trying to get your CV down to two pages. You find a free PDF compressor, upload the file and wait for it to do its thing. And just as you’re about to download it, the website asks you to create an account.

Of course it does.

There’s a **Sign in with Google** button right below the registration form.

Two clicks later, you have your PDF and, apparently, a lifelong relationship with a website you’ll probably never visit again.

So, what exactly did you agree to? Can the website now go through your Google Drive? And how do you find out how many other websites you’ve done this with?

## What does a website get when you sign in with Google?

The short answer is that **signing in with Google is generally safe on websites you trust**. The website gets some basic information about you. It doesn’t get your Google password or automatic access to your emails, photos or files.

According to [Google’s guide to signing in](https://support.google.com/accounts/answer/12921417?hl=en), the basic information you agree to share includes your name, email address and profile picture.

Now, if you’re wondering whether the PDF compressor has a copy of your CV, it very well might. You uploaded it before you even signed in.

That’s the bit I’d be more concerned about in this particular situation. Your CV probably has your phone number, where you live, where you’ve worked and possibly the contact details of a couple of people who were kind enough to vouch for you.

You could’ve created a separate account with a perfectly good password and handed over the exact same document.

## How does the website know it’s you?

Say you go back to the same website six months later. You click on Sign in with Google, choose your account and there’s your name in the top right corner. How did the website recognise you if it never got your password?

Google gives the website what’s called an [ID token](https://developers.google.com/identity/openid-connect/reference). Think of it as a signed note from Google confirming which account you’ve signed in with and which website the note is meant for.

The website can check that the note is genuine. It can then use the unique identifier in it to pull up the account you created six months ago.

If you’ve looked this up before, you’ve probably come across the term **OAuth**. There’s a small distinction here that makes a lot more sense once you try importing a file. Let me explain.

[OpenID Connect](https://developers.google.com/identity/authentication) handles the part where Google confirms who you are. It’s built on OAuth 2.0, which lets you give an app permission to do something on your behalf, such as opening a document in Google Drive.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/sign-1.png" alt="Signing in verifies identity, uploading sends a copy and connecting Drive grants the requested access." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">Importing from Drive is a separate decision from signing in.</figcaption></figure>

And this is where I’d slow down a bit before clicking Continue.

## What if you choose “Import from Google Drive”?

Let’s go back to the PDF compressor. This time, your CV is on Google Drive and you’d rather skip the whole process of downloading it to your computer just to upload it somewhere else.

The website offers to import it directly. Fair enough. It needs to be able to read the file to compress it.

But how many files does it need to read?

[Google’s documentation for developers](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) lists the different levels of access an app can request. One lets an app work with specific files you open with it, share with it or create through it. Another lets it view and download **all your Google Drive files**.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/sign-2.png" alt="In an example folder, specific access covers only the CV. Read-only access to all files includes the invoice, ID and bank statement." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">Read-only describes what the app can do. Check which files it covers, too.</figcaption></figure>

What’s interesting about the second one is that it’s read-only.

I think most of us would be quite relieved to see the words “read-only”. At least the app can’t accidentally delete anything.

But if I have copies of my bank statements, invoices and ID proofs on Drive, I’d still quite like to know why a PDF compressor needs to read them. Anyone would be a bit concerned.

An app that backs up your entire Drive has a fairly good reason to ask for that kind of access. A website that’s supposed to shave 200 KB off a CV has a little more explaining to do.

So if the request seems excessive, cancel it. You can upload a local copy if you trust the service with that document. For anything particularly sensitive, I’d look for an offline option first.

## Is it safer to use a separate password for every website?

That depends on what you mean by a separate password.

If you’ve been using the same password for your email, a shopping website and a forum you joined in 2014, I’d pick Sign in with Google over that arrangement.

If the forum leaks your password, someone could try the same combination of email and password elsewhere. And that'd basically be the end of your internet life. Kidding.

When you sign in through Google, the forum never gets your Google password in the first place.

If you already use a password manager to generate a [unique password for each account](https://support.google.com/accounts/answer/32040?hl=en), you’ve dealt with the reuse problem. I’d then base the decision on how easily I could get back into the account if something went wrong.

## What happens if you lose access to your Google account?

Imagine you used your college email address to sign up for a design tool. You’ve since graduated, your college has disabled the email account and you need a copy of the portfolio you put together in your final year.

You can still remember the email address. Unfortunately, so can the design tool. The two of you agreeing on what it was doesn’t get you very far.

If Google was your only way in, you could be locked out of the design tool too. Whether you can recover the account depends on what the service offers and whether you set up another way to sign in.

Even a separate password might only get you so far. Where does the website send the verification code when you try signing in on a new laptop?

For anything I’d hate to lose, I’d check the email address on the account, see if I could add another sign-in method and keep a copy of important files elsewhere.

<figure style="margin:1.6em 0"><img loading="lazy" src="/assets/sign-3.png" alt="Add another login, test it in a private window and check that your files or purchases are there." style="width:100%;height:auto"><figcaption style="font-size:.87em;line-height:1.5;margin-top:.8em;border-left:3px solid #d7521b;padding-left:1em">Keep your original session open while you test the alternative.</figcaption></figure>

I’d also make sure my personal Google account has [up-to-date recovery details](https://support.google.com/accounts/answer/46526?hl=en) and [2-Step Verification](https://support.google.com/accounts/answer/185839?hl=en) enabled.

## How to check which websites are connected to your Google account

You can do this without going through years of welcome emails. Open the [linked apps page in your Google Account](https://myaccount.google.com/connections). If you have multiple accounts, check the profile picture in the top right corner first.

There are two things worth checking here, and the same app can show up under both.

### 1. Find the websites you’ve signed in to with Google

Select **Sign in with Google**, choose a website and click **See details**. If it has more than one connection, look for the section that explains how Google helps you sign in.

If you still use the website, open it in another tab and check its account settings before disconnecting anything. If it lets you add a password or another way to sign in, set that up and test it in a private browser window. Make sure you land in the same account with your existing files or purchases.

Once you’re ready, select **Stop using Sign in with Google** and then **Confirm**.

### 2. Find the apps that can access your Google data

Go back to the linked apps page. Select **Access to** and choose a Google product, such as Drive. Select an app and click **See details** to review what it can do.

If it no longer needs that access, select **Remove access** and then **Confirm**. [Google’s instructions](https://support.google.com/accounts/answer/13533235?hl=en) also cover apps with more than one type of connection.

Say you still use the PDF compressor but you’re happy uploading files from your computer. You can remove its Drive access and keep using Google to sign in. The next time you try importing something from Drive, you may have to grant permission again.

## Does removing access delete your data?

Remember the CV you uploaded at the very beginning? It’s quite possible that disconnecting Google has done absolutely nothing to it.

Removing access stops the app from fetching more data through that permission. It can’t take back a copy the app has already saved.

If you’re done with the service altogether, sign in while you still can. Check your upload history, delete any documents you no longer want stored there and look for the option to delete your account. Check the service’s retention policy if you need to know how long it keeps copies.

Then go back to Google and remove any remaining connections.

## Conclusion

I’d be perfectly comfortable using Google to sign in to a website I trust. What I’d pay closer attention to is the next thing the website asks me to do.

If you’ve got five minutes, open your linked apps page and start with the ones that can access Drive or Gmail. Pick one and see if you can explain why it still needs that permission.

And if you’re wondering whether you really need an account to compress a PDF, I’m right there with you.

## Frequently Asked Questions

### Can a website read my Gmail if I sign in with Google?

Knowing your Gmail address doesn’t give a website access to your inbox. An app would need additional permission to read your messages. You can check for Gmail access on your linked apps page.

### Is signing up with my Gmail address the same as signing in with Google?

No. You can type your Gmail address into a registration form and create a password with the website itself. When you use Sign in with Google, Google verifies your identity for the website.

### Can I switch from Google sign-in to an email and password?

Some websites let you add a password in your account settings. Others only support the sign-in method you originally chose. Check the website’s help page before registering again, or you could end up with two accounts.

### Can I use Sign in with Google again after disconnecting it?

Yes, if the website still offers it. Google may ask you to share your basic profile information again. Whether your old files are still there depends on what the website kept and whether you deleted the account.

## Related reading

- [What Actually Happens When You Delete a File?](/blog/what-actually-happens-when-you-delete-a-file/)
- [What Happens to Your Files When You Stop Paying for Cloud Storage?](/blog/what-happens-to-your-files-when-you-stop-paying-for-cloud-storage/)
