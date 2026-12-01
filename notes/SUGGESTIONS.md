# Suggestion box: what could come next

Written Dec 1, 2026 (the 6am run) for Gary to review. The question was: "now that we're this far, what could be next to work on, and what would make this game even more enriched?" These are ideas only, and none of them is built. Tick the ones you want in the GitHub issue "Suggestion box: what could come next".

Each idea gives:
- what it is
- why it would enrich the game
- a rough effort: **small** (an evening), **medium** (a session or two) or **large** (a project of its own)
- the decision (D-xx in [DECISIONS.md](DECISIONS.md)) or open issue it touches

Three things are already planned, so they aren't repeated here: the sound pass (#1), hosting with a home-screen install (#2) and themed replays (#3). Research that bears on them is near the end.

## Quick wins

### 1. Stories in the collection
**What:** tap a fragment in Menu → Collection to read its story and its "Read more" link. Today that only works for a ware on the stall.

**Why:** after a day's trading, the collection is where curiosity strikes, but right now it lists names only. Finding things out for yourself is what makes discovery feel good: A Short Hike's creator says a secret you stumble on yourself "feels special". A review of the Timeline card game says you learn something new just by handling the cards.

**Effort:** small. **Touches:** no decision.

### 2. A memory album
**What:** a "Memories" page in the menu where you can re-read each chapter's memory, with its picture fully lit and the keepsake it gave. Today only the first market can be replayed, and only after the finale.

**Why:** the ten memories are the backbone of the story, and once the pieces start to fit, players want to look back at them. Spiritfarer gives each farewell a place "of respite and grandeur". The text and art already exist.

**Effort:** small. **Touches:** D-27 (the album shows each memory whole, after its phased reveal) and D-56 (the menu's replay of the first market).

### 3. Easier reading
**What:**
- Raise the smallest text from 11–11.5px (tags and card details) to 12–13px.
- When shelf colors are used for text, use darker versions. The headings in the Collection and Quill lists don't have enough contrast: Sport & Pastimes is 2.6:1 against its background, and Science and Exploration about 3.5:1, where text needs 4.5:1.
- Add a "Larger text" switch to the menu.

The game already turns down motion when the phone's reduced-motion setting is on. A "Calmer motion" switch in the menu would cover players who never set it.

**Why:** the accessibility guidelines start with a few basics: a readable default text size that players can make bigger, high contrast, and nothing that relies on color alone. The wares already pass the color test, because each one names its shelf in words.

**Effort:** small, though the switches need a layout check at 375x560. **Touches:** D-30 (phone first) and D-26 (the palette stays; only the text versions get darker). The switches need a save field with a default.

### 4. A welcome-back note
**What:** when the game is opened after a few days away, the owl greets you in two lines: where you are, what she's waiting for, and which keepsakes are on the counter.

**Why:** a cozy game should be easy to come back to after a break, with no penalty for being away. One mobile designer calls player burnout "essentially design failure". Cozy Grove's daily rhythm gives players "something to look forward to tomorrow", but its hard daily limit divides them. This idea takes only the gentle half: no streaks and no daily cut-offs.

**Effort:** small. **Touches:** D-34. It needs one new field (last played) with a default, so old save codes still load.

### 5. A gift-ready menu
**What:** before the game is handed over:
- hide the test shortcuts, for example behind a `?test` web address or a long press
- replace "A test of the animated game" with a short welcome

As it stands, two stray taps ("Chapter 3", then "Yes, start") replace a whole shop.

**Why:** it protects the player's progress and keeps the later chapters a surprise.

**Effort:** small. **Touches:** the brief's "leave the test shortcuts alone", which was meant for the overnight build (so this is your call), and issue #5 (the real-phone playtest).

### 6. Small secrets
**What:** two or three things a player can stumble on, such as a rare traveler, a fragment that only turns up in endless mode, or a line Marlowe says only once. A personal touch would fit here, in the spirit of the JUNE 12 calendar, written so that it reads as ordinary fiction in the public repo.

**Why:** A Short Hike's creator says "it's OK to have content in the game that people will never see". A secret you find for yourself feels as if it was left there for you.

**Effort:** small. **Touches:** D-31 (quiet, never central) and the rule in CLAUDE.md about keeping personal details out of the repo.

## Bigger features

### 7. The family album
**What:** a page for each family that fills in as you play. It shows every ancestor you've met (their name, place and year), how they looked, their version of the heirloom, and their thank-you line. The Reeds' page collects their one question in ten generations' words.

**Why:** the ending says "You have been keeping theirs". The album lets the player watch that history being kept, chapter by chapter, before the finale puts it into words. Spiritfarer's characters stay with players because each one has an arc of their own. Unpacking tells a whole life through objects in order, which its makers call "empathy through detective work". Everything the album needs is already in the chapter files.

**Effort:** medium. **Touches:** D-09, D-23 and D-42.

### 8. Threads through time
**What:** the collection also groups fragments by tags that run through all of history. A thread lights one bead for each era you've collected, and a full thread earns a kind word from the owl rather than a new power. The data is already there: book, voyage, discovery, building, peace, invention, trade, women and medicine all appear in fragments from all ten eras ("book" alone tags 98 fragments).

**Why:** connections across the centuries make history a story rather than a list, and they reward curiosity without testing anyone. Kitfox's essay on coziness warns that extrinsic rewards (prizes for doing something, rather than the pleasure of doing it) undermine coziness, which is why the prize is only a kind word.

**Effort:** medium. **Touches:** D-04 (requests can test any property), D-37 (no new keepsake) and issue #3 (a thread is a ready-made theme for themed replays).

### 9. A timeline of your shop
**What:** the collection shown as one long timeline from Uruk to today, with your fragments as beads and the ten memories as lanterns along it.

**Why:** the game walks backward through 5,000 years, and a timeline shows the whole walk at a glance. Placing events relative to each other is the fun of the Timeline card game.

**Effort:** medium, because a long scroll on a phone needs care. **Touches:** D-05.

### 10. Customers who come back
**What:** now and then, a shopper you served comes back a day or two later, in a short bonus visit, to say what the echo meant to them ("My grandson asked about it all evening"). The shop keeps a small ledger of who bought what, and the finale's clay tablet could open it.

**Why:** in Tiny Bookshop, the moment players love most is when a recommendation lands; PC Gamer calls it "the triple-shot serotonin" of the job. Hearing back makes a sale matter for more than its hours. Moonlighter keeps a log of what each customer's reaction taught you.

**Effort:** medium: the game has to remember past sales, and the lines must fit each era. **Touches:** D-33 (shopper lines), D-14 (it's a bonus visit, not one of the day's customers) and issue #6 (pacing mustn't change).

### 11. Souvenirs on the shelves
**What:** each chapter's memory also leaves a small object in the shop, such as a Frost Fair ticket, a Florentine tile, a caravan bell, a lamp from Baghdad or a clay token from Uruk. By the end, the shop's shelves tell the journey without a word. This would also be the time to fix the shelf jars, which still show only the first four shelves.

**Why:** Unpacking tells a whole life through objects alone, and Tiny Bookshop's decorations make the shop feel like yours. The souvenirs are only for looks, so the counter stays the one place where keepsakes have powers.

**Effort:** medium (ten objects drawn in code). **Touches:** D-26 and D-37.

### 12. The owl's exhibitions
**What:** in endless mode, the owl wakes now and then to put together a small exhibition, such as "three echoes about the sea, from three different eras". Finished exhibitions hang in a little gallery.

**Why:** endless mode is light on purpose, but after a few weeks it has no goals at all. A gentle, optional goal keeps it worth opening without adding pressure.

**Effort:** medium. **Touches:** it would change D-55 a little (there the owl dozes for good; this wakes her now and then), D-35 (three echoes) and issue #3 (it shares the code for themes).

## Long term

### 13. Pastimes to play
**What:** an optional pastime to play at the counter in the evening. It would start with the Royal Game of Ur, which is already a card in Chapter 10: a two-player race game with four-sided dice, whose rules Irving Finkel worked out from a clay tablet written around 177 BCE. Others could follow from the Sport & Pastimes shelf, such as chaturanga, the ancestor of chess (a Chapter 8 card).

**Why:** cozy games give your hands something simple to do between story beats, as Spiritfarer and Cozy Grove do with their side activities. A game against Marlowe would be pure charm. It should stay a side activity, with no rewards that matter to the main game.

**Effort:** large. **Touches:** D-02 (the day loop stays as it is) and D-22.

### 14. A map of your echoes
**What:** a softly drawn world map that gathers your fragments by region and marks where each of the ten windows stands.

**Why:** a timeline shows when things happened, and a map shows where; the game's travelers come from everywhere. The cards only have broad regions (Asia, Europe, Africa and so on), so it would be a map of regions, not pins.

**Effort:** large, because it's art drawn in code that has to read at 375px. **Touches:** D-04 and D-26.

## Noticed in the repo

- The menu still says "A test of the animated game" and shows the test shortcuts (see idea 5).
- Two things from the morning report are still open: the title wraps to two lines at 375px once you hold 100 or more hours, and the shelf jars show only the first four shelves.
- The chapter letter can still say "One more stall slot", through an unused `slotBonus` field left over from D-11. It's harmless because no era sets it, but it's worth removing the next time that code is touched.
- The fonts load from Google Fonts. A home-screen install (issue #2) should carry its own copy of the fonts, so the shop looks right offline.
- CLAUDE.md's list of tools doesn't mention `tools/test_onward_quill.py`.
- The design doc hasn't been updated since the overnight build; the morning report says so too.

## Notes for the issues already open

- **Sound (#1):**
  - Cozy game music tends to sit at about 60 to 100 beats a minute, with simple, singable melodies and few chord changes. Plucked strings (lute, mandolin, cittern) would suit the older eras.
  - Ori gave each area its own instruments, and its music changes when a new power arrives. Here, the same could be done with a set of instruments for each era's mood, plus a short phrase when a keepsake is earned.
  - Keep separate volume controls for music and sound effects, and never let a sound be the only way to know something.
- **Keep as it is:**
  - No fail states, no streaks and no timers. Kirby's creator: "we need to be kind to beginners".
  - The Bronze Coin stays a single tap: Potion Craft's haggling minigame is the part of that game its reviewer liked least.

## Sources

- PC Gamer, Tiny Bookshop and the perfect recommendation: https://www.pcgamer.com/games/sim/tiny-bookshop-gave-me-the-moment-every-book-lover-lives-for-recommending-the-perfect-book-to-a-friend-and-them-instantly-loving-it
- GamesRadar+, Tiny Bookshop: https://www.gamesradar.com/games/simulation/tiny-bookshop-absolutely-deserves-its-overwhelmingly-positive-steam-reviews-because-i-cannot-stop-playing-this-cozy-management-life-sim
- Game Developer, the design of Spiritfarer: https://www.gamedeveloper.com/design/inside-the-thoughtful-design-of-thunder-lotus-i-spiritfarer-i-
- Game Developer, Unpacking's story told through 1,000 items (GDC 2022): https://www.gamedeveloper.com/gdc2022/gdc-2022-unpacking-a-narrative-through-1-000-household-items
- VICE, Cozy Grove is OK telling players to log off: https://www.vice.com/en/article/bvx9vw/cozy-grove-is-ok-telling-players-to-log-off-its-delightful
- Pocket Gamer, Cozy Grove review: https://www.pocketgamer.com/articles/086169/cozy-grove-review-a-fun-little-break-each-day/
- PocketGamer.biz, mobile designers on player burnout: https://www.pocketgamer.biz/burnout-is-essentially-design-failure-the-mobile-mavens-weigh-in-on-player-burnout/
- Kitfox Games, Designing for Coziness: https://medium.com/kitfox-games/designing-for-coziness-d33d2519a59e
- Orchestral Tools, tips for cozy game music: https://www.orchestraltools.com/tips-for-cozy-game-music
- MCV/DEVELOP, the music of Ori and the Blind Forest: https://mcvuk.com/development-news/the-sounds-of-ori-and-the-blind-forest/
- Siliconera, Moonlighter's shopkeeping: https://siliconera.com/?p=709874
- PC Gamer, Potion Craft: https://www.pcgamer.com/potion-craft-has-finally-given-me-a-crafting-system-i-dont-hate
- GamesRadar+, A Short Hike's creator on secrets: https://www.gamesradar.com/games/open-world/its-ok-to-have-secrets-that-players-will-never-see-says-creator-of-hit-open-world-indie-adventure-a-short-hike-praising-dark-souls-exploration-for-its-depth-and-richness
- Nintendo Life, Sakurai on being kind to beginners: https://www.nintendolife.com/news/2023/09/random-kirbys-dream-land-is-all-about-being-kind-to-beginners-says-sakurai
- GeekDad, the Timeline card game: https://geekdad.com/2016/07/timeline-and-cardline-games/
- Wikipedia, Royal Game of Ur: https://en.wikipedia.org/wiki/Royal_Game_of_Ur
- Game Accessibility Guidelines, basic: https://gameaccessibilityguidelines.com/basic/
- Unity, video game accessibility basics: https://unity.com/blog/video-game-accessibility-basics
- Contrast ratios and tag counts: measured in this repo (`css/game.css`, `js/chapter1.js`, `content/cards/`).
