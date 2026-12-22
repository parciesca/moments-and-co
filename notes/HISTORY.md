# How Moments & Co. was built

A record of how the game went from "I want to describe elements of a game for you to design" to a ten-chapter build plan. It covers the first two days of work between Gary and Claude (Nov 29–30, 2026, US Central time). The reasoning behind each choice is in [DECISIONS.md](DECISIONS.md); the minute-by-minute working log from the overnight sessions onward is in [progress-log.md](progress-log.md).

Where things live:
- **This repo:** the game, the card data for all ten chapters, tests, and these notes (from Nov 30 evening).
- **Design doc** (Claude Doc): the full design, updated as decisions were made. Link in [CLAUDE.md](../CLAUDE.md).
- **Playable test build** (Claude artifact `b8960fe1-…`): the animated game, republished after each round.
- **Card catalog** (Claude Sheet): all 872 cards with their fact-check status.
- **First prototype** (Claude artifact `fd9ecfd9-…`): the original single-page, three-chapter version, kept for reference.

---

## Nov 29: from an idea to a design

**The starting brief.** Gary described the game he wanted to design together, in eight points:
1. The main character is a trader of time who trades fragments of history while trying to recover their own history.
2. A short, repeatable loop in the style of a card or deck-building game. Each fragment has a category (example: European history 1700–present, sports history 1850–present) and an event, plus a key category for the character's own quest.
3. About four chapters of story, each gated by a key fragment.
4. Between rounds you "prepare your wares": you choose how many fragments to draw from each category deck, but you can't see which ones you drew until the round starts.
5. Customers either buy at random or ask for something "of interest" (for example, "a presidential moment in America" fits the Gettysburg Address or Nixon resigning).
6. Decks grow between rounds through trading, rewards or purchases.
7. Knowing history should help a little, but not knowing it should never be punished.
8. NPCs with small quests of their own, who can become friends, adding story without unnecessary depth.

He wanted it lightweight and shareable, possibly an app someday, and to keep shaping the design before building.

**First design pass (Claude).** Fragments became records with several properties (event, year, region, theme, tags, blurb, value). Decks sit on one axis (theme), while requests can test any property, so "something from the 1400s" accepts cards from several decks. The proposal also covered:
- a four-step day loop: prepare wares, open shop, close up, market
- browsers, seekers, traders and regulars as customer types
- hints that reward knowing history with tips, and a second try after a "not quite"
- chapters going backward in time, each key fragment giving a passive perk
- a story in which you traded your own history away
- delivery as a single web page

It ended with four questions.

**Gary's answers** set the shape of the game:
- **Ten chapters** instead of four, going backward in time from the 20th/21st century, with difficulty rising as the character finds their way back. Passive perks are expanded and extra stall slots used as padding.
- **Regulars are the same archetypes in every era:** a politician, a soldier, an explorer, an inventor, an artist, and anything else that exists in every age.
- **The echo rule:** a sale sells only an echo, and the fragment comes back.
- **Decks by theme:** cards carry properties, and properties line up with different axes.
- **Customers are time travelers,** which explains why Chapter 3's street can buy an echo of WWII.
- **The tone is cozy and warm.**

**Design doc and first prototype.** Claude wrote the design doc, which included the day-loop diagram, the ten-chapter table, the regulars' family lines and a choice of three endings. It then built a playable Chapter 1 prototype as one web page, with about 85 fragments from 1945 to today, and checked its balance in a simulation.

**Naming and economy.** Gary chose the title **Moments & Co.**, the currency **hours**, made echoes **brighten** as they sell, and added an eighth regular, **the Merchant** (Marlowe, a friendly rival trader).

**Playtest 1.**
- **What Gary found:** requests felt solvable without knowing the history, and the money gave real choices without letting you buy everything. Setting the stall was only a little interesting, and a day felt a couple of customers short.
- **Changes:** 8 customers a day, with one more per chapter, and a day doesn't need to sell out the stall. Then, with Gary's yes, **street events** and the **window display** were added, so the morning choice became about reading what the street wants.

**A replayability note** (for later): it might matter that the key memories aren't always the same event, or even the same decade or property.

**Playtest 2** found this version an improvement. With Gary's yes, Claude built **Chapter 2 (1900–1945)**, which added:
- the Arts & Culture deck and the Artist, Jo Bell, a jazz pianist
- locals from 1927 whose requests are relative to their own year ("something from my future")
- the regulars' ancestors, each carrying a brand-new version of the family heirloom
- the Pocket Watch perk
- the memory of Le Bourget in 1927: you are a child on a stranger's shoulders as Lindbergh lands

**Chapter 2 feedback.**
- **What worked:** the mechanics held up, meeting the ancestors worked, and the era felt a little harder but not unfamiliar.
- **The owl's trade-off:** it can pay to make an earlier sale instead of saving a ware for the Archivist. Gary decided that's fine: it is an equal trade, not the main quest, so it should pay less, and choosing the moment over the quest is good engagement.
- **Next:** memory reveal "phases" noted as a finishing touch, and on to Chapter 3.

**Chapter 3 (1815–1900)** was built with:
- the Exploration & Trade deck and the Explorer, Isadora Finch
- the Gas Lamp perk
- the memory of the Great Exhibition, 1851: you are grown, behind a counter under a Moments & Co. sign, 76 years before Le Bourget, so the memories no longer fit one lifetime

**A second replayability idea** (for the long term): a new game's "seed" picks a deck or character type, and the Archivist's memories are drawn from that theme for the whole run (a sports-themed run, for example), so players can find favorite starts.

## Night of Nov 29–30: cards for every chapter, and the fact-check wall

**The fact-check stalls.** The fact-check against Wikipedia ran into rate limits. Before heading to bed, Gary asked Claude to work through the remaining chapters' cards slowly, one chapter at a time, mapping backward. He later extended the effort through Monday.

**Ten hourly sessions** drafted the cards:
- Chapter 4 (1750–1815): 70 cards
- Chapter 5 (1600–1750): 85 cards, plus 40 Ideas & Beliefs back-fill cards for Chapters 1–4
- Chapter 6 (1450–1600): 76 cards
- Chapter 7 (1000–1450): 75 cards
- Chapter 8 (500–1000): 84 cards
- Chapter 9 (500 BCE–500 CE): 87 cards
- Chapter 10 (3000–500 BCE): 77 cards

That made **872 cards in all**, each with a Wikipedia source title. Each chapter also got a memory idea for the owl.

**The fact-checker.** Wikipedia limits the shared address the workspace uses, and only about 34 lookups got through overnight. So the checker was changed to make one gentle attempt per session, work in chapter order, and understand BCE date ranges. Claude published source links for the cards it could confirm and built the card catalog Sheet.

## Nov 30 morning: getting past the wall

**The options.** Claude laid out three:
1. Gary runs the checker on his own computer.
2. Claude checks each card through its own web-reading tool.
3. Keep trickling.

**Gary chose option 2** and cancelled the remaining hourly sessions. Each card's whole blurb was checked against its article. Results:
- the 278 in-game cards first: 250 confirmed, 28 corrected
- then all 872 by mid-morning: **743 confirmed, 129 corrected**

Every in-game card got a "Read more" link.

**Other decisions that morning:**
- The owl's memory ideas for Chapters 4–10 were kept.
- **Ideas & Beliefs opens in Chapter 5** with back-fill for the earlier eras.
- The Sport & Spectacle shelf became **Sport & Pastimes**, because early eras hold quieter pastimes such as tea, cards and board games.
- Gary approved the Archivist memory drafts. He accepted that the older eras would feel different ("civilization was different back then").

## Nov 30 evening: the big decisions, and a new kind of build

**Reviewing the overall design**, Gary asked to work through the open decisions in order of priority:
- **Ending:** *the shop was the price, and the friends were the history.* You traded your own history for a shop at the first market. At the end you can buy it back, priced in hours, or keep the shop open; endless mode follows either way. The regulars' families are the history you got instead.
- **Marlowe made the same bargain** at the next stall.
- **The Moon landing stays the first memory,** and the child on your shoulders is young Priya Raman, the inventor you meet in 1984.
- **Art direction: illustrated cozy.** Claude showed quick visual examples of both options before Gary chose.
- **Phased memory reveal, now:** each echo given to the owl reveals one line of the memory and one part of its picture.
- **Themed replays: later,** in a light form.

**The art question widened.** Gary worried that a simple artifact page might box the game in, because he imagined animation. Then he explained the intent: the game is a **personal gift** for someone close to him, with an end-credits dedication, not something to sell. What matters is capturing a gameplay style she'd enjoy, and the personality of the characters walking in, with habits of their own, is part of that. Web is fine as long as it isn't an over-simplified corner.

That led to:
- **Phone first, sometimes a tablet.**
- **Reference games:** Tiny Bookshop, Ori, Kirby.
- **A quiet calendar Easter egg** (the shop calendar always reads JUNE 12), not a central theme.
- **The platform:** stay on the web, split into files, with characters drawn and animated in code.

**The animated build.**
- **Chapter 1 first:** a new phone-first game with animated puppet customers (walk-ins, idle moves, reactions, a habit for each family), the owl hopping between her shelf and the counter, life passing the window, glowing echoes, a calendar that tears a page each morning, and the memory picture lighting up in three parts. Gary: "looks good for a start."
- **Then Chapters 2 and 3,** brought over from the prototype, and **Chapter 4 (1750–1815)**, new. Chapter 4 added:
  - a printers'-row street with a balloon overhead
  - six regulars who drop hints about the bargain
  - the memory of the 1783 balloon over Paris, with Marlowe at the next stall
  - the Quill keepsake and era packs at the market
  - "move on when you're ready" banners
  - test shortcuts to jump to any chapter

**Phone polish** after Gary tested on a small phone:
- **Scrolling that follows the story:** a steady glide from the walk-in to the request and wares, then back up for the reaction.
- **Wares that don't jump** when tapped.
- **A tighter layout** on short screens.

He also caught a shopper whose personal line didn't connect to their request. That led to a full audit of shopper lines:
- the detail is now a bonus wish that comes after the request
- the details are about family and hobbies rather than clashing jobs
- each detail fits the shopper's own era
- greetings follow the time of day
- era job titles are gender-neutral

**Before Chapters 5–10,** Claude raised six things worth settling first, and Gary decided:
1. **Saves:** something that relies on neither the browser nor an AI subscription. A paste-in **save code**, his idea, recalling old-school passcodes, with a home-screen install as the long-term option.
2. **The owl asks for 3 echoes in every chapter.**
3. **The stall tops out at 8** and grows only through the market, so there's no slot per chapter. Wares show their tags again.
4. **Powers become keepsakes on a counter:** a new one every chapter, but the counter holds 2 a day through Chapter 5 and 3 after, so each day is a choice.
5. **Hard history** is told honestly and hopefully.
6. **The finale moves to Uruk around 3200 BCE**, where writing began as ledgers. Babylon stays as Chapter 10's memory.

**Sound** comes after the chapters, as its own pass, with Gary listening on a phone.

**This repo.** Gary created this repo, and the game, card data, tests and notes moved here. That evening Claude also added:
- save codes, with a nudge at the evening market after each memory
- the keepsake counter
- tags on cards
- the 8-slot stall, with cheaper slots (30/60/100 hours) to keep the pace
- named sound cues, silent for now
- a brief for building Chapters 5–10 overnight: [BRIEF-chapters-5-10.md](BRIEF-chapters-5-10.md)

Gary scheduled the overnight build for midnight, with follow-up runs at 2, 4 and 6 a.m., and asked for this history so the repo keeps the paper trail. The decisions are numbered in [DECISIONS.md](DECISIONS.md), and open work became GitHub issues #1–#6: the sound pass, hosting with a home-screen install, themed replays, reviewing the overnight writing, a real-phone playtest, and the owl's pacing.

## Night of Nov 30 – Dec 1: Chapters 5 to 10 and the ending

The first scheduled run (from midnight Central) built all four milestones of the brief, one after another, publishing after each:

- **Chapter 5** (1600–1750), an Amsterdam canal market in 1686: the Ideas & Beliefs shelf, a new family of regulars (the Reeds, scholars who carry a little book with a question in it: where does a moment go when it's over?), the Spyglass, and the Frost Fair on the frozen Thames. The art moved into one file per chapter (`js/artN.js`).
- **Chapters 6 and 7**: a workshop street in Florence (the Compass, landmark packs) and a caravanserai on the Silk Road (the Wax Seal, requests with three properties).
- **Chapters 8 and 9**: the booksellers' market of Baghdad (the Astrolabe, echoes up to +4) and a Roman forum (the Bronze Coin). The owl now asks by the century, and years before the common era read "270 BCE".
- **Chapter 10 and the ending**: a riverside bazaar on the Euphrates, the blue gate of Babylon, then the first market at Uruk, the choice (buy your history back or keep the shop open), the families' heirlooms on the counter, the credits ("For Kirsten."), and an endless mode where the window shows a different era each day.

Every family appears in every chapter, Marlowe's hints grow more certain, and each chapter takes about 5 to 7 simulated days. The morning report is [overnight-report.md](overnight-report.md); the decisions made along the way are D-42 to D-56.

The 6am run found the build done and opened a **suggestion box** instead, as Gary had asked: research into what players love in cozy shop and story games, written up as 14 ideas in [SUGGESTIONS.md](SUGGESTIONS.md), with a checklist to review in issue #7.

## Night of Nov 30 – Dec 1: Chapters 5–10 overnight

The midnight run built all four milestones by 1:19 a.m.: Chapters 5 to 10, each with its street, traffic, hats, memory picture and keepsake; the finale at Uruk, the choice, the families' heirlooms, the credits and endless mode. The 6 a.m. run wrote the suggestion box (notes/SUGGESTIONS.md, issue #7). Details in notes/overnight-report.md and D-42 to D-56.

## Dec 1–2: getting it ready to hand over

- **Test tools hidden** from players (D-57): five taps on the menu title, or `?test`.
- **Sound, round 1** (D-58): every moment has a sound made in code, a Sound setting (Off / Soft / Normal) and a sampler in the test tools. Gary's notes: the sounds are good; one bug, the game is silent on opening until the setting is touched (issue #1).
- **The roadmap** (D-59, notes/ROADMAP.md) from the suggestion box: first impressions before handover, late-game extras only once she's playing and enjoying it.
- **Before-handover items 1–4** (D-60): the rough edges, easier reading with a Larger text setting, stories in the collection, and the owl's welcome-back note.
- **Handed over** (D-62): Gary shared the Claude link, and she played Chapter 1.
- **The memory album** (D-61): re-read every memory found so far, from the menu or by tapping the framed memory on the shop wall.
- **Sound bug fixed** (D-63): the game no longer opens silent on an iPhone; the first tap wakes the sound, and later taps wake it after the phone locks.

---

## Published versions so far

| When (CT) | What | Where |
|---|---|---|
| Nov 29 | Chapter 1 prototype; then street events; Chapter 2; Chapter 3 | first prototype artifact |
| Nov 30 06:45–08:10 | Source links, fact-check corrections, Sport & Pastimes | first prototype artifact (versions 1796041853, 1796047222, 1796047298, 1796047471) |
| Nov 30 19:00 | Animated Chapter 1 test day | animated artifact, version 1796086773 |
| Nov 30 19:45 | Animated Chapters 1–4 | version 1796089186 |
| Nov 30 20:05 | Scrolling that follows the story, shopper lines rewritten | version 1796090708 |
| Nov 30 20:47 | Save codes, keepsake counter, tags, 8-slot stall, sound cues | version 1796093229 |
| Dec 1 00:25 | Chapter 5: Amsterdam, the Scholar, the Spyglass | version 1796106312 |
| Dec 1 00:41 | Chapters 6 and 7: Florence, the Silk Road | version 1796107270 |
| Dec 1 00:58 | Chapters 8 and 9: Baghdad, Rome; centuries and BCE years | version 1796108271 |
| Dec 1 01:19 | Chapter 10, the finale, the credits and endless mode | version 1796109578 |
| Dec 1 07:19 | Test tools hidden | version 1796131146 |
| Dec 1 07:28 | Sound, round 1 | version 1796131707 |
| Dec 2 05:08 | Readable text, collection stories, welcome back, shelf jars, top bar | version 1796209678 |
| Dec 2 07:24 | The memory album | version 1796217858 |
| Dec 2 09:26 | Sound wakes on the first tap on iPhones | version 1796225161 |
| Dec 2 16:08 | The family album; Chapter 6+ veils no longer cover faces | version 1796227695 |
| Dec 2 16:30 | Shoppers who come back | version 1796229057 |
| Dec 2 17:05 | Souvenirs on the shelves | version 1796231141 |
| Dec 2 18:42 | A few quiet extras (small secrets) | version 1796236945 |
| Dec 22 | Polish pass: pictures, streets, clothes, light, memories, era music | private preview, not yet on the shared link |
