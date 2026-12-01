# Brief: build Chapters 5 to 10, the finale and the credits (overnight, Dec 1 2026)

Written at the end of a long working session so a fresh session can do this without the conversation. Read `CLAUDE.md` first, then this whole brief, then `js/chapter4.js` (the model for a chapter file) and the design doc (link in `CLAUDE.md`) if you can reach it: its sections "The ten chapters", "Regulars", "Story" and "Ending" add detail. Where this brief and the design doc disagree, this brief wins (it has the newer decisions).

## How the night runs

The work is split into four milestones. Several scheduled sessions may run tonight, one after another. **At the start of every session:** pull the repo, read `notes/progress-log.md` and the "Overnight status" table at the bottom of this brief, and carry on from the first milestone not marked done. If every milestone is done, write nothing, change nothing and stop.

After **each** milestone, before starting the next:
1. `python3 tools/build_cards.py <last chapter built>`
2. `node tools/sim.js` (extend it to the chapters built: the `<= 4` loop bound and the era pack line): every chapter should take about 5 to 8 days to its memory, `errors 0`.
3. `node tools/audit_lines.js` (extend to the new chapters): read 20+ lines per new chapter for anything that doesn't connect, anachronisms, or gendered job titles on random shoppers.
4. Browser: extend `tools/test_chapters.py` to the new chapters and run it (slow: run each chapter separately or in the background). Run `tools/test_foundation.py` and `tools/test_scroll.py 375 560`. Look at the screenshots of every new chapter at 375x560: the street, the hats, the regulars' habits, the memory picture.
5. Publish to the artifact (see `CLAUDE.md`), commit, push, add a line to `notes/progress-log.md`, and mark the milestone done in the table at the bottom of this brief (commit that too).

If a session is running low on room, stop at the end of a milestone, never in the middle of one. Leave notes for the next session in `notes/progress-log.md`.

## Decisions already made (don't reopen)

- **Owl goals:** 3 echoes per chapter, always. The difficulty of having the right card for the owl in later chapters is a known risk: use the existing helpers (the welcome crate, the owl's pick at the market, era packs, street events that match her decade) to keep each chapter at 5 to 8 days.
- **Stall:** at most 8 wares; only the market adds slots (prices 30/60/100 hours). The design doc's "+1 slot" in Chapters 5, 7 and 9 is cancelled.
- **Keepsakes** (the player-facing word for powers): every memory gives one. The counter holds 2 a day through Chapter 5 and 3 from Chapter 6; this is already built (`R.has`, `R.equip`, `R.PERKS`, `perkSlots`). New keepsakes, from the design doc:
  - Ch5 **The Spyglass**: Foresight. See the first two requests of the day while setting the stall.
  - Ch6 **The Compass**: Marlowe offers two fragments to choose from.
  - Ch7 **The Wax Seal**: Reserve. Hold one ware back so browsers can't buy it.
  - Ch8 **The Astrolabe**: the market shows one extra single and refreshes once a day for free.
  - Ch9 **The Bronze Coin**: Haggle. Once a day, double one sale.
  - Ch10 has no keepsake: its memory leads into the finale.
  Give each memory `perk`, `perkName`, `perkText` and `perkShort` (a 5-to-8-word line for the counter). Check each keepsake with `has()` wherever it acts, so it only works on days it's on the counter.
- **New this chapter** (design doc table, minus the slots): Ch5 the Ideas & Beliefs shelf (deck `I`, already in `content/cards/ch05.json` with 40 back-fill cards for Chapters 1 to 4) and the Scholar family; Ch6 sealed packs include a guaranteed landmark; Ch7 three-property requests; Ch8 bright echoes can reach +4; Ch9 nothing new beyond the era; Ch10 the finale.
- **Save codes** must keep working: every new state field gets a default in `newGame()` and `migrate()`; bump `v` if the shape changes, and keep `readCode` accepting older versions.
- **Sound** is a later pass with Gary listening. Don't add audio. Do call `MC.Sound.cue(...)` at new moments (add new cue names to `CUES` in `js/sound.js`) and give each era a `mood` name.
- **Hard history:** told honestly; regulars' stories stay personal and hopeful without pretending it away. No regular profits from slavery or conquest. If a family line passes through enslavement, colonization or war, tell it with dignity, through what the family carried and passed on. Religions and beliefs are described factually and respectfully, never ranked.

## The chapters

| Ch | Era | Window (scene) | Owl's memory (3 echoes from) | Memory |
|---|---|---|---|---|
| 5 | 1600–1750 | An Amsterdam canal market | the 1680s | A stall at the Thames Frost Fair, winter 1683–84 |
| 6 | 1450–1600 | A Renaissance workshop street, Florence | the 1490s | A Florentine workshop street in the 1490s |
| 7 | 1000–1450 | A Silk Road caravanserai | the 1270s | A caravanserai on Marco Polo's road, 1270s |
| 8 | 500–1000 | A book market in Baghdad | the 800s (a century) | The paper sellers of Baghdad, 800s |
| 9 | 500 BCE–500 CE | A Roman forum | the 200s BCE (a century) | Alexandria's harbor under the lighthouse |
| 10 | 3000–500 BCE | A riverside bazaar on the Euphrates | the 500s BCE (a century) | The market below Babylon's Ishtar Gate, 570s BCE |

Each memory follows the Chapter 4 pattern: a title, a date, three lines revealed one per echo (each line also lights one part of the memory picture), and a `next` line. The memories keep running backward and keep showing you as a trader, always at a stall, often with Marlowe nearby. Escalate the hints about the bargain gently; Ch10's memory should leave the player sure there is one more, oldest memory.

**Dates far back in time.** Requests and goals by decade make no sense for ancient cards, many of which say "around" in their text. Generalize the goal and the era requests: decades through Chapter 7, centuries in Chapters 8 and 9 ("from the 800s", "from the 200s BCE"), and centuries or millennia in Chapter 10 ("from the 2000s BCE"). Show BCE years as "270 BCE" everywhere a year is shown (cards, requests, collection, memory dates); years are stored as negative numbers. Make sure "before"/"after" requests read correctly across 0 (older = smaller number) and that `eraOf`, `ERA_SPANS`, era packs and the locals' "my future"/"my lifetime" requests handle negative years. Each era's `local` jobs list must be gender-neutral and fit the place and time.

**Art.** Each chapter needs, drawn in code in the existing style (round, warm, illustrated cozy): a street scene for the window with its own buildings, lights and passing traffic (canal boats; carts and riders; camels; donkeys and porters; litters and chariots; reed boats), era hats and headwear, a Marlowe look, and a memory picture in three parts. Put each chapter's art in its own file (`js/art5.js` ... `js/art10.js`, loaded before `scene.js`) that registers with an extension point you add to `scene.js` (for example `MC.Art = {scenes:{}, vehicles:{}, hats:{}, memories:{}}`), so `scene.js` stays manageable. Keep puppets readable at 375x560.

## The families

Every regular family appears in every chapter as an ancestor, two visits each (an ask and a thanks, 1 to 3 sentences each), with the family habit and heirloom passed down. Going back hundreds of years, every person has thousands of ancestors, so each chapter can pick the ancestor living somewhere interesting; travelers come to the shop from anywhere. Suggested lines (adjust freely, keep it plausible and respectful):

- **Abernathy, the Politician** (Leaders; a family portrait that keeps getting older; habit: straightens the lapels): a Leveller at the Putney Debates (1647); a town council in the 1500s; a witness to Magna Carta's era (1215); a counselor at Alfred's court (800s); a citizen speaking in the Athenian assembly; a scribe of Hammurabi's laws.
- **Okafor, the Soldier, then peacemaker** (War & Peace; dog tag, identity disc, brass token, and before them a river stone; habit: polishes it): go-betweens and peacemakers between towns. West Africa offers a deep line: Benin and the Niger towns (1600s), the Mali Empire on the Niger (1300s), the bronze-casters of Igbo-Ukwu (800s to 900s), the Nok culture of central Nigeria with its terracotta figures (Chapter 9's era; check the dates on Wikipedia before you write). In Chapter 10 the stone is just a stone from a river, the first token.
- **Raman, the Inventor** (Science; a notebook passed down and added to; habit: fusses with eyewear, then a lens or a squint before there were lenses): Madras when Fort St George was new (1640s); Vijayanagara (1500s); a Chola-era temple builder or bronze-caster; Indo-Roman traders at Arikamedu (ties to Chapter 9's Rome); in Chapter 10, a trader from Meluhha (the Indus Valley) whose ships docked in Akkadian Mesopotamia around 2300 BCE. **An even older Raman is your first customer at the first market in the finale** (see the finale for the dating).
- **Moreno, the Athlete** (Sport & Pastimes; running shoes re-soled for generations, then sandals, then foot-wraps; habit: stretches): a pelota player in Spain (1600s); a runner of the Aztec message relay or a player of the Mesoamerican ballgame (1500s); a Maya ballplayer (800s); a runner at the ancient Olympics; in Chapter 10, a runner in the tradition of King Shulgi of Ur's famous long run.
- **Bell, the Artist** (Arts; a melody each generation finishes differently; habit: drums on the counter): a West African jeli (griot) family who keep history in song, back through the Mali Empire of Sundiata's epic (1200s); a musician at the House of Wisdom or a lute player in al-Andalus (800s); a musician in Rome or Alexandria; in Chapter 10, a lyre player of Ur (the Lyres of Ur, around 2500 BCE). The melody is the thread.
- **Finch, the Explorer** (Exploration; one map, redrawn by every generation; habit: unrolls the map): a Dutch East India Company chartmaker in Amsterdam (Chapter 5's window); a navigator's mapmaker in Lisbon in the 1490s; a Majorcan cartographer of the Catalan Atlas school or a reader of Marco Polo; a geographer at Baghdad's House of Wisdom; Eratosthenes' Alexandria; in Chapter 10 the Babylonian Map of the World, which puts Babylon at the very middle (Thomas Finch's "a market drawn at the very middle" in Chapter 4 points here).
- **The Scholar** (Ideas & Beliefs; new in Chapter 5; a question no generation answers; give them a surname and a habit of their own, such as turning the pages of a small book or tapping a stylus): an encyclopedist in the 1690s (Bayle's Dictionnaire era); a Renaissance humanist with a printing press; a translator at Toledo (1100s to 1200s); a scholar at Baghdad's House of Wisdom; a reader at the Library of Alexandria; a student scribe in a Sumerian tablet house (edubba). Choose the unanswered question carefully: something gentle that fits the game, which each generation asks the shopkeeper in its own words, and which the finale answers only by implication.
- **Marlowe, the Merchant**: the same man in every era, his hat and coat changing. He made the same bargain at the next stall at the first market but can't remember it either, so his hints are half-guesses that grow more certain. Write 4 lines per chapter in his voice like `js/chapter4.js`.

## The finale (Milestone 4)

After the third echo of Chapter 10, Babylon's memory plays, and then the owl asks for one last thing (the player's oldest echo, or no echo at all: your call, keep it simple). The final memory: **Uruk, around 3200 BCE, on the Euphrates: the first market.** You stand at a stall, and you trade your own history for a shop that will always be open to people who have lost something. Marlowe, at the next stall, makes the same bargain the same day. Your first customer is the oldest Raman: a traveler from far to the east who has carried lapis lazuli over the mountains (lapis from Afghanistan reached Mesopotamia by the Uruk period). Don't call this one an Indus trader: trade between the Indus cities and Mesopotamia is best attested from about 2600 to 1900 BCE, centuries after Uruk's first writing. A scribe presses the bargain into a clay tablet: the earliest writing was mostly records like this, and the Clay Tablet is your first ledger.

Then **the choice**: buy your history back (priced in hours: reachable after a few more days of trading, not instantly) or keep the shop open. Endless mode follows either way. If you buy your past back, Marlowe gets his too; if you keep the shop open, he stays your friendly rival. **The last scene:** the regular families' heirlooms come together on the counter (portrait, token or stone, notebook, shoes, melody, map, the Scholar's book), the families you served are the history the shop gave you instead.

**End credits:** roll after the choice. The dedication reads **"For Kirsten."** Keep the rest short: the game's name, "Made with Claude", and the card sources ("Every fragment was checked against Wikipedia"). The wall calendar in the shop always reads JUNE 12: leave it exactly as it is.

**Endless mode:** keep it light. Every era is open, the window cycles through the ten streets day by day, the market sells every era, the regulars keep visiting with short repeatable asks, and the owl dozes on her perch. No new story.

## Things to leave alone

Sound, sharing settings, hosting, the repo's settings, the old three-chapter prototype artifact, the test shortcuts in the menu (extend them to Chapters 1 to 10), and the decisions above.

## Paper trail

As you go, add any decision that later work depends on to `notes/DECISIONS.md` (the next D-number, with alternatives and why), and when the last milestone is done add a short "Night of Nov 30 – Dec 1" section to `notes/HISTORY.md` and a row to its published-versions table. Comment on GitHub issue #6 with each chapter's simulated days to memory, and on issue #4 with a link to the morning report.

## Morning report

When the last milestone is done (or a session stops early), write `notes/overnight-report.md` for Gary: what's playable, what to test first, every place where you made a judgment call on hard history or the finale (quote the lines, so he can review them quickly), and anything left over. Keep it short and plain.

## Overnight status

| Milestone | What | Status |
|---|---|---|
| 1 | Chapter 5: Ideas & Beliefs shelf, the Scholar, the Spyglass, Amsterdam street, Frost Fair memory, the art extension point | done (00:25 Central) |
| 2 | Chapters 6 and 7: Compass, Wax Seal, landmark packs, three-property requests | done (00:41 Central) |
| 3 | Chapters 8 and 9: centuries and BCE dates, Astrolabe, Bronze Coin, bright echoes to +4 | done (00:58 Central) |
| 4 | Chapter 10, the finale, the choice, the last scene, end credits, endless mode | in progress (started 00:58 Central) |
