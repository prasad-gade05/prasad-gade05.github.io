---
title: "Everything I Track (and the Stack Behind It)"
date: "2026-12-31"
thumbnail: "/blogs/assets/everything-i-track-(and-the-stack-behind-it).png"
category: ["Technical"]
slug: "everything-i-track-(and-the-stack-behind-it)"
---

# Everything I Track (and the Stack Behind It)

_In our day-to-day life, we knowingly or unknowingly create terabytes or even petabytes of data points. I just love recording, visualizing, and analyzing them. This is a showcase of all such analytics, tech scripts, and caveats that I use._

---

If you know me, you are already aware that I am always glued to my computer screen, and if you know me a bit better, you know that my niche professionally is digging through data and analyzing it. And it's not that I enjoy working with data because I chose it professionally or because I studied it academically; instead, an inclination to data led to these choices academically. Just looking at millions of data points that I generated every day — it just gives a sense of satisfaction and fulfillment, like just looking at it, and since I know the story behind it, that makes it more interesting to look at. For instance, looking at my screentime and seeing how there's no activity when I sleep as my laptop was off. Sounds simple, but it gives massive gratification when you actually look at the **patterns over months**. Looking at screen time spike up during exam season lol. My site getting increased traffic after I add something new or post a new blog. Looking at all of these data points and how they connect to each other and how they form a pattern gives a _different level of joy_.

Having these data points comes with the actual work that you have to put behind in order to capture, store, and analyze. Thanks to some very hardworking open-source developers, many of the capturing and analyzing tools that I use are already available; some with specific requirements, not so much — that is where I, along with my fleet of AI agents, write scripts, dashboards, and sometimes even full-fledged apps to get the work done.

Let me take you through all of them:

## Open-source tools I use

### [ActivityWatch](https://github.com/ActivityWatch)

By far one of my most favourite, and the one where I have spent quite a lot of time creating perfect categories, colors, etc.

Open-source app for your PC which tracks your PC screentime, and not just that — it also tracks the apps you used, app titles, domains on the browser that you surfed, etc. It has a fully customizable category creator which allows you to set your own rules and categories for apps using **regular expressions**. Seeing where your entire day was spent on your laptop, or seeing what you did the entire month, really puts things into perspective.

<iframe src="/embeds/personal-analytics-stack/charts.html?fig=activity" style="width:100%;height:640px;border:0;display:block;overflow:hidden;" loading="lazy" title="ActivityWatch 2026 Breakdown"></iframe>

### Google Analytics and [GoatCounter](https://github.com/arp242/goatcounter)

Both of these are used to track viewer traffic on websites; I use them on my portfolio site as well as all of my blog pages. It gives detailed diagnostics like traffic origin, user demographics such as country, browser, language, device used, etc. Really useful in knowing how much traffic your sites are driving.

<iframe src="/embeds/personal-analytics-stack/charts.html?fig=web" style="width:100%;height:620px;border:0;display:block;overflow:hidden;" loading="lazy" title="Website Traffic: GoatCounter and Google Analytics"></iframe>

### [Tokscale](https://github.com/junhoyeo/tokscale)

Yet another open-source tool that tracks your entire AI token usage across your desktop and gives detailed diagnostics. This one helps me compare my usage and decide which models to pay for based on my usage, model latency, etc. At a point, I was so obsessed with Tokscale that I created my own dashboard to see additional trends, patterns, and insights. As Tokscale allows you to export all the data as JSON, I simply export it and have created a single-page HTML app which takes this file and generates visuals. Some additional visuals that I have added are: **free vs. paid model comparison**, **model family-wise diagnostics**, **models with best cache rates and least latency**, just to name a few.

<iframe src="/embeds/personal-analytics-stack/charts.html?fig=tokscale" style="width:100%;height:730px;border:0;display:block;overflow:hidden;" loading="lazy" title="Tokscale AI Usage Diagnostics"></iframe>

### [TrafficMonitor](https://github.com/zhongyang219/TrafficMonitor)

This is a simple, small utility which lives on your desktop taskbar, shows live metrics such as CPU, memory usage, etc., and stores your daily internet traffic. This one also puts how much internet usage I have into perspective.

<iframe src="/embeds/personal-analytics-stack/charts.html?fig=traffic" style="width:100%;height:600px;border:0;display:block;overflow:hidden;" loading="lazy" title="TrafficMonitor Historical Internet Traffic"></iframe>

## Apps I built

Then come apps which I have created using my AI agents, _obviously_.

### Travel Analytics

Since I frequently travel between **Mumbai and Nashik**, I have created this app which ingests individual trips along with details such as timings, costs, etc., and creates a detailed dashboard. You won't believe how much this has helped me plan my commutes based on previous history.

<iframe src="/embeds/personal-analytics-stack/charts.html?fig=travel" style="width:100%;height:610px;border:0;display:block;overflow:hidden;" loading="lazy" title="Mumbai to Nashik Travel Analytics"></iframe>

### Expense Tracker

Now living away from home comes with a cost — and I mean it _literally_!! You see your UPI account get drained more than you expect. To see how much I spend and where, I created this desktop app which gives in-depth diagnostics for spending. Helps maintain discipline in spending as well.

<iframe src="/embeds/personal-analytics-stack/charts.html?fig=expense" style="width:100%;height:600px;border:0;display:block;overflow:hidden;" loading="lazy" title="Expense Tracker Spending Breakdown"></iframe>

### Finance Portfolio

Tracks all of my investments, fetches live interest rates in the markets, live share prices, and shows me my entire financial portfolio in one consolidated place, up-to-date and interactive.

### [Habit Tracker](https://github.com/prasad-gade05/Habit-Tracker), [Attendance Tracker](https://github.com/prasad-gade05/attendance), and [Nutrition Tracker](https://github.com/prasad-gade05/nutrition_tracker)

Each built because no app was available for my specific requirements. Best part of building my own apps is that **I own my data**. Habit tracker built to track everyday habits and see how consistent I am, attendance tracker to calculate how many lectures I can bunk in the future to maintain minimum attendance criteria, and nutrition tracker to track nutrients in each of my meals.

### [Everyday App](https://github.com/prasad-gade05/everyday_tracker)

**Everyday app:** A consolidated app that incorporates the habit tracker, mood tracker, and sleep tracker — basically an app which lets you log your every day and rate how it went, basically a little everyday log.

<iframe src="/embeds/personal-analytics-stack/charts.html?fig=everyday" style="width:100%;height:630px;border:0;display:block;overflow:hidden;" loading="lazy" title="Everyday Mood Calendar and Sleep Length"></iframe>

### [Phonebox](https://github.com/ersinkoc/phonebox)

Although not an analysis app, Phonebox is an open-source project which lets you turn your old Android phone into a live dashboard showcasing live metrics from your desktop. I incorporated several of my analytics into this as well, such as Tokscale, expense tracker, screentime via ActivityWatch, and travel analytics. Hooking outputs of one app to another also has its own fun.

<iframe src="/embeds/personal-analytics-stack/charts.html?fig=phonebox" style="width:100%;height:540px;border:0;display:block;overflow:hidden;" loading="lazy" title="Phonebox Live Telemetry Architecture"></iframe>

## Why charts matter

And finally, all of the analytics: just looking at charts and visuals simplify the data and tell a story which a thousand words couldn't tell gives a _different level of joy_. Take [my last blog](https://prasadgade.dev/blogs/how-civilizations-forget-things-they-never-stopped-repeating/) for instance, the civilizations simulation — all of the interactive charts in the blog really connect the whole story together, and the interactive bits give readers reason to stay on the site longer.
