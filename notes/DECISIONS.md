# Decision log

Every design decision so far: what was chosen, what else was on the table, why, and whether it still stands. Decisions were made by Gary unless marked otherwise; "proposed" means Claude suggested it and Gary accepted it. The story of how they came about is in [HISTORY.md](HISTORY.md). Add new decisions at the bottom with the next number, and mark old ones **Replaced by D-xx** instead of deleting them.

## The decision tree

```mermaid
flowchart TD
  A["Premise: a trader of time sells fragments of history<br/>to recover their own past (D-01)"] --> B["Short deck-building day loop (D-02)"]
  A --> C["Chapters go backward in time (D-05)"]
  C --> C1["10 chapters, not 4 (D-06)"]
  C1 --> C2["Customers are time travelers (D-08)"]
  B --> E["Echo rule: a sale sells an echo (D-03)"]
  B --> F["Decks by theme, requests on any property (D-04)"]
  F --> F1["Street events + window display (D-14)"]
  B --> K["Perks from memories (D-10)"]
  K --> K2["Keepsake counter: 2 a day, then 3 (D-37)"]
  B --> S["Stall slots: +1 in some chapters (D-11)"]
  S --> S2["Cap at 8, market only (D-36)"]
  A --> R["Regulars = same archetypes in every era (D-07)"]
  R --> R1["Family lines with heirlooms (D-09)"]
  R1 --> R2["Merchant as an 8th regular (D-13)"]
  A --> T["Cozy and warm (D-12)"]
  T --> P["Platform: one web page (D-15)"]
  P --> P2["Web, split into files, animated puppets (D-29)"]
  P2 --> P3["Phone first (D-30)"]
  P3 --> SV["Save codes; home screen later (D-34)"]
  A --> N["Ending: the shop was the price + the friends were the history (D-23)"]
  N --> N1["Marlowe made the same bargain (D-24)"]
  N --> N2["Finale at Uruk, the first ledger (D-40)"]
```

## Log

| ID | Date | Decision | Alternatives considered | Why | Status |
|---|---|---|---|---|---|
| D-01 | Nov 29 | Premise: a trader of time sells fragments of history while trying to recover their own history. | | Gary's starting idea. | Active |
| D-02 | Nov 29 | A short, repeatable day loop in the style of a deck-builder: prepare wares (choose how many from each deck, draws hidden), open shop, close up, market. | | Gary's brief, given shape by Claude's first design pass. | Active |
| D-03 | Nov 29 | **The echo rule:** a sale sells an echo; the fragment returns to its deck. | A sold card is gone; cards bought back through packs | Keeps growth natural and selling guilt-free, and fits the story. Packs remain a way to grow decks. | Active |
| D-04 | Nov 29 | Decks are themes; requests can test any property (year, region, theme, tags). | Decks by era; decks by region | Properties line up with different axes, so one request can fit wares from several decks. | Active |
| D-05 | Nov 29 | Chapters go backward in time, starting with the 20th/21st century. | All eras open from the start | Familiar ground first; difficulty rises as the character finds their way back. | Active |
| D-06 | Nov 29 | **Ten chapters**, today back to the ancient world. | Four chapters | "That idea alone is worth expanding from 4 chapters to 10." | Active |
| D-07 | Nov 29 | Regulars are the same archetypes in every era: politician, soldier, inventor, athlete, artist, explorer, scholar. | One-off NPCs | Archetypes that exist in every age carry the story backward. | Active |
| D-08 | Nov 29 | Customers are time travelers. | Customers only from the current era | Explains why an older street can still buy echoes from later eras. | Active |
| D-09 | Nov 29 | Regulars are family lines met backward through time, with heirlooms handed down. | | Proposed: you meet descendants first, so ancestors carry brand-new versions of familiar heirlooms. | Active |
| D-10 | Nov 29 | Each chapter's memory gives a passive perk. | | Gives the "always on the character" key fragments a job. | Changed by D-37 |
| D-11 | Nov 29 | Extra stall slots in some chapters as padding (Chapters 3, 5, 7, 9). | | From Gary's "add stall spaces if necessary to pad". | Replaced by D-36 |
| D-12 | Nov 29 | Tone: cozy and warm. | Mysterious and melancholy | Gary's choice. | Active |
| D-13 | Nov 29 | Title **Moments & Co.**; currency **hours**; echoes **brighten** as they sell; **the Merchant** joins as an eighth regular. | Time Trader, The Echo Exchange, Secondhand Time; "moments" as currency | Gary's picks from the open questions. | Active |
| D-14 | Nov 29 | After playtest 1: 8 customers a day (one more per chapter); a day needn't sell out the stall; **street events** and the **window display** make the morning choice about reading the street. | | Playtest 1 found stall-setting only a little interesting and a day a couple of customers short. | Active |
| D-15 | Nov 29 | One self-contained web page published as a Claude artifact, with content kept as data. | A native app | Lightweight and shareable; can be wrapped as an app later. | Replaced by D-29 |
| D-16 | Nov 29 | Choosing an earlier sale over saving a ware for the owl is a fair trade-off, so her quest pays as it does. | Make the quest pay more | "It's equal trade and not the main quest, so it should be lower value." | Active |
| D-17 | Nov 29 | Replayability ideas for later: vary the key memories between runs; a "seed" that themes a run around one deck or character type. | | Recorded for the long term. | Later (see D-28) |
| D-18 | Nov 29 | Draft all remaining chapters' cards slowly overnight, respecting Wikipedia's rate limits. | Wait until the checker can run | Gary was heading to bed; one chapter per session. | Done |
| D-19 | Nov 30 | Fact-check every card through Claude's web-reading tool (each blurb checked against its article); cancel the hourly trickle. | Gary runs the checker at home; keep trickling | The workspace's address was effectively blocked by Wikipedia. Result: 743 confirmed, 129 corrected. | Done |
| D-20 | Nov 30 | Keep the owl's memory ideas for Chapters 4–10 as drafted. | | Gary approved the drafts. | Active (Chapter 10 refined by D-40) |
| D-21 | Nov 30 | The Ideas & Beliefs shelf opens in Chapter 5, with back-fill cards for the earlier eras. | Open it earlier | As drafted. | Active |
| D-22 | Nov 30 | Sport & Spectacle becomes **Sport & Pastimes**. | | Early eras hold quieter pastimes: tea, cards, board games. | Active |
| D-23 | Nov 30 | **Ending:** the shop was the price, and the friends were the history. At the end you can buy your history back (priced in hours) or keep the shop open; endless mode follows either way. | The shop was the price; the friends were the history; the Archivist is you | Combines the two warmest endings. | Active |
| D-24 | Nov 30 | Marlowe made the same bargain at the next stall at the first market. | | Explains why he's in every era and why his hints are half-guesses. | Active |
| D-25 | Nov 30 | The Moon landing stays the first memory; the child on your shoulders is young Priya Raman. | Another first memory | Ties the first memory to a regular family. | Active |
| D-26 | Nov 30 | Art direction: **illustrated cozy**. | Simple paper-and-ink | Chosen after seeing quick examples of both. | Active |
| D-27 | Nov 30 | **Phased memory reveal**, now: each echo reveals one line of the memory and one part of its picture. | Reveal the whole memory at once | Raised in the Chapter 2 feedback as a finishing touch. | Active |
| D-28 | Nov 30 | Themed replays: later, in a light form. A theme changes which echoes the owl asks for; the memory scenes stay the same. | Fully random memories | Keeps the story intact while adding replay value. | Later |
| D-29 | Nov 30 | Stay on the web, but as a game split into files, with characters drawn and animated in code. | A game engine; one page | The game is a personal gift where character personality (walk-ins, habits) matters; web is fine as long as it isn't an over-simplified corner. | Active |
| D-30 | Nov 30 | Phone first, sometimes a tablet. Reference games: Tiny Bookshop, Ori, Kirby. | | Where and how the game will be played. | Active |
| D-31 | Nov 30 | A quiet calendar Easter egg: the shop's calendar always reads JUNE 12. | A central theme | "An Easter egg, not some central theme." | Active |
| D-32 | Nov 30 | On small screens the view follows the story: walk-in, then request and wares, then the reaction. The player's own scrolling always wins. | Leave scrolling to the player | From phone testing on a small phone. | Active |
| D-33 | Nov 30 | A shopper's personal detail is a bonus wish after the request, about family or hobbies, true to their era; greetings follow the time of day; job titles are gender-neutral. | | A shopper's line didn't connect to the request in testing. | Active |
| D-34 | Nov 30 | Saves: **paste-in save codes** now; a home-screen install later. | Browser storage only; cloud saves through a Claude account | Gary wanted something that relies on neither browser storage nor an AI subscription, and suggested old-school passcodes. | Active |
| D-35 | Nov 30 | The owl asks for **3 echoes in every chapter**. | 5–6 with compound conditions in later chapters | Keeps later chapters from dragging; the right card is already harder to have on hand. | Active |
| D-36 | Nov 30 | The stall **tops out at 8**, grown only through the market (30/60/100 hours). Wares show their **tags** again. | One extra slot in Chapters 3, 5, 7, 9 | Four rows of wares won't fit on a phone; some scrolling while choosing is fine. Cheaper slots keep the pace. | Active |
| D-37 | Nov 30 | Powers become **keepsakes on a counter**: a new one each chapter, but the counter holds 2 a day through Chapter 5 and 3 from Chapter 6. | All powers always on | Nine always-on powers would clutter the screen and make requests automatic; a daily choice keeps them meaningful. | Active |
| D-38 | Nov 30 | **Sound** after the chapters, as its own pass; named sound cues and era moods are in place now. | Before the chapters | Sound sits on top of existing moments and needs listening on a real phone. | Active |
| D-39 | Nov 30 | Hard history is told honestly; the regulars' stories stay personal and hopeful without pretending it away. Religions are described factually and respectfully. | | Older eras pass through slavery, conquest and colonization. | Active |
| D-40 | Nov 30 | **Finale at Uruk, around 3200 BCE**: the first market, where writing began as ledgers (the Clay Tablet is your first ledger). Babylon stays as Chapter 10's memory. Your first customer there is the oldest Raman: a traveler from the east carrying lapis lazuli. | Finale at Babylon | Babylon (570s BCE) isn't "the first market". Indus trade with Mesopotamia came later (about 2600–1900 BCE), so the Indus trader belongs to Chapter 10 instead. | Active |
| D-41 | Nov 30 | The code lives in this GitHub repo; Chapters 5–10 are built overnight in four milestones from a written brief, publishing after each. | Build in the chat | A fresh session can pick up from the repo and the brief. | Active |
| D-42 | Dec 1 (overnight, Claude) | The Scholar family are the **Reeds** (reed pens, and the reed stylus of the oldest scribes). Habit: opening a little book and turning a page. Their unanswered question, asked in every generation's own words: **"Where does a moment go when it's over?"** The finale answers it only by implication: into the shop, and into the people who carry it. | "What do we keep when we can't keep everything?"; "Who remembers the people who remember?" | Gentle, fits a shop that sells moments, and the ending already holds the answer. | Active |
| D-43 | Dec 1 (overnight, Claude) | **The Spyglass** shows the first two *shoppers'* requests (travelers and neighbors), not the regulars' or the owl's, which the morning already lists. The day's line of customers is set when the morning starts, and the regulars' turn moves on only when the shop opens, so nothing is skipped. Requests written in advance lean on the whole collection, since the stall isn't drawn yet. | Reveal the first two customers of any kind | Regulars and the owl are already shown under "Expected today"; shoppers are the useful unknown. | Active |
| D-44 | Dec 1 (overnight, Claude) | From Chapter 5, the welcome crate holds at most 2 echoes from the owl's decade (`crateGoal`). | Leave the crate as in Chapters 2–4 | With the Quill on the counter the sim finished Chapter 5 in 4.7 days; with the cap it takes 5.8. | Active |
| D-45 | Dec 1 (overnight, Claude) | Neighbors (locals) only name years and themes from their own past; travelers may still ask across time. | Leave as is | A 1686 herring seller asking for "something from the 1850s" didn't connect. Applies to every chapter. | Active |
| D-46 | Dec 1 (overnight, Claude) | Chapter art lives in `js/artN.js`, registered on `MC.Art` (`scenes`, `vehicles`, `hats`, `memories`); a scene can add water ripples (`roadDeco`), a foreground (`front`), its own dusk colors (`tint`) and something in the sky (`flyer`). Family props used across chapters (the Reeds' book, a Raman's hand lens) stay in `scene.js`. Saves move to v4 (the new shelf); older saves and codes still load. | One growing scene.js | Keeps scene.js manageable, as the brief asked. | Active |
| D-47 | Dec 1 (overnight, Claude) | A **landmark** is a fragment worth 8 hours, the most famous kind. From Chapter 6, every *sealed* (shelf) pack holds one while any are left; era packs stay fully random. | Landmarks hand-picked per era | Uses the value already set on every card; no new data. | Active |
| D-48 | Dec 1 (overnight, Claude) | **The Compass** makes Marlowe bring two fragments you don't own; tap the one you want, then a ware to give. **The Wax Seal** covers one ware at a time (tap a ware, press the seal; tap again to break it, or move it): browsers leave it alone, and a browser who finds only the sealed ware leaves without buying. Shoppers, regulars and the owl can still be offered it. | A seal set in the morning; several seals | Simple, and it does exactly what the design doc says: keep the owl's echo safe. | Active |
| D-49 | Dec 1 (overnight, Claude) | **Three-property requests** (Chapter 7 on) are a theme, a place and a time: "a great voyage from Asia, from the 1270s". About 45% of combined requests from Chapter 7. The welcome crate's cap on the owl's echoes is 1 in Chapters 6 and 7. | Two qualifiers of any kind | Reads naturally; the sim keeps Chapters 6 and 7 at 5.6 days. | Active |
| D-50 | Dec 1 (overnight, Claude) | **Periods:** requests and the owl use decades through Chapter 7, centuries in Chapters 8–9, and centuries or (a quarter of the time) millennia in Chapter 10. A period is named by its first year and BCE years are negative: "the 200s BCE" is 299–200 BCE (stored as -200), "the first century BCE" is 99–1 BCE. Owl goals are written `goal:{unit:'century', v:-200}` (old `goal:{decade:…}` still works). "Before" and "after" requests in old eras use round hundreds and never year 0. Every year on screen reads "270 BCE". | Keep decades everywhere | Ancient cards often say "around", and a decade means little 2,000 years back. | Active |
| D-51 | Dec 1 (overnight, Claude) | **The Astrolabe:** five singles at the market instead of four, and one free refresh a day. **The Bronze Coin:** flip it before a sale (any customer but Marlowe); that customer pays double, street bonus included. **Bright echoes** can reach +4 from Chapter 8. | Doubling only shoppers | Simple to understand: one coin, one sale. | Active |
| D-52 | Dec 1 (overnight, Claude) | No owl's echoes in the welcome crate in Chapters 8–9 (`crateGoal:0`): a whole century matches many fragments. The sim's player now keeps the Quill and the Wax Seal on the counter. Without the Quill, the simple sim takes 15–20 days in Chapters 8–9, so the morning shows a gentle tip when the Quill is in the drawer. | Easier owl goals | Keeps 5–8 days for a player who uses the Quill, and points players to it. | Active (watch in playtest, issue #6) |
| D-53 | Dec 1 (overnight, Claude) | Chapter 9's street traffic is chariots and ox carts, not litters. | Litters, as the brief suggested | Litters were carried by enslaved bearers; a casual detail passing the window shouldn't show that without the care the regulars' stories get. | Active |
| D-54 | Dec 1 (overnight, Claude) | **The finale:** after Chapter 10's memory the owl asks for no echo, only "close your eyes". The first market at Uruk plays in four lines (the market; the oldest Raman with lapis; the bargain, with Marlowe "trying out the name"; the scribe's tablet, your first ledger). Who you made the bargain with is left unsaid. **The choice:** your history costs the hours you hold at the finale plus 150, rounded up to tens (a few days' trading), set once. Buy it back and Marlowe gets his too; keep the shop open and he stays your rival. "Decide later" leaves the ledger on the morning screen. Either way: the counter with the families' heirlooms, then the credits. | The owl asks for your oldest echo; a fixed price | Keeps the ending simple and the choice real. | Active (review: issue #4) |
| D-55 | Dec 1 (overnight, Claude) | **Endless mode** starts the morning after the finale: the window shows one era a day, from Chapter 1's main street to the Euphrates and round again; the owl dozes; that era's regulars drop by with short asks that can repeat (no gifts); Marlowe has new lines for each ending; the market sells every era. The memory frame keeps the first market. Saves move to v5. | A free choice of era each morning | "Keep it light", as the brief said; a cycling window shows off all ten streets. | Active |
| D-56 | Dec 1 (overnight, Claude) | **End credits:** "Moments & Co.", "For Kirsten.", "Made with Claude.", "Every fragment was checked against Wikipedia.", and one closing line: "The shop stays open in every era. Thank you for keeping it." The menu can replay the first market and the credits. | | As the brief asked; the closing line is Claude's. | Active |
| D-57 | Dec 1 | **Test tools hidden from players.** The chapter-jump shortcuts live in a "Test tools" section of the menu that is hidden by default; tapping the menu's title five times shows or hides it on that device (remembered there), and opening the game with `?test` in its address turns it on. The menu's "test of the animated game" line became a short welcome. | Delete the shortcuts; leave them visible | Two stray taps could replace a whole shop, and the later chapters should stay a surprise; testers still need the jumps. Suggestion box idea 5 (part). | Active |
