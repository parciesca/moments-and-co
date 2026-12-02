import asyncio, sys
from playwright.async_api import async_playwright
import os, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'
OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
W,H = int(sys.argv[1]), int(sys.argv[2])
FIT = """() => { const R = MC.rules, c = R.S.shop.cur, q = R.buildReq(c.spec); return R.S.shop.stall.findIndex(w => !w.sold && q.test(R.FX[w.id])); }"""
MISS = """() => { const R = MC.rules, c = R.S.shop.cur, q = R.buildReq(c.spec); return R.S.shop.stall.findIndex(w => !w.sold && !q.test(R.FX[w.id])); }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':W,'height':H}, device_scale_factor=2, has_touch=False)
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(2); R.S.modal = null; R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(300)
        y = lambda: pg.evaluate("() => Math.round(scrollY)")
        log = []
        async def seeker_next():
            # make sure the next customer is an ordinary shopper we can serve
            await pg.evaluate("() => { const sh = MC.rules.S.shop; if (sh.queue[sh.ci + 1]) sh.queue[sh.ci + 1] = {type:'seeker'}; }")
        await pg.evaluate("() => { MC.rules.openShop(); MC.rules.S.shop.queue[0] = {type:'seeker'}; MC.rules.S.shop.ci = -1; MC.rules.act('next'); MC.rules.save(); }")
        await pg.reload(); await pg.wait_for_timeout(300)
        log.append(('walk-in', await y())); await pg.screenshot(path=f'{OUT}/g{W}-1-walkin.png')
        await pg.wait_for_timeout(2300)
        log.append(('request shown', await y())); await pg.screenshot(path=f'{OUT}/g{W}-2-request.png')
        # tap a ware: it should stay put on screen
        i = await pg.evaluate(FIT)
        if i < 0: i = 0
        card = pg.locator('.stall .card').nth(i)
        before = (await card.bounding_box())['y']
        await card.click(); await pg.wait_for_timeout(500)
        after = (await pg.locator('.stall .card').nth(i).bounding_box())['y']
        log.append(('tap ware moved by', round(after - before))); await pg.screenshot(path=f'{OUT}/g{W}-3-tapped.png')
        await pg.click('[data-a=offer]'); await pg.wait_for_timeout(1300)
        if not await pg.locator('#bar [data-a=next]').count():
            await pg.click('[data-a=decline]'); await pg.wait_for_timeout(1000)
        log.append(('reaction', await y())); await pg.screenshot(path=f'{OUT}/g{W}-4-reaction.png')
        await seeker_next()
        await pg.click('[data-a=next]'); await pg.wait_for_timeout(700)
        log.append(('next walk-in', await y()))
        await pg.wait_for_timeout(1800)
        log.append(('next request', await y()))
        # a wrong offer: the customer stays, the note should be visible and the wares stay
        j = await pg.evaluate(MISS)
        if j >= 0:
            await pg.locator('.stall .card').nth(j).click(); await pg.wait_for_timeout(200)
            await pg.click('[data-a=offer]'); await pg.wait_for_timeout(1300)
            vis = await pg.evaluate("() => { const n = document.querySelector('.talk .note') || document.querySelector('.talk .reply'); if (!n) return 'no note'; const r = n.getBoundingClientRect(); return r.top >= 0 && r.bottom <= document.getElementById('bar').getBoundingClientRect().top ? 'note visible' : 'note hidden'; }")
            log.append(('miss', await y(), vis)); await pg.screenshot(path=f'{OUT}/g{W}-5-miss.png')
            await pg.click('[data-a=decline]'); await pg.wait_for_timeout(900)
        else:
            # every ware fits this shopper, so there's no wrong offer to try: send them on their way
            log.append(('miss', 'skipped: every ware fits'))
            await pg.click('[data-a=decline]'); await pg.wait_for_timeout(900)
        # the player scrolls during the walk-in: the reveal must not override them
        await seeker_next()
        await pg.click('[data-a=next]'); await pg.wait_for_timeout(900)
        await pg.mouse.move(W/2, H/2); await pg.mouse.wheel(0, 60); await pg.wait_for_timeout(400)
        mine = await y()
        await pg.wait_for_timeout(1800)
        log.append(('player scrolled to', mine, 'stays at', await y()))
        await pg.click('[data-a=decline]'); await pg.wait_for_timeout(600)
        # the Archivist: a sale should lift the view to the memory picture
        await pg.evaluate("() => { const R = MC.rules, sh = R.S.shop, g = R.ERA().goal; sh.queue[sh.ci + 1] = {type:'archivist'}; const id = R.LIVE ? null : null; }")
        await pg.evaluate("""() => { const R = MC.rules, sh = R.S.shop; const f = Object.values(R.FX).find(f => R.goalTest(f) && !R.S.arch.given.includes(f.id)); const w = sh.stall.find(w => w.sold) || sh.stall[0]; w.id = f.id; w.sold = false; R.save(); }""")
        await pg.click('[data-a=next]'); await pg.wait_for_timeout(2600)
        log.append(('archivist request', await y()))
        k = await pg.evaluate(FIT)
        await pg.locator('.stall .card').nth(k).click(); await pg.wait_for_timeout(200)
        await pg.click('[data-a=offer]'); await pg.wait_for_timeout(1200)
        log.append(('archivist sale', await y())); await pg.screenshot(path=f'{OUT}/g{W}-6-archivist.png')
        for l in log: print(*l)
        print('errors', errs)
        await b.close()
asyncio.run(main())
