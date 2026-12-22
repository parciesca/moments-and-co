"""The era music: every era renders cleanly at an even, quiet level and only uses notes from the sound effects' scale;
the Bell family's tune has the right number of notes in each chapter; the Music setting, the wake-up rules, the evening
market, the credits song and the sampler work; and none of it touches the save."""
import asyncio, os, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
MEASURE = """async m => { const b = await MC.Music.render(m, 20); let peak = 0, sum = 0, bad = 0, n = 0;
  for (let c = 0; c < 2; c++) for (const x of b.getChannelData(c)) { if (!Number.isFinite(x)) { bad++; continue; } peak = Math.max(peak, Math.abs(x)); sum += x * x; n++; }
  return {peak, rms: Math.sqrt(sum / n), bad}; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        moods = await pg.evaluate("() => MC.rules.ERAS.map(e => e.mood)")
        ok['every chapter has its music'] = await pg.evaluate("() => MC.rules.ERAS.every(e => MC.Music.MOODS[e.mood])")
        st = {}
        for m in moods + ['credits']:
            st[m] = await pg.evaluate(MEASURE, m); print(f"{m:16} peak {st[m]['peak']:.3f}  rms {st[m]['rms']:.4f}")
        ok['renders cleanly'] = all(s['bad'] == 0 for s in st.values())
        ok['quiet, and under the effects'] = all(.004 < s['rms'] < .02 and s['peak'] < .25 for s in st.values())
        r = [s['rms'] for s in st.values()]; ok['no era much louder than another'] = max(r) / min(r) < 2.6
        notes = await pg.evaluate("() => { const s = new Set(); for (const m in MC.Music.MOODS) for (const e of MC.Music.bars(m, 160, 13, false).flat()) if (e[2]) s.add(e[2] % 12); for (const e of MC.Music.song()) if (e[2]) s.add(e[2] % 12); return [...s]; }")
        ok['one scale throughout'] = set(notes) <= {0, 2, 4, 7, 9}
        known = await pg.evaluate("() => MC.rules.ERAS.map(e => { MC.rules.S.chapter = e.ch; const o = []; for (const v of [0, 1, 2]) { MC.rules.S.regs = {art: v}; o.push(MC.Music.notesKnown(e.mood)); } return o; })")
        print('notes known, by visits:', known)
        ok['the tune grows as the stories say'] = known == [[13,13,13],[7,13,13],[7,7,7],[4,5,5],[3,3,4],[2,2,3],[1,1,2],[1,1,1],[1,1,1],[0,0,1]]
        # a fresh page: silent until a tap, then the era's music starts
        await pg.evaluate("() => { MC.rules.jumpTo(3); MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(700)
        ok['silent before the first tap'] = await pg.evaluate("() => MC.Music.playing") is None
        ok['soft by default'] = await pg.evaluate("() => MC.Music.level") == 'soft'
        save = "() => localStorage.getItem('moments-and-co-anim-v1')"
        before = await pg.evaluate(save)
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(700)
        ok['starts after a tap'] = await pg.evaluate("() => MC.Music.playing") == 'gaslight'
        await pg.click('#modal [data-a=music][data-v=off]'); await pg.wait_for_timeout(400)
        ok['off stops it'] = await pg.evaluate("() => MC.Music.playing") is None
        await pg.click('#modal [data-a=music][data-v=normal]'); await pg.wait_for_timeout(400)
        ok['on starts it'] = await pg.evaluate("() => MC.Music.playing") == 'gaslight'
        await pg.click('#modal [data-a=sound][data-v=off]'); await pg.wait_for_timeout(400)
        ok['Sound: Off silences both, and says so'] = await pg.evaluate("() => MC.Sound.graph()") is None and 'Turn Sound on' in await pg.locator('#modal').inner_text()
        await pg.click('#modal [data-a=sound][data-v=soft]'); await pg.wait_for_timeout(300)
        for _ in range(5): await pg.click('#modal .letter h3'); await pg.wait_for_timeout(60)
        ok['sampler has every era and the credits'] = await pg.locator('#modal [data-a=hearmusic]').count() == 11
        await pg.click('#modal [data-a=hearmusic][data-v=euphrates]'); await pg.wait_for_timeout(500)
        ok['sampler plays'] = await pg.evaluate("() => MC.Music.playing") == 'euphrates'
        await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(500)
        ok['back to the street when the menu closes'] = await pg.evaluate("() => MC.Music.playing") == 'gaslight'
        import json
        a, c = json.loads(before), json.loads(await pg.evaluate(save)); [x.pop('modal', None) for x in (a, c)]
        diff = [k for k in set(a) | set(c) if a.get(k) != c.get(k)]; print('changed in the save:', diff)
        ok['music never changes the save'] = not [k for k in diff if k not in ('lastPlayed', 'seenAt', 'lastSeen')]
        await pg.reload(); await pg.wait_for_timeout(300)
        ok['setting remembered'] = await pg.evaluate("() => MC.Music.level") == 'normal'
        # the credits
        await pg.evaluate("() => { MC.rules.jumpTo(10); MC.rules.S.modal = 'lastscene'; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(300)
        await pg.click('#modal .letter h3'); await pg.wait_for_timeout(400)
        await pg.click('#modal [data-a=credits]'); await pg.wait_for_timeout(400)
        ok['the credits song plays'] = await pg.evaluate("() => MC.Music.playing") == 'credits'
        await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(500)
        ok['and hands back to the river'] = await pg.evaluate("() => MC.Music.playing") == 'euphrates'
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
