---
layout: article
title: "How to Set Up Google Search Console for a GitHub Pages Website"
seo_title: "How to Set Up Google Search Console for GitHub Pages"
permalink: /blog/google-search-console-github-pages/
date: 2026-12-27 20:10:00 +0530
description: "Verify your GitHub Pages site in Google Search Console using an HTML tag, check the live deployment, submit a sitemap and find your first search queries."
image: /assets/google-search-console-github-pages.webp
image_alt: "A magnifying glass over a verified webpage connected to three pages in a sitemap"
---

You’ve finally finished working on your portfolio. You’ve added your writing samples, checked all the links, and sent the URL to a friend to see if the website opens on their phone. It does.

So, how do you find out if someone can actually find your website on Google?

You could Google your name. But if someone found one of my articles while trying to fix a problem with their PC, I doubt they’d have typed “Powell Phurailatpam” into Google.

I’d be a lot more interested in knowing what they did type.

That’s where Google Search Console comes in. It lets you see which pages appear in Google Search, the queries people use to find them, and how often those appearances result in clicks.

Now, if you’re using GitHub Pages, you might run into a problem right off the bat.

Google asks you to verify that you own your website. One of the options involves adding a DNS record. But how exactly are you supposed to do that when you don’t own github.io?

Fortunately, you don’t have to. If you can edit your website’s homepage, you can verify it using an HTML tag. Let me walk you through it step by step.

## 1. Find out where your website is published

Open your website in a new tab and copy the address from the address bar.

Now, take a look at these two links.

- [My GitHub repository](https://github.com/powellphurailatpam/powellphurailatpam.github.io)
- [My portfolio](https://powellphurailatpam.github.io/)

The first takes you to the files I use to run my website. And the second takes you to the website itself. So, which one goes into Search Console? The second one. Keep the first tab open, though. You’ll need it to edit your site.

If you’re unsure which address to use, open your repository on GitHub and go to **Settings**. Under **Code and automation**, click **Pages**. Look for the address where GitHub says your site is live.

While you’re there, scroll down to [Build and deployment](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). If the source says **Deploy from a branch**, make a note of the branch and folder listed below it. You’ll need both in a minute.

![GitHub Pages showing the main branch and root publishing folder](/assets/pages-publishing-folder.png)

*Source: GitHub Docs*

[See GitHub’s example of the publishing folder setting](https://docs.github.com/assets/cb-24510/images/help/pages/publishing-source-folder-drop-down.png). In this example, the branch is **main** and the folder is **/(root)**. Check what yours says before you edit anything.

## 2. Add your GitHub Pages website to Google Search Console

Sign in to [Google Search Console](https://search.google.com/search-console) using the Google account you want to manage your website with.

Click **Add a website**. If you already manage a website, open the property selector in the top left corner and click **Add property**.

You might be wondering, “What’s a property?”

It’s simply the website, or part of a website, you want to track. Google gives you two options.

- **Domain** covers the domain across protocols and subdomains. You’ll need access to its DNS settings to verify ownership.
- [URL prefix](https://support.google.com/webmasters/answer/34592?hl=en) covers addresses that start with the URL you enter. It gives you several ways to verify ownership, including the HTML tag we’ll be using.

Select **URL prefix**, paste your website’s complete address, including `https://`, and click **Continue**.

For my portfolio, I used `https://powellphurailatpam.github.io/` because I wanted to track the entire website. Had I entered `https://powellphurailatpam.github.io/blog/` instead, I’d have left out my homepage and [writing archive](/archive.html).

What if your website is hosted at `https://username.github.io/my-project/`?

Keep the `/my-project/` part if that’s the only website you want to track. This is particularly useful if you have several projects under the same GitHub account.

## 3. Copy the HTML tag and add it to your homepage

In the verification window, you might see an option to download an HTML file. Scroll down to **Other verification methods** and expand **HTML tag**.

Click **Copy** and leave the tab open.

Now, go back to GitHub. Remember the branch and folder you checked earlier? Here’s where they come in handy.

- If you saw **main** and **/(root)**, select the main branch and look for index.html in the repository’s main file list.
- If you saw **main** and **/docs**, open the docs folder on that branch and look for index.html there.
- If GitHub listed a different branch, switch to that branch first.

Open `index.html` and click the pencil icon to edit it. Find the closing head tag, `</head>`, and paste the entire line you copied from Google immediately above it.

Here’s what that looks like in a simplified example.

```html
<head>
  <title>My portfolio</title>
  <meta name="google-site-verification" content="YOUR_CODE" />
</head>
```

Use the entire tag Google gave you. The line with YOUR_CODE just shows you where it goes. There’s no need to replace your existing title or add a second head section.

There’s a small distinction worth making here. If you see `<header>` next to your logo and navigation links, you’ve scrolled too far. The section you’re looking for is `<head>`, usually near the top of the file, where you’ll also find the page title.

Click **Commit changes**, enter a short description such as “Add Google Search Console verification,” and save the change to your publishing branch.

If your repository requires a pull request, the change needs to be merged before it goes live.

### What if you can’t find index.html?

If your homepage is an index.md file, you may be using a Jekyll theme that generates the HTML for you. Pasting a verification tag above your introduction won’t necessarily put it in the page’s head.

Here’s what you can do.

Check the layout your homepage uses. If it includes a file such as `_includes/head.html`, add the tag inside the head section there. The exact filename depends on your theme.

If your publishing source is GitHub Actions, check which source file or template your build uses to generate the homepage. Editing a generated file can work right up until the next build replaces it.

There’s also an easier option if you can publish a file at a specific address. Go back to Google’s **HTML file** method, download the file and publish it unchanged at the exact URL Google shows you. Open that URL in your browser before clicking **Verify**.

## 4. Check whether the tag is live

This is where I ran into trouble with my portfolio.

Yes, the one you’re reading this on.

The verification tag was already in my GitHub repository. Google still couldn’t find it.

As it turned out, GitHub Pages was still publishing the changes. Once the deployment finished, verification went through. The tag stayed exactly the same.

Here’s how you can check this yourself.

1. Open the **Actions** tab in your repository and look for the Pages deployment associated with your latest change.
2. Once it finishes successfully, open the live homepage in Chrome or Brave.
3. On Windows, press **Ctrl+U** to view the page source.
4. Press **Ctrl+F** and search for **google-site-verification**.
5. Check that the code matches the one in Search Console and appears before the closing head tag.

If you find it, switch back to Search Console and click **Verify** under the HTML tag option.

Once you see **Ownership verified**, click **Go to property**. Leave the tag in place. Google can check for it again.

If the search returns zero matches, check the branch, publishing folder and homepage template before trying again. GitHub will happily publish the wrong file if you ask it to.

## 5. Submit a sitemap if you need one

A sitemap is a file that lists the URLs you’d like search engines to discover.

Do you need one for a three-page portfolio where every page is accessible from the navigation menu?

Probably not. Google can follow those links. I added one because I plan to publish articles regularly, and I wanted a way to check how many URLs Google discovers through the file.

First, check whether you already have one. Try opening `sitemap.xml` at the end of your site’s base address. If that returns a 404, check your site’s `robots.txt` for a Sitemap entry or look in your publishing folder. For instance, you can open [my sitemap](https://powellphurailatpam.github.io/sitemap.xml) to see what an XML sitemap looks like.

If you don’t have one and only need to list a handful of pages, [a plain text file will do](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

If you publish from a branch, open the folder that contains your homepage. Select **Add file** and then **Create new file**. Name it **sitemap.txt**. Enter one complete URL per line, like this.

```text
https://username.github.io/
https://username.github.io/about.html
https://username.github.io/blog/
```

Replace the examples I listed above with your actual page addresses. Use consecutive lines in the file, without bullet points, headings or descriptions. Commit the file and open its published address to check that it works. If you use a build workflow, make sure it copies the file to the top level of the published site.

Now go to **Sitemaps** in Search Console. If the field already displays your website address, enter only the remaining part, such as **sitemap.txt** or **sitemap.xml**, and click **Submit**.

One little catch, though. If you create the file by hand, you’ll have to update it every time you add a page. My portfolio uses a Jekyll template that [adds new blog posts automatically](https://github.com/powellphurailatpam/powellphurailatpam.github.io/blob/main/sitemap.xml).

### What if Search Console says “Couldn’t fetch”?

Click the affected sitemap and select **Open Sitemap**. If it opens, copy the full URL into Search Console’s inspection bar and click **Test live URL**. Under **Page availability**, check whether crawling is allowed and whether the page fetch succeeded.

During my setup, the live test passed even though the Sitemaps report still showed “Couldn’t fetch.” Google could reach the file during that test. I couldn’t confirm it had processed the sitemap.

If you see the same thing, check [Google’s guide to sitemap errors](https://support.google.com/webmasters/answer/7451001?hl=en) and revisit the report later. Your website ownership stays verified independently of that result.

## 6. Check whether Google has indexed your website

Go back to the inspection bar. This time, paste the URL of your homepage.

If the result says **URL is on Google**, move on to your blog or another page you want to check.

If it says **URL is not on Google**, expand **Page indexing** and read the reason. Run a live test. If the page is accessible and eligible for indexing, click **Request indexing**.

You can do the same thing when you publish a new article. [Google doesn’t guarantee indexing](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), and repeatedly submitting the same URL won’t speed things up.

## 7. Find out what people searched for

Once you have some search data, open [Performance](https://support.google.com/webmasters/answer/7576553?hl=en) and select **Search results** if you see that option.

Click **Pages**, select the article you’re interested in and switch to **Queries**. The page filter stays applied, so you can see which searches brought up that particular article. Google leaves out some queries for privacy, so the list won’t include every search.

Let’s say you wrote a guide on setting up Search Console. It received 200 impressions and 10 clicks. That gives you a click-through rate of 5%.

Now imagine several of those impressions came from people searching for “where to put Google verification tag in Jekyll.”

I’d go back to the article and check whether a reader using Jekyll could actually follow the instructions. If all I’d told them was to open index.html, I’d have a pretty good idea of what to work on next.

## Conclusion

When Google couldn’t find my verification tag, the code was already on GitHub. The published homepage was still one update behind.

If you take one thing away from this guide, open the live page and check its source before clicking Verify. It takes a few seconds and can save you a fair bit of second-guessing.

Once you’re in, pick one page you’d like people to find. Check whether it’s indexed. Then, when the data starts coming in, look at the questions that brought people to it. That’s where Search Console starts getting interesting for a writer. Or for anyone who’s ever wondered how on earth someone found their website.

## Frequently Asked Questions

### Can I use Google Search Console with a free GitHub Pages website?

Yes. You can verify a github.io address using a URL-prefix property. You don’t need to purchase a custom domain.

### Do I need Google Analytics to use Search Console?

No. You can verify ownership with an HTML tag and use Search Console without installing Google Analytics.

### Do I have to verify every blog post separately?

No. If you verified the full site address and your blog posts fall under that URL prefix, they’re covered. You can still inspect each post individually.

### Can I remove the verification tag after Google verifies my site?

Keep it in place. If you redesign your homepage or switch themes, check that the [verification tag](https://support.google.com/webmasters/answer/9008080?hl=en) is still present in the published page.

### Why does my sitemap show fewer URLs than the number of articles in my portfolio?

My portfolio linked to 27 articles when I set up Search Console. My sitemap listed three pages. The articles were published on client websites. The homepage, archive and blog were the three pages hosted on mine.
