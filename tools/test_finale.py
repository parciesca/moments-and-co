"""Chapter 10 to the end: the Blue Gate memory, the owl's last ask, the first market, the choice, the counter, the credits,
and the next morning in endless mode. Screenshots at 375x560 in tools/out/f*.png."""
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
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(10); R.S.modal = null; R.S.arch.given = R.LIB.filter(f => R.goalTest(f)).slice(0, 2).map(f => f.id); R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(500)
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(1300)
        await pg.evaluate("""() => { const R = MC.rules, sh = R.S.shop; sh.cur.done = true; sh.queue[sh.ci + 1] = {type:'archivist'};
          const f = R.LIB.find(f => R.goalTest(f) && !R.S.arch.given.includes(f.id)); sh.stall[0] = {id:f.id, sold:false}; MC.UI.render(); }""")
        await pg.click('[data-a=next]'); await pg.wait_for_timeout(2200)
        await pg.locator('.stall .card').nth(0).click(); await pg.click('[data-a=offer]'); await pg.wait_for_timeout(7500)
        await pg.screenshot(path=f'{OUT}/f1-bluegate.png')
        ok['blue gate memory, then the owl'] = await pg.locator('#modal [data-a=finale]').count() == 1
        await pg.click('#modal [data-a=finale]'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{OUT}/f2-owl.png')
        await pg.click('#modal [data-a=uruk]'); await pg.wait_for_timeout(7500)
        await pg.screenshot(path=f'{OUT}/f3-firstmarket.png')
        await pg.locator('#modal .letter').screenshot(path=f'{OUT}/f3-firstmarket-full.png')
        ok['first market seen, endless tomorrow'] = await pg.evaluate("() => { const S = MC.rules.S; return S.finale === 'seen' && S.endless && S.endlessFrom === S.day + 1 && S.historyPrice > S.hours; }")
        await pg.click('#modal [data-a=choice]'); await pg.wait_for_timeout(400)
        await pg.locator('#modal .letter').screenshot(path=f'{OUT}/f4-choice.png')
        ok['buy back waits for enough hours'] = await pg.locator('#modal [data-a=buyback]').is_disabled()
        await pg.click('#modal [data-a=later]'); await pg.wait_for_timeout(300)
        # finish the day, then the market and the next morning
        for i in range(30):
            ph = await pg.evaluate("() => MC.rules.S.phase")
            if ph != 'shop': break
            await pg.evaluate("() => { const sh = MC.rules.S.shop; sh.cur.done = true; MC.UI.render(); }")
            await pg.click('[data-a=next]'); await pg.wait_for_timeout(200)
        await pg.click('#modal [data-a=market]'); await pg.wait_for_timeout(500)
        await pg.click('[data-a=morning]'); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=f'{OUT}/f5-endless-morning.png')
        ok['endless next morning'] = await pg.evaluate("() => MC.rules.endlessOn() && MC.rules.ERA().ch === 1 && /Every era/.test(document.querySelector('#top .sub').textContent)")
        ok['ledger waits in the morning'] = await pg.locator('main [data-a=choice]').count() == 1
        code = await pg.evaluate("() => MC.rules.makeCode()")
        ok['code keeps the ending'] = await pg.evaluate("(c) => MC.rules.readCode(c).then(r => r.ok && r.state.endless && r.state.finale === 'seen' && r.state.historyPrice > 0)", code)
        # settle the ledger: buy it back
        await pg.evaluate("() => { MC.rules.S.hours = MC.rules.S.historyPrice + 5; MC.UI.render(); }")
        await pg.click('main [data-a=choice]'); await pg.wait_for_timeout(300)
        await pg.click('#modal [data-a=buyback]'); await pg.wait_for_timeout(5000)
        await pg.locator('#modal .letter').screenshot(path=f'{OUT}/f6-counter.png')
        ok['bought back'] = await pg.evaluate("() => MC.rules.S.ending === 'bought' && MC.rules.S.hours === 5")
        await pg.click('#modal [data-a=credits]'); await pg.wait_for_timeout(500)
        await pg.screenshot(path=f'{OUT}/f7-credits.png')
        ok['credits dedication'] = 'For Kirsten.' in await pg.locator('#modal').inner_text()
        await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(300)
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(2500)
        await pg.evaluate("() => scrollTo(0, 0)")
        await pg.screenshot(path=f'{OUT}/f8-endless-shop.png')
        ok['owl dozes in endless'] = await pg.evaluate("() => !MC.rules.S.shop.queue.some(q => q.type === 'archivist')")
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(200)
        ok['menu replays the ending'] = await pg.locator('#modal [data-a=uruk]').count() == 1 and await pg.locator('#modal [data-a=jump]').count() == 10
        for k, v in ok.items(): print(('PASS' if v else 'FAIL'), k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
