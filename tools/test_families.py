"""The family album: families appear once met; each page lists the ancestors met with the thank-you lines earned;
chapters end with a note; older saves without notes still show finished chapters' ancestors (without lines);
save codes carry it; real play records who visited; browsing changes nothing."""
import asyncio, os, pathlib, json
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
KEY = 'moments-and-co-anim-v1'
SNAP = "() => { const s = JSON.parse(JSON.stringify(MC.rules.S)); delete s.lastPlayed; delete s.modal; return JSON.stringify(s); }"
async def open_fam(pg):
    await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(350)
    await pg.click('[data-a=menu]'); await pg.click('#modal [data-a=families]'); await pg.wait_for_timeout(200)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await open_fam(pg)
        ok['new game: no families yet'] = await pg.locator('#modal .famrow').count() == 0
        await pg.click('#modal [data-a=close]')
        # real play: a regular arriving is recorded
        await pg.evaluate("() => { MC.rules.openShop(); MC.rules.save(); }")
        met = []
        for _ in range(12):
            st = await pg.evaluate("() => { const R = MC.rules, c = R.S.shop.cur; if (!c.done) R.act(c.type === 'browser' ? 'ring' : 'decline'); R.act('next'); return [R.S.phase, R.S.metNow.slice(), R.S.shop && R.S.shop.cur && R.S.shop.cur.type]; }")
            if st[0] != 'shop': break
        met = await pg.evaluate("() => MC.rules.S.metNow.slice()")
        ok['real play records who visited'] = len(met) >= 1
        # a known mid-game state in Chapter 1
        await pg.evaluate("() => { const R = MC.rules; R.S = R.newGame(); R.startPrep(); R.S.metNow = ['inv', 'sol']; R.S.regs.inv = 1; R.save(); }")
        before = await pg.evaluate(SNAP)
        await open_fam(pg)
        txt = await pg.locator('#modal .letter').inner_text()
        ok['two families met, one each'] = await pg.locator('#modal .famrow').count() == 2 and txt.count('1 of 10 met') == 2
        await pg.screenshot(path=f'{OUT}/f1-families.png')
        await pg.click('#modal [data-a=family][data-v=inv]'); await pg.wait_for_timeout(200)
        page = await pg.locator('#modal .letter').inner_text()
        t0 = await pg.evaluate("() => MC.ERA1.regulars.inv.steps[0].thanks"); a1 = await pg.evaluate("() => MC.ERA1.regulars.inv.steps[1].ask")
        ok['Raman page: Priya, her earned thanks, what she still hopes for'] = 'Priya Raman' in page and t0[:40] in page and a1[:30] in page
        await pg.screenshot(path=f'{OUT}/f2-ramans.png')
        await pg.click('#modal [data-a=families]'); await pg.click('#modal [data-a=family][data-v=sol]'); await pg.wait_for_timeout(150)
        page = await pg.locator('#modal .letter').inner_text()
        t0s = await pg.evaluate("() => MC.ERA1.regulars.sol.steps[0].thanks")
        ok['Okafor page: Walter, no lines not yet earned'] = 'Walter Okafor' in page and t0s[:40] not in page
        await pg.click('#modal [data-a=close]')
        ok['browsing changes nothing'] = await pg.evaluate(SNAP) == before
        # the chapter ends: a note is kept
        await pg.evaluate("() => { const R = MC.rules; R.advanceChapter(); R.S.modal = null; R.save(); }")
        await open_fam(pg)
        await pg.click('#modal [data-a=family][data-v=inv]'); await pg.wait_for_timeout(150)
        page = await pg.locator('#modal .letter').inner_text()
        ok['after the chapter: Priya keeps her line, no longer hoping'] = t0[:40] in page and 'Still hoping' not in page
        # save code round trip
        code = await pg.evaluate("async () => { MC.rules.S.modal = null; MC.rules.startPrep(); return await MC.rules.makeCode(); }")
        back = await pg.evaluate(f"async () => {{ const r = await MC.rules.readCode({json.dumps(code)}); return r.ok && JSON.stringify(r.state.regLog) === JSON.stringify(MC.rules.S.regLog); }}")
        ok['save codes carry the album'] = back
        # an older save, made before the album existed
        await pg.evaluate(f"() => {{ const s = JSON.parse(localStorage.getItem('{KEY}')); delete s.metNow; delete s.regLog; s.modal = null; localStorage.setItem('{KEY}', JSON.stringify(s)); }}")
        await pg.reload(); await pg.wait_for_timeout(350)
        await pg.click('[data-a=menu]'); await pg.click('#modal [data-a=families]'); await pg.wait_for_timeout(150)
        n = await pg.locator('#modal .famrow').count()
        await pg.click('#modal [data-a=family][data-v=pol]'); await pg.wait_for_timeout(150)
        page = await pg.locator('#modal .letter').inner_text()
        ok['older save: Chapter 1 ancestors shown, lines left out'] = n >= 4 and 'Ruth Abernathy' in page and 'You met in Chapter 1' in page
        await pg.evaluate("() => document.documentElement.classList.add('bigtext')"); await pg.wait_for_timeout(100)
        ok['larger text: nothing off the side'] = await pg.evaluate("() => { const l = document.querySelector('#modal .letter'); return l.scrollWidth <= l.clientWidth + 1; }")
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
