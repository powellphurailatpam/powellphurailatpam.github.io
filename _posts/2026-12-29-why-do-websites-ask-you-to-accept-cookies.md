---
layout: article
title: Why Do Websites Ask You to Accept Cookies?
seo_title: Why Do Websites Ask You to Accept Cookies?
permalink: /blog/why-do-websites-ask-you-to-accept-cookies/
date: 2026-12-29 00:58:00 +0530
description: What happens when you click Reject all? Learn which cookies keep your cart working, how consent is saved and how to change your choice in Chrome.
image: /assets/cookies-cover.webp
image_alt: A chocolate chip cookie with a bite missing beside two privacy switches in a browser window.
---

If you clicked **Decline** when my website asked to use analytics cookies, I have a question for you.

How do you suppose it remembers you said no?

I could ask you again every time you opened one of my articles. But I’m trying to get you to read more than one of them.

Whether a website needs your permission to use a cookie often depends on what it plans to do with it. Remembering what you put in your shopping cart is one thing. Using your browsing activity to personalise ads is another.

So, what exactly are you agreeing to when you click **Accept all**? That's the big question.

## What exactly is a cookie?

Say you click **Reject all** on a shopping website. You add a ₹4,000 pair of headphones to your cart and go back to check whether the considerably cheaper pair you saw earlier also has active noise cancellation.

When you open your cart again, the first pair is still there. But you haven’t signed in, so how does the website know which shopping cart is yours?

Here’s one way it can work.

1. When you add the headphones, the store creates a cart on its server and assigns it an ID.

2. It asks your browser to save that ID in a small piece of data called a cookie.

3. When you open your cart, your browser sends the cookie back with the request.

4. The store uses the ID to look up your cart and shows you what’s in it.

The cookie could contain something as uninteresting as `cart_id=8247`. The store can keep the product name, quantity and price on its end.

<figure style="margin:1.6em 0"><div style="display:flex;flex-wrap:wrap;gap:12px"><div style="flex:1 1 235px;min-width:0;padding:16px 18px;border:1px solid #c9c6bd;background:#f3f0e8;border-radius:10px"><strong style="color:#9c360e;display:block;font-size:.88em">In your browser</strong><code>cart_id=8247</code></div><div style="flex:1 1 235px;min-width:0;padding:16px 18px;border:1px solid #c9c6bd;background:#f3f0e8;border-radius:10px"><strong style="color:#9c360e;display:block;font-size:.88em">At the store</strong>Cart 8247 · Headphones × 1 · ₹4,000</div></div><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.87em;line-height:1.5">The store uses the number in your cookie to find the matching cart.</figcaption></figure>

If you’ve ever left your bag at the entrance of a supermarket and been handed a numbered token, you’re familiar with the arrangement. The token doesn’t need to have a list of everything in your bag printed on it.

Incidentally, this also explains why you might find an item in your cart on your laptop and an empty cart on your phone. Your phone didn’t get a token. If you sign in on both devices, the store may be able to link the cart to your account instead.

You can read more about [how browsers handle cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) on MDN.

## Why do I need to give a website permission to use cookies?

Well, in the shopping cart example, you generally wouldn’t have to.

Under [EU rules on online privacy](https://europa.eu/youreurope/business/growing/digitalising/online-privacy/index_en.htm), a website can use a cookie without asking for consent first if it’s strictly necessary to provide a service you’ve explicitly requested. Keeping track of the items you’ve added to your cart is one example.

Now, let’s say you decide ₹4,000 is a bit much and leave the website.

The retailer would quite like to remind you about those headphones the next time you’re reading the news. To do that, it might work with an advertising company that uses cookies to recognise your browser across different websites.

How much of that is necessary for you to add a pair of headphones to your cart?

Exactly.

Under those same EU rules, using third-party cookies for that kind of behavioural advertising requires prior consent. The rules vary depending on where you are and which laws apply to the website, so you won’t see the same options everywhere.

### What’s the difference between first-party and third-party cookies?

Take the news website you’re reading. A cookie belonging to that site is a **first-party cookie** in this context. A cookie belonging to a separate advertising site embedded on the page is a **third-party cookie**.

Why the rather specific “in this context”?

Open the advertising company’s own website in a new tab and it’s now the site you’re visiting directly. A cookie from that site can be first-party there.

So, if you’re trying to decide whether to allow a cookie, I’d pay particular attention to what it’s being used for. A first-party cookie can be used to track your activity too.

## Should you accept or reject cookies?

If you’ve opened a website to read one article and you’d rather it didn’t use optional cookies, go ahead and click **Reject all** or **Decline**.

But what if you’d like the website to remember your preferred language and have very little interest in helping it figure out which headphones to sell you?

Click **Manage preferences** or **Customise**. The wording varies, but you’ll often come across some combination of the following options.

- **Strictly necessary cookies** help with things like keeping you signed in as you move from one page to another. You’ll often find the toggle greyed out.
- **Preference cookies** can remember choices such as your language or the region you’ve selected.
- **Analytics cookies** can help a website owner understand which pages people visit and how they use the site.
- **Advertising cookies** can help advertisers personalise ads or measure whether someone who saw an ad went on to make a purchase.

Read the description beside each option, enable the ones you’re comfortable with and click **Save preferences**.

One little detail worth checking before you leave that screen is the wording on the button itself. If you’ve spent the last minute turning off half a dozen options, **Accept all** would be a rather unfortunate choice of exit.

## What happens when you decline cookies on my website?

Scroll down to the bottom of this page and click **Analytics preferences**. You can also try this on [my portfolio homepage](https://powellphurailatpam.github.io/).

You’ll see two options, **Decline** and **Allow**.

<figure style="margin:1.6em 0"><img src="/assets/analytics-prompt.jpg" width="390" height="221" style="max-width:100%;height:auto" alt="My portfolio’s Allow analytics cookies prompt with Decline and Allow buttons."><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.87em;line-height:1.5">The prompt on my portfolio. You can reopen it from the footer.</figcaption></figure>

If you click **Allow**, my website loads Google Analytics to help me measure visits and clicks. If you click **Decline** on your first visit, it skips that step. You can still read both my blog and my writing samples.

Which brings us back to my question. How does the site remember you said no?

My website uses a browser feature called [local storage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). Both cookies and local storage can save information in your browser. One difference is that your browser can automatically send cookies with matching requests. It doesn’t automatically send everything in local storage along with them.

The website’s code can still read that information and choose to send it somewhere. In this case, the code reads your answer to decide whether to load Google Analytics and whether to show you the prompt again.

### Here’s how you can check for yourself

If you’re using Google Chrome on a computer, I’ll show you exactly where your answer is saved. Open my homepage and make your choice. You can leave your existing choice alone if you’ve already made one.

1. Right-click anywhere on the page and select **Inspect**.

2. Look for the **Application** tab at the top of the panel that opens. If you can’t see it, click the double arrow to reveal the other tabs.

3. Under **Storage**, expand **Local Storage** and select `https://powellphurailatpam.github.io`.

4. Look for `portfolio-analytics-v1` in the **Key** column.

If you declined, the value beside it should say `no`. If you allowed analytics, it should say `yes`.

<figure style="margin:1.6em 0"><div style="display:flex;flex-wrap:wrap;gap:12px"><div style="flex:1 1 235px;min-width:0;padding:16px 18px;border:1px solid #c9c6bd;background:#f3f0e8;border-radius:10px"><strong style="color:#9c360e;display:block;font-size:.88em">Decline</strong><code>portfolio-analytics-v1</code> → <strong>no</strong></div><div style="flex:1 1 235px;min-width:0;padding:16px 18px;border:1px solid #c9c6bd;background:#f3f0e8;border-radius:10px"><strong style="color:#9c360e;display:block;font-size:.88em">Allow</strong><code>portfolio-analytics-v1</code> → <strong>yes</strong></div></div><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.87em;line-height:1.5">In Local Storage, the key stays the same. The value changes with your answer.</figcaption></figure>

That’s it. You’ve just opened a panel full of developer tools to look at a word that’s three letters long at most.

If you can’t find the entry, check that you’ve selected the right website and that your browser allows it to save site data. Google also has an [illustrated guide to viewing local storage](https://developer.chrome.com/docs/devtools/storage/localstorage).

Now, if you’re curious about the cookies themselves, expand **Cookies** in the same panel and select the site. You’ll notice the preference we just looked at lives in a different section altogether.

You can close the panel now. There’s no need to delete or edit anything in there.

## How to change your mind after accepting cookies

Look for a link labelled **Cookie settings**, **Privacy choices** or **Manage consent**. I’d start with the website’s footer.

On my site, click **Analytics preferences** and select **Decline**. The site saves your new answer, tries to clear the Google Analytics cookies it uses and reloads the page if Analytics was already running.

There’s a separate question here, though. What happens to the information a website has already collected?

Changing a preference today doesn’t automatically erase yesterday’s records. If you want to request deletion of information a company holds about you, check its privacy policy for instructions.

### How to clear cookies for just one website in Chrome

If you’d like to remove the data a particular website has saved in your browser, you can do that without signing yourself out of every other website you use.

1. Open Chrome’s three-dot menu and click **Settings**.

2. Select **Privacy and security**, then **Third-party cookies**.

3. Click **See all site data and permissions**.

4. Search for the website, check the address and click the delete icon beside the relevant entry.

5. Confirm your choice.

[Clearing a site’s data](https://support.google.com/chrome/answer/95647?hl=en) can sign you out of that site and remove saved preferences. If your only goal is to withdraw consent, use the website’s own settings first.

Remember that little `no` we found earlier? Clear my site’s local storage and you’ll get rid of that too.

Which brings us right back to why I might ask you the same question twice.

## Conclusion

The next time a website asks you to accept cookies, ask yourself what you want it to remember.

I’d quite like an online store to remember the headphones I put in my cart while I compare prices. Whether I’d like to be reminded of them every time I open a news article is a different matter altogether.

And if you declined analytics when you opened this article, you now know where my website keeps your answer.

I do hope you enjoyed reading it. I’ll have a little less data to go on.

## Frequently asked questions

### 1. Why do websites keep asking me to accept cookies?

You may have cleared your site data, switched browsers or opened the website on another device. The site may also ask again if your saved choice expires or it changes how it uses your data.

### 2. Can a website still track me if I reject cookies?

Yes. A website can still receive information such as your IP address when you request a page. If you sign in, it can also associate activity with your account. Rejecting optional cookies doesn’t make you anonymous.

### 3. Will rejecting advertising cookies stop me from seeing ads?

No. A website can display ads based on the page you’re reading. A headphone review is a reasonably good place to advertise headphones, even if the advertiser knows absolutely nothing about you.

### 4. Does Incognito mode prevent websites from using cookies?

No. Chrome can temporarily store cookies and site data during an [Incognito session](https://support.google.com/chrome/answer/95464?hl=en). Close all Incognito windows to end the session and clear that temporary site data.

### 5. Will clearing cookies delete my saved passwords?

Clearing cookies alone won’t delete passwords saved in your browser’s password manager. It can sign you out, though, so make sure you can get back into the account first.
