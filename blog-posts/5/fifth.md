---
title: "How Civilizations Forget Things They Never Stopped Repeating"
date: "2026-12-20"
thumbnail: "/blogs/assets/how-civilizations-forget-things-they-never-stopped-repeating.png"
category: ["Technical"]
slug: "how-civilizations-forget-things-they-never-stopped-repeating"
---

# How Civilizations Forget Things They Never Stopped Repeating

_I simulated worlds with an impending doom of a zombie apocalypse, broke it with skeptics, bad calendars, burnt libraries, and ran thousands of these simulations to see why civilizations forget._

---

In Year 1, a villager named **Olga** did something smart on her island.

Every person on the island was just warned about an apocalypse: that in exactly 100 years, **10,000 zombies** would walk out of the ocean. Olga knew that she would be long gone by then, so she turned that warning into a song. Music really does find its way, huh.

And this idea worked. For **forty years**, her village — **Forest** — kept their belief at **71/100** and maintained a wooden wall standing nearly 4 meters tall (**3.9 m** against the 4 m cap). They sang the song to their children and down the generations.

Then came **Year 42**.

Everyone was still singing the song; no one was mocking their elders. But because they were not maintaining a written calendar, their oral calendar had drifted, and they thought it was the **Year 103**.

Everyone gathered near the walls, looking over them at the ocean. Nothing — no zombie walked out of it. They thought the original warning was a false alarm. Their belief fell from **73.6 to just 14.6**. They stopped repairing their wall, and its length dropped over the years: **3.32 m** in Year 50, **1.46 m** in Year 80, and **0 m** in Year 100.

Then the actual calendar hit 100 years, actual zombies walked out of the ocean, and their village vanished in **17 days**.

<iframe src="/embeds/deep-time/charts.html?fig=clock" style="width:100%;height:595px;border:0;display:block;overflow:hidden;" loading="lazy" title="Clock-Error Tragedy"></iframe>

### Quite interesting, right? Now let me tell you _how did we get here_?

> Little Minecraft pun, eh?

All of this started with me watching a YouTube video from [ZerryDFilms](https://www.youtube.com/@ZerryFilms) titled _I Gave Humans 100 Years to Prepare for Zombies (Simulation)_. His simulation was simple: an island housing **4 villages** (Harbour, River, Hill, and Forest) with **100 people each** are given a warning at the beginning that exactly 100 years later, 10,000 zombies will walk out of the ocean, and were given time till then to prepare. Simulating hunter-gatherer life, they were given lifespans as (**62%** live to 8, **56%** to 16, **46%** to 30, **32%** to 50, and just **14%** reach 70).

All of the villages started with a belief of **75/100**, which declined at the rate of **1.3 points each year** if no other factors influenced it. Kids of the island were told about the warning when they turned 12. Every village had to farm in order to generate food; apart from that, they were instructed to build a wall (capped at 4 meters tall) to hold off the zombies. Villagers in their free time could build the walls — which degrade over time, btw (**10 cm** every year) — or they could spend their time doing something else. And an additional event: a song. A village can create and sing a song about the warning.

What happened was, over the years, as people who had originally heard the warning began to die, the newer generations' belief in the warning began to fade away — they simply did not take the warning seriously. Across 1,000 runs, **0 villages survived** if there were no songs being sung. And **100%** survived if three or more villages were singing the song.

So at first, I recreated this baseline with **1,000 runs** (**52.0%** overall survival; **50.4%** in my 500-run paired comparison batch).

Then I began questioning: _what else can we test here?_ How will the civilisations behave if we add real, messy, stubborn, bored human beings?

To test fairly, every twist I tested got **500 paired runs** using the exact same circumstances — like birth rate, droughts, zombie landing spots, etc.

Here are a few interesting runs that I found:

### Plot twist: Warning your neighbours can kill them!!!

We all believe in the power of communication, right? I thought that would apply here as well, but nope — I was wrong. After turning on village-to-village communication, the survival rate crashed from **50.4% to 31.4%** (**−19.0 percentage points**).

I was sure I had a bug, so I split sharing into pieces and ran the simulations again:

- **Copy neighbor's _belief_ only:** **27.6%** (**−22.8 pp**)
- **Copy _both_ song + belief:** **31.4%** (**−19.0 pp**)
- **Baseline (no sharing):** **50.4%**
- **Copy neighbor's _song_ only:** **59.4%** (**+9.0 pp**)
- **Song-only + allow stronger replacement:** **60.0%** (**+9.6 pp**)
- **Intermarriage (move actual young adults):** **70.0%** (**+19.6 pp**)

<iframe src="/embeds/deep-time/charts.html?fig=diffusion" style="width:100%;height:465px;border:0;display:block;overflow:hidden;" loading="lazy" title="Gossip vs. Intermarriage"></iframe>

It was not a bug, but a lesson about **gossip**.

When you allow villages to share belief, the skeptical, forgetful majority drags the belief of other villages down with it. The song sharing itself helped (**+9.6 pp**), though.

And **intermarriage** blew the results through the roof: young adults marrying outside their village and moving there with their beliefs and habits helped (**70.0%**, **+19.6 pp**).

Bottom line: _rumours travel across fences, and habits travel well with families._

### You can die even if you "remember"

Villages are wiped out even if populations remember the warning — with a caveat.

#### 1. The cargo cult

What if the literal belief fades, but a village turns it into a **sacred taboo** — _"Never let the wall drop or the sea wakes"_?

This works surprisingly well, boosting the survival from **50.4% to 71.0%** (**+20.6 pp**). People kept fixing the walls even though they thought that zombies were a myth.

Until I turned on the **cargo-cult drift** — basically, over time, people slowly forget _what_ makes a wall strong and turn the work into decorative ceremony. This crashed the survival rate to **38.2%** (**−12.2 pp** below baseline). **Compliance without function is worse than having no rule.**

In **seed 10**, Forest locked the taboo at Year 5; by Year 72, they had **100% compliance**. A villager named **Felix** had even written a song in Year 33. At Year 100, Forest looked undefeatable with a **3.9 m** tall wall, but **62%** of that work had been just ornamental, and Forest fell within **43 days**.

<iframe src="/embeds/deep-time/charts.html?fig=cargo" style="width:100%;height:760px;border:0;display:block;overflow:hidden;" loading="lazy" title="Cargo-Cult Trap"></iframe>

#### 2. Diss track wars

What if people made counter-songs for the actual warning songs and started mocking the wall builders? Across 500 runs, a diss track knocked the survival by **−13.2 pp** (to **37.2%**).

In **seed 218**, **Felix** wrote a warning song in River in Year 1, and in Year 5 **Elin** wrote a diss track; these two dueled for **96 years**. River held out remarkably well — its wall stayed at **3.9 m** till Year 100, even while Harbour and River raided each other at Year 75 and 89. In **Year 88**, the last original Day 1 witness died, and **Josef** (in Harbour) and **Boris** (in River) revived the diss track. And its belief fell down from **62 to 48**. Result: River held out for **44 days** and then fell.

<iframe src="/embeds/deep-time/charts.html?fig=civil" style="width:100%;height:515px;border:0;display:block;overflow:hidden;" loading="lazy" title="Civil War of Songs"></iframe>

#### 3. The burned library

I thought: if oral songs are forgotten, then why not create a central record collection system for the island — a **Library of Alexandria**?

With this, the survival rate jumped to **72.4%** (**+22.0 pp**). Pair it with an **Island Council**, and the rate goes to **94.2%** (**+43.8 pp**).

Add the risk of losing the library by fire or raids — that creates a central point of failure — and the rate dropped to **59.8%** (still better than baseline, as songs caught the fall). Look at **seed 262**: even though the library burned down in **Year 2** and the belief plunged down from **70.8 to 44.7**, songs from **Ingrid** (from River in Year 5) and **Willem** (from Forest in Year 11) saved them, and they had rebuilt the library too by Year 30 — which led to the survival of **680 people** at the end.

<iframe src="/embeds/deep-time/charts.html?fig=library" style="width:100%;height:495px;border:0;display:block;overflow:hidden;" loading="lazy" title="Burned Library"></iframe>

### Highlights from the simulations

<iframe src="/embeds/deep-time/charts.html?fig=highlights" style="width:100%;height:555px;border:0;display:block;overflow:hidden;" loading="lazy" title="67-World Highlights"></iframe>

- **No songs at all:** **0.0%** (0/500 — zero chance of survival).
- **Echo chambers** (only listen to people who already agree with you): **28.8%** (**−21.6 pp**) — stubborn skeptics slowly drag down the belief.
- **Forgetting _how_** (remembering zombies, forgetting engineering): **31.0%** (**−19.4 pp**).
- **Singer loss** (if too few elders know the song, it snaps forever): **34.6%** (**−15.8 pp**).
- **Telephone-game mutations** (songs accidentally change wall height — or mutate into _"run to the beach!"_): **35.0%** (**−15.4 pp**).
- **The Levee Effect** (tall walls make people relax): **43.0%** (**−7.4 pp**).
- **Stone walls:** **50.4%** (**0.0 pp**) — too expensive to even finish inside 100 years!
- **Evacuate everyone to one fortress:** **78.2%** (**+27.8 pp**).
- **Modern lifespans** (witnesses living to 80–90): **92.2%** (**+41.8 pp**) — when the people who heard the warning stay alive, you barely even need a song.

### The festival that refused to lose (1,000 years later)

After this, I took a different approach. I built a **24-village island**, capped the population to **3,000**, and ran the simulation for **1,000 years** with periodic recurring disasters striking roughly at **40, 100, or 250 years** (like floods, tsunamis, or plagues). Every village started with one of six habits: _none_, _oral song_, _sacred taboo_, _written archive_, _stone monument_, or an **annual ritual** (a yearly Remembrance Day bonfire or drill). Whenever a disaster hurt a village badly, it copied whatever habit worked best for its neighbors.

<iframe src="/embeds/deep-time/charts.html?fig=tournament" style="width:100%;height:530px;border:0;display:block;overflow:hidden;" loading="lazy" title="1,000-Year Tournament"></iframe>

Initially, annual rituals won every time. Then I added that starving villages skip the festival during droughts, and long stretches of peace slowly turn it into a stale holiday. Even then, rituals won **24/25 worlds** in a **5×5 strategy game** — the only exception being the calmest world imaginable.

<iframe src="/embeds/deep-time/charts.html?fig=grid" style="width:100%;height:660px;border:0;display:block;overflow:hidden;" loading="lazy" title="5x5 Strategy Map"></iframe>

### The secret to surviving

Put all of the simulations in one world and try to come up with a survival strategy:

Remember the warning in some way or other — either orally or via written records — and keep doing the boring work of repairing the walls over and over again, without losing track of what year it is.

Because knowing that a disaster is coming is not enough in the long term; actually remembering and taking it seriously is.

> Inspired by [Zerry's Original simulation](https://www.youtube.com/watch?v=ZtyO4GhHOa0&t=2s). All of the simulations, results, and figures are available on [GitHub](https://github.com/prasad-gade05/zombie_simulator).
