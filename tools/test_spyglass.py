"""The Spyglass (Chapter 5's keepsake): the first two shoppers' requests show in the morning and come true in the shop."""
import asyncio, os, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(5); R.S.perks.push('spyglass'); R.S.newPerk = 'spyglass'; R.S.modal = null; R.startPrep(); R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(500)
        ok['spyglass on the counter'] = await pg.evaluate("() => MC.rules.has('spyglass')")
        await pg.locator('[data-a=spy]').scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/s1-spyglass-closed.png')
        await pg.click('[data-a=spy]'); await pg.wait_for_timeout(200)
        await pg.locator('.spy').scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/s2-spyglass-open.png')
        seen = await pg.evaluate("() => MC.rules.spyglassView().map(q => ({at:q.at, name:q.name, spec:JSON.stringify(q.spec)}))")
        ok['two shoppers seen'] = len(seen) == 2 and len(await pg.locator('.spy li').all()) == 2
        ok['cue fired'] = 'spyglass' in await pg.evaluate("() => MC.Sound.recent()")
        # a save code made now still opens (the day's line is left out of codes)
        code = await pg.evaluate("() => MC.rules.makeCode()")
        back = await pg.evaluate("(c) => MC.rules.readCode(c).then(r => !!r.ok && !('dayQueue' in r.state))", code)
        ok['code skips the day'] = back
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(1500)
        got = []
        for step in range(30):
            info = await pg.evaluate("() => { const S = MC.rules.S; if (S.phase !== 'shop') return null; const c = S.shop.cur; return {i:S.shop.ci + 1, t:c.type, name:c.name, spec:c.spec ? JSON.stringify(c.spec) : null}; }")
            if not info: break
            if info['t'] == 'seeker': got.append(info)
            if len(got) >= 2: break
            await pg.evaluate("() => { const S = MC.rules.S; S.shop.cur.done = true; MC.UI.render(); }")
            await pg.click('[data-a=next]'); await pg.wait_for_timeout(250)
        ok['requests came true'] = [(g['i'], g['name'], g['spec']) for g in got] == [(s['at'], s['name'], s['spec']) for s in seen]
        print('seen', seen); print('got', got)
        for k, v in ok.items(): print(('PASS' if v else 'FAIL'), k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
