---
layout: article
title: Why Is My Website Not Showing Up on Google? 9 Reasons and How to Fix Them
seo_title: Why Is My Website Not Showing Up on Google? 9 Fixes
permalink: /blog/website-not-showing-up-on-google/
date: 2026-12-28 20:12:00 +0530
description: Can’t find your website on Google? Use Search Console to check whether your page is indexed and work through nine possible causes and their fixes.
image: /assets/website-not-showing-up-on-google.webp
image_alt: A card index of webpages with an orange question mark in place of a missing page.
---

I recently Googled my name to see if I could find my writing portfolio.

Now, I wasn’t expecting my website to show up on the first page of Google for “content writer.” I was, however, fairly confident about my chances with “Powell Phurailatpam.”

Apparently, I’d overestimated them.

I could send you a link to my portfolio and you’d be able to open it just fine. Lose that link, though, and good luck finding it again.

So, why wasn’t my website showing up on Google?

In my case, Google didn’t even know my homepage existed. But what if you’ve had your website for a few months now? Or, for that matter, what if you could find it on Google up until a week ago?

Before you start making changes to your website, let’s find out what Google actually knows about it.

## How to check if Google has indexed your website

Open Google and type `site:` followed by your domain name. Make sure you don’t leave a space between the two.

Here’s [what I searched for](https://www.google.com/search?q=site%3Apowellphurailatpam.github.io) to check mine.

`site:powellphurailatpam.github.io`

<figure style="margin:1.6em 0"><a href="/assets/seo-results.jpg" aria-label="Open full-size screenshot. Google results for my homepage, blog, writing archive and Search Console guide."><img src="/assets/seo-results.jpg" width="698" height="590" loading="lazy" alt="Google results for my homepage, blog, writing archive and Search Console guide." style="height:auto;max-width:100%;display:block;margin:auto"></a><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.88em;line-height:1.5">All four pages showed up when I searched for my domain on 28 December 2026.</figcaption></figure>

Say you’ve published 10 articles and only three show up. Are the other seven missing? Possibly. Google [doesn’t always list every indexed page](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) in a `site:` search.

To check a particular page, open [Google Search Console](https://search.google.com/search-console) and select your website.

If you’re using GitHub Pages and haven’t set it up yet, I’ve written a separate guide on [how to set up Google Search Console for a GitHub Pages website](https://powellphurailatpam.github.io/blog/google-search-console-github-pages/).

1. Open the page you’re having trouble finding and copy the URL from your address bar.

2. Paste it into the **Inspect any URL** field at the top of Search Console and press **Enter**.

3. Expand **Page indexing** to see what Google found.

If it says **URL is on Google**, your page is eligible to appear in search results. If you can’t find it for a particular search, skip ahead to reason #8.

If it says **URL is not on Google**, make a note of the reason listed under **Page indexing**.

Now click **Test Live URL**. If it says **URL is available to Google**, you might be wondering, “Didn’t Google just tell me the opposite?”

It sounds that way, doesn’t it? The [live test](https://support.google.com/webmasters/answer/9012289?hl=en) checks whether Google can access your page now. The first result tells you whether Google has already included it in its index.

## 9 reasons why your website isn’t showing up on Google

### 1. You’ve only recently published your website

When I inspected my homepage, Search Console said **URL is unknown to Google**.

Google hadn’t discovered the page yet. I could’ve spent hours rewriting my homepage, but Google would still have had to find it to appreciate the effort.

**How to fix it**

Run the live test. If Google can access your page and indexing is allowed, click **Request Indexing**. You can do this for your homepage and a few other important pages.

But what if you have 200 articles and pages? Skip to #4 before you do this 200 times.

### 2. You’re blocking Google from crawling your website

When Google visits a page to see what’s on it, it’s crawling the page. You can control which pages it visits using a file called `robots.txt`. You’ll usually find it at `https://example.com/robots.txt`. Replace `example.com` with your domain name.

If the entire file looks like this, you’ve got a problem.

<figure style="margin:1.5em 0"><pre style="white-space:pre-wrap;overflow-wrap:anywhere"><code>User-agent: <mark style="background:#ffc599;color:#202724">*</mark>
Disallow: <mark style="background:#ffc599;color:#202724">/</mark></code></pre><figcaption style="font-size:.88em;line-height:1.5;border-left:3px solid #e95e1d;padding-left:1em"><strong>robots.txt</strong> · The asterisk covers all crawlers that follow these rules. The slash blocks the whole site. Keep the two directives on separate lines.</figcaption></figure>

This asks crawlers to stay out of your entire website.

**How to fix it**

Look for **Crawl allowed?** in the inspection report. If it says **No**, then you should check the rules. `Disallow: /blog/`, for instance, could explain why Google can crawl your homepage but can’t access any of your blog posts.

<figure style="margin:1.6em 0"><a href="/assets/seo-crawl.jpg" aria-label="Open full-size screenshot. Search Console shows Crawl allowed? Yes, Page fetch Successful, and Indexing allowed? Yes."><img src="/assets/seo-crawl.jpg" width="425" height="113" loading="lazy" alt="Search Console shows Crawl allowed? Yes, Page fetch Successful, and Indexing allowed? Yes." style="height:auto;max-width:100%;display:block;margin:auto"></a><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.88em;line-height:1.5">Here’s what I saw on my homepage. Check all three rows before changing anything.</figcaption></figure>

Remove or narrow the rule that’s blocking the pages you want Google to visit. Leave unrelated rules alone and run the live test again.

### 3. You’ve asked Google not to index your page

A `noindex` tag comes in handy when you want to keep a client’s website out of Google until they’ve approved it. It works equally well once they’ve approved it, unfortunately.

**How to fix it**

Check **Indexing allowed?** in Search Console. If it says **No** and mentions a robots meta tag, right-click the page, select **View page source** and search for `noindex`.

<figure style="margin:1.5em 0"><pre style="white-space:pre-wrap;overflow-wrap:anywhere"><code>&lt;meta name="robots" content="<mark style="background:#ffc599;color:#202724">noindex</mark>"&gt;</code></pre><figcaption style="font-size:.88em;line-height:1.5;border-left:3px solid #e95e1d;padding-left:1em"><strong>HTML</strong> · Look for noindex in the content attribute. This example keeps the page out of search results.</figcaption></figure>

Remove the tag from pages you want indexed or change the search visibility setting in your website builder. If the report mentions an `X-Robots-Tag` HTTP header, check your server settings or ask your hosting provider to help you remove it.

Remember to keep the page accessible to Google while you do this. [Blocking it in robots.txt](https://developers.google.com/search/docs/essentials/technical) could prevent Google from seeing that you’ve removed the tag.

### 4. There’s no link to the page you’ve published

Here’s a quick exercise for you. Open your homepage and try to get to your latest article without typing anything into the address bar.

Can you?

Click **Blog** at the top of this page and you’ll find my first article. Had I simply uploaded it to GitHub, how would you have known where to look?

**How to fix it**

Add a link to the article from your blog page. If you’ve written something related, link to it from there as well.

<figure style="margin:1.6em 0"><img src="/assets/seo-links.webp" width="1280" height="427" loading="lazy" alt="Two internal links lead from the homepage to the blog and then to an article." style="height:auto;max-width:100%;display:block;margin:auto"><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.88em;line-height:1.5">Two clicks from the homepage. Try tracing the same route to your latest post.</figcaption></figure>

You can also submit a [sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), a file listing the URLs you’d like search engines to discover. Open **Sitemaps** in Search Console, enter your sitemap’s address in the space provided and click **Submit**.

If Search Console already says **Discovered – currently not indexed**, Google knows where the page is. It just hasn’t crawled it yet.

### 5. Google runs into an error when it tries to open your page

Say you’ve changed an article’s URL and updated the link on your homepage. What happens when someone clicks on the link you shared on LinkedIn six months ago?

Sounds like a problem waiting to happen, no?

**How to fix it**

Inspect the old URL and check **Page fetch**. If it returns a **404** and you’ve moved the article, set up a permanent redirect to its new address if your host supports it. Update the links on your own website as well.

If you deleted the article and there’s no replacement, a 404 is fine. For a persistent **5xx** server error, send your host the URL, the error message and the time you ran the live test.

### 6. Google has indexed a different version of your page

Take a look at these two URLs.

- `https://example.com/blog/`
- `https://example.com/blog/index.html`

Both could open the same page. Google picks one address, called the canonical URL, to show in search results.

**How to fix it**

Under **Page indexing**, compare **User-declared canonical** with **Google-selected canonical**. If Google’s picked the address you want people to visit, you can leave the other one alone.

<figure style="margin:1.6em 0"><a href="/assets/seo-canonical.jpg" aria-label="Open full-size screenshot. Google selected the inspected homepage as its canonical URL, matching the address I specified."><img src="/assets/seo-canonical.jpg" width="540" height="127" loading="lazy" alt="Google selected the inspected homepage as its canonical URL, matching the address I specified." style="height:auto;max-width:100%;display:block;margin:auto"></a><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.88em;line-height:1.5">“Inspected URL” means Google picked the page I was checking. In this case, we agreed.</figcaption></figure>

If it’s picked a different page altogether, check the canonical tag in your page’s source code. Make sure the tag, your internal links and your sitemap all point to the address you want Google to use.

### 7. Your article leaves the reader with the same question they started with

Had I simply asked you to “check for technical SEO issues,” you’d probably have gone back to Google to find out how.

**How to fix it**

If Search Console says **Crawled – currently not indexed**, Google has visited the page and hasn’t indexed it. The [report](https://support.google.com/webmasters/answer/7440203?hl=en) doesn’t tell you that your writing is bad.

Check whether you’ve already answered the same question on another page. Then try following your own instructions from start to finish. Where did you have to open another tab to look something up?

That’s usually a good place to start editing.

### 8. You’re looking for your website using a highly competitive keyword

Someone Googling my name probably knows who they’re looking for. Someone searching for “content writer” could be looking to hire one, become one or find out how much one earns.

**How to fix it**

Open the [Performance report](https://support.google.com/webmasters/answer/7576553?hl=en) in Search Console. Click **Pages**, select the page you’re interested in and switch to **Queries**.

Once you have some data, look at the searches your page appeared for. Would someone making those searches find what they needed on your page?

Say you repair laptops in Imphal. Your homepage title reads “Home” and the only mention of Imphal is in the footer. I’d start by telling visitors what you repair and where you’re based before they have to scroll all the way down to find out.

### 9. Google has taken manual action against your website

A human reviewer at Google can flag pages that violate its spam policies. Affected pages can drop in rankings or disappear from Search.

**How to fix it**

In Search Console, expand **Security & Manual Actions** and click **Manual actions**.

If you see **No issues detected**, you can rule this one out. Otherwise, open the [manual action report](https://support.google.com/webmasters/answer/9044175?hl=en), check which pages are affected and follow Google’s instructions. Once you’ve addressed the issue across all affected pages, request a review and explain what you’ve changed.

## How I got my website to show up on Google

Remember the sitemap I asked you to submit earlier? Here’s what Google Search Console had to say about mine.

**Couldn’t fetch.**

Under **Discovered pages**, it said **0**.

<figure style="margin:1.6em 0"><a href="/assets/seo-sitemap.jpg" aria-label="Open full-size screenshot. The sitemap report shows Couldn’t fetch and zero discovered pages for sitemap.xml."><img src="/assets/seo-sitemap.jpg" width="852" height="114" loading="lazy" alt="The sitemap report shows Couldn’t fetch and zero discovered pages for sitemap.xml." style="height:auto;max-width:100%;display:block;margin:auto"></a><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.88em;line-height:1.5">That zero belongs to the sitemap report. Now compare it with the homepage inspection below.</figcaption></figure>

I’d already checked that Google could access my homepage using the live test. I’d also requested indexing for my homepage, writing archive and blog. I’d submitted my first article separately.

When I checked again the following day, I could find both my portfolio and my blog by Googling my name. The `site:` search brought up all four pages, including the article you’d probably find the most amusing under the circumstances.

*How to Set Up Google Search Console for a GitHub Pages Website.*

I went back to Search Console and inspected my homepage. Sure enough, it said **URL is on Google**.

<figure style="margin:1.6em 0"><a href="/assets/seo-indexed.jpg" aria-label="Open full-size screenshot. URL Inspection says URL is on Google and Page is indexed for my homepage."><img src="/assets/seo-indexed.jpg" width="944" height="292" loading="lazy" alt="URL Inspection says URL is on Google and Page is indexed for my homepage." style="height:auto;max-width:100%;display:block;margin:auto"></a><figcaption style="margin:.7em 0;padding-left:1em;border-left:3px solid #e95e1d;font-size:.88em;line-height:1.5">Same website, same day. Google had already indexed my homepage.</figcaption></figure>

And the sitemap?

Still couldn’t fetch it.

That zero told me how many page URLs Google had read from [that particular sitemap](https://support.google.com/webmasters/answer/7451001?hl=en). It told me nothing about how many pages from my website were already on Google. I still had a sitemap issue to look into, though.

## How long does it take for a website to show up on Google?

In my case, I could find all four pages by the following day. I can’t tell you which of the steps I took got Google to visit them or how long it would’ve taken had I done absolutely nothing.

According to [Google](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), crawling alone can take anywhere from a few days to a few weeks. And there’s no guarantee that Google will index a page once it’s crawled it.

Check the **Last crawl** date in the indexing report. If you removed a `noindex` tag on Friday and Google last visited on Wednesday, you’re still looking at Wednesday’s results.

## Conclusion

Start by inspecting the exact page you expected to find. That’s how I confirmed my homepage was indexed while another report in the very same tool was showing me a rather discouraging zero.

And if you’ve just published your website, give Google some time. You could always start working on your second blog post.

Which, incidentally, is what I did.

## Frequently asked questions

### 1. Can I get my website on Google for free?

Yes. Both organic search listings and Google Search Console are free.

### 2. Do I need a sitemap to appear on Google?

No. Google can follow links. A sitemap helps with large sites and new ones with few incoming links.

### 3. Why is my homepage indexed but my blog posts aren’t?

Google indexes pages individually. Inspect a missing post. If several share the same issue, check your blog post template.

### 4. Will requesting indexing multiple times speed things up?

No. Repeated requests won’t get the same URL crawled any faster.

### 5. Why is my website indexed but not ranking?

You may be ranking for searches you haven’t tried. Check **Queries** in your Performance report.

### 6. Can a website hosted for free rank on Google?

Yes. You’re reading an article on a website hosted for free on GitHub Pages. If you found this article through Google, I suppose I could’ve saved you the trouble of reading this answer.
