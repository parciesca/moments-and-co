# Moments & Co. — instructions for Claude

A cozy, phone-first shop game. The player keeps a shop outside time and sells "echoes" of history fragments (cards) to travelers. Ten chapters go back in time (Chapter 1 = 1945 to today ... Chapter 10 = 3000 to 500 BCE). Each chapter: a new street through the window, new regulars (family lines met backward through time), an Archivist owl who wants 3 echoes from one decade, and a memory that unlocks a power.

The full design lives in a Claude Doc: https://claude.ai/artifact/KKm5qPovxHS3oMr47ri55e (read it with the Docs tools if you have them). `notes/` has the working log (`progress-log.md`), briefs, the build history (`HISTORY.md`) and the decision log (`DECISIONS.md`). If a brief in `notes/` covers your task, follow it. Open and future work is in GitHub Issues.

**Keep the paper trail:** add a line to `notes/progress-log.md` for each piece of work; add any decision that later work depends on to `notes/DECISIONS.md` (next D-number; mark replaced decisions instead of deleting them); add notable milestones to `notes/HISTORY.md`; and close or update the matching GitHub issue when work it tracks is done.

## Layout
- `index.html`, `css/game.css`, `js/*.js`: the game. Classic scripts on a global `window.MC`, loaded in this order: `cards.js`, `chapter1.js`, `chapters23.js`, `chapter4.js`, `chapter5.js` .. `chapter10.js` (one file per chapter, before `rules.js`), `rules.js` (state and rules), `sound.js` (every sound, made in code with Web Audio; the Sound setting; the sampler's `hear()`; `measure()` for tests), `art5.js` .. `art10.js` (each chapter's street, traffic, hats and memory picture from Chapter 5 on, registering on `MC.Art`; `art10.js` also draws the finale and the heirlooms), `scene.js` (SVG stage, puppets, tweens), `ui.js` (screens, scrolling, input).
- Era data: `MC.ERA1`..`MC.ERA10` (`scene`, `hats`, `goal`, `local`, `memory`, `regulars`, `events`, `merchant`, `merchantLook`, `archivist`, arrive texts). `rules.js` builds `ERAS` from them. Owl goals are `goal:{decade:1680}` or `goal:{unit:'century', v:-200}` (BCE years are negative; show them with `R.yr`). `MC.ERA10.finaleMemory`, `MC.ENDLESS` and `MC.ENDLESS_MERCHANT` drive the finale and endless mode.
- `content/cards/chNN.json`: card source for all ten chapters, already fact-checked (`factcheck.json` holds the per-card notes). Tags are space-separated words. BCE years are negative.
- `tools/`: `build_cards.py N` writes `js/cards.js` for chapters 1..N; `sim.js` (balance, must end `errors 0`); `audit_lines.js` (prints generated shopper lines to read); `test_chapters.py` (plays a full day in each chapter in Chrome, screenshots to `tools/out/`); `test_scroll.py W H` (scroll choreography); `test_foundation.py` (keepsake counter, tags on cards, save codes, sound cues, old saves); `test_spyglass.py`; `test_keepsakes.py` (Compass, Wax Seal, landmark packs, three-property requests, Bronze Coin, Astrolabe, +4 echoes, BCE years); `test_finale.py` (Chapter 10's memory, the first market, the choice, the credits, endless mode); `test_art.py CH` (close-ups of a chapter's street, regulars, hats and memory picture at 375x560); `measure.py`. `test_testmode.py` checks the hidden test tools. `test_sound.py` renders every sound offline and measures it (peak, loudness, length) and checks the Sound setting and the sampler.
- **Test tools** (the chapter jumps) are hidden from players: tap the menu title five times, or add `?test` to the address.

## Build, test, publish
1. `python3 tools/build_cards.py <last chapter in the game>`
2. `node tools/sim.js` and `node tools/audit_lines.js`: days to memory should stay around 5 to 8 per chapter, with errors 0. Read a sample of shopper lines for anything that doesn't connect.
3. `cd tools && python3 test_chapters.py` (slow; run in the background or in parts), `python3 test_foundation.py` and `python3 test_scroll.py 375 560`. Look at the screenshots. Phone sizes to check: 375x560, 390x750; tablet 820x1180.
4. Publish the playable build to the Claude artifact `b8960fe1-be0a-4085-973d-9ecb4364df53` with `mcp__claude-artifacts__publish_files` (get `base_version` from `get_artifact`; files served as `index.html`, `css/game.css`, `js/<name>.js`), or with the Artifact tool (read it first, then publish `index.html` with `url` https://claude.ai/code/artifact/b8960fe1-be0a-4085-973d-9ecb4364df53 and the other files in `files`). Add any new js file to the list.
5. Commit and push to `main` with a short message saying what changed for the player.

## Rules of the road
- Phone first. The smallest target is 375x560 (a small iPhone with browser bars). Nothing should jump under the player's finger.
- Never break saves. The save key is `moments-and-co-anim-v1`; add fields with defaults in `migrate()` and keep old save codes loadable.
- The stall holds at most 8 wares, and only the market adds slots (30/60/100 hours). Chapters 1–9 each unlock one keepsake (a power) with their memory; Chapter 10's memory leads to the finale. The counter holds 2 a day through Chapter 5 and 3 from Chapter 6. Check keepsakes with `R.has(id)`, never `S.perks.includes`.
- Save codes (`R.makeCode` / `R.readCode`) carry the whole shop except the day in progress; they're offered in the morning and at the evening market. Any new state field needs a default so old codes still load.
- Writing: warm, plain and short. Regulars speak in 1 to 3 sentences. Random shoppers' job titles are gender-neutral. A shopper's wish follows their request and fits their own era.
- History: every card has a Wikipedia source title and was checked. Hard history (slavery, conquest, colonization, war) is told honestly; regulars' stories stay personal and hopeful without pretending it away. Religions and beliefs are described factually and respectfully.
- Keep personal details about the people this game is for out of the repo, apart from the end credits.
