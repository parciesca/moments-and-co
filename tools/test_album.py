"""The memory album: found memories, the one coming back, empty frames; re-reading a memory; the wall frame opens it;
the first market after the finale; and browsing it never changes the save."""
import asyncio, os, pathlib, json
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
SNAP = "() => { const s = JSON.parse(JSON.stringify(MC.rules.S)); delete s.lastPlayed; delete s.modal; return JSON.stringify(s); }"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('#stage .wallframe', force=True); await pg.wait_for_timeout(200)
        ok['wall frame opens the album'] = await pg.evaluate("() => MC.rules.S.modal") == 'album'
        ok['new game: none found, Chapter 1 coming back'] = await pg.locator('#modal .apage.now').count() == 1 and await pg.locator('#modal button.apage').count() == 0 and await pg.locator('#modal .apage.empty').count() == 9
        await pg.click('#modal [data-a=close]')
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(4); R.S.arch.given = ['x']; R.S.modal = null; R.save(); }"); await pg.reload(); await pg.wait_for_timeout(400)
        before = await pg.evaluate(SNAP)
        await pg.click('[data-a=menu]'); await pg.click('#modal [data-a=albumopen]'); await pg.wait_for_timeout(200)
        ok['Chapter 4: three found, one coming back'] = await pg.locator('#modal button.apage').count() == 3 and '1 of 3' in await pg.locator('#modal .apage.now').inner_text()
        await pg.screenshot(path=f'{OUT}/a1-album.png')
        await pg.click('#modal [data-a=albummem][data-v="2"]'); await pg.wait_for_timeout(300)
        lines = await pg.evaluate("() => MC.ERA2.memory.lines")
        text = await pg.locator('#modal .letter').inner_text()
        ok['re-reads Chapter 2\'s memory'] = all(l[:30] in text for l in lines)
        await pg.wait_for_timeout(3000); await pg.screenshot(path=f'{OUT}/a2-memory.png')
        await pg.click('#modal [data-a=albumopen]'); await pg.wait_for_timeout(150)
        ok['back to the album'] = await pg.evaluate("() => MC.rules.S.modal") == 'album'
        await pg.click('#modal [data-a=close]')
        ok['browsing never changes the save'] = await pg.evaluate(SNAP) == before
        # during a customer's visit
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(2500)
        cur = await pg.evaluate("() => MC.rules.S.shop.cur.key")
        await pg.evaluate("() => scrollTo(0, 0)"); await pg.click('#stage .wallframe', force=True); await pg.wait_for_timeout(200)
        await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(200)
        ok['customer still waiting after the album'] = await pg.evaluate("() => MC.rules.S.shop.cur.key") == cur
        # after the finale
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(10); R.S.arch.done = true; R.seeFinale(); R.S.finale = 'done'; R.S.modal = null; R.save(); }"); await pg.reload(); await pg.wait_for_timeout(400)
        before = await pg.evaluate(SNAP)
        await pg.click('[data-a=menu]'); await pg.click('#modal [data-a=albumopen]'); await pg.wait_for_timeout(250)
        ok['after the finale: all ten and the first market'] = await pg.locator('#modal button.apage').count() == 11
        await pg.locator('#modal .album').scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/a3-full.png', full_page=False)
        await pg.click('#modal button.apage[data-a=uruk]'); await pg.wait_for_timeout(200)
        ok['first market replays'] = await pg.evaluate("() => MC.rules.S.modal") == 'uruk'
        ok['replaying changes nothing'] = await pg.evaluate(SNAP) == before
        await pg.evaluate("() => document.documentElement.classList.add('bigtext')")
        await pg.evaluate("() => { MC.rules.S.modal = 'album'; MC.UI.render(); }"); await pg.wait_for_timeout(200)
        ok['larger text: nothing off the side'] = await pg.evaluate("() => { const l = document.querySelector('#modal .letter'); return l.scrollWidth <= l.clientWidth + 1; }")
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
