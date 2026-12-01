"""Chapters 6 and 7: the Compass (choose between two of Marlowe's fragments), the Wax Seal (browsers leave a ware alone),
landmark packs, and three-property requests. Also checks that each keepsake only works when it's on the counter."""
import asyncio, os, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
NEXT = """(t) => { const R = MC.rules, sh = R.S.shop; sh.cur.done = true; sh.queue[sh.ci + 1] = {type:t}; MC.UI.render(); }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(7); R.S.perks.push('seal'); R.S.equipped = ['compass', 'seal', 'quill']; R.S.modal = null; R.startPrep(); R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(500)
        ok['three on the counter'] = await pg.evaluate("() => MC.rules.perkSlots() === 3 && ['compass','seal','quill'].every(MC.rules.has)")
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(1300)
        # the Compass
        await pg.evaluate(NEXT, 'trader'); await pg.click('[data-a=next]'); await pg.wait_for_timeout(1800)
        offers = await pg.evaluate("() => MC.rules.S.shop.cur.offers")
        ok['Marlowe brings two'] = bool(offers) and len(offers) == 2 and await pg.locator('.offer.two .card').count() == 2
        await pg.locator('.talk').scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/m1-compass.png')
        await pg.locator('.offer.two .card').nth(1).click(); await pg.wait_for_timeout(200)
        ok['choose the second'] = await pg.evaluate("(o) => MC.rules.S.shop.cur.offer === o[1]", offers)
        await pg.locator('.stall .card').nth(0).click(); await pg.click('[data-a=swap]'); await pg.wait_for_timeout(600)
        ok['swap gives the chosen one'] = await pg.evaluate("(o) => MC.rules.ownedAll().includes(o[1]) && !MC.rules.ownedAll().includes(o[0])", offers)
        # the Wax Seal: seal every unsold ware but one, then a browser can only buy that one; seal it too and they leave
        await pg.evaluate(NEXT, 'browser'); await pg.click('[data-a=next]'); await pg.wait_for_timeout(1500)
        await pg.evaluate("() => { const sh = MC.rules.S.shop; sh.stall.forEach((w, i) => { if (i > 1) w.sold = true; }); MC.UI.render(); }")
        await pg.locator('.stall .card').nth(0).click(); await pg.wait_for_timeout(150)
        await pg.click('[data-a=seal]'); await pg.wait_for_timeout(200)
        ok['seal shows'] = await pg.locator('.stall .card .wax').count() == 1
        await pg.screenshot(path=f'{OUT}/m2-seal.png')
        await pg.click('[data-a=ring]'); await pg.wait_for_timeout(500)
        ok['browser skips the sealed ware'] = await pg.evaluate("() => { const sh = MC.rules.S.shop; return !sh.stall[0].sold && sh.stall[1].sold; }")
        await pg.evaluate(NEXT, 'browser'); await pg.click('[data-a=next]'); await pg.wait_for_timeout(1500)
        await pg.click('[data-a=ring]'); await pg.wait_for_timeout(400)
        ok['browser leaves if only the sealed ware is left'] = await pg.evaluate("() => { const sh = MC.rules.S.shop; return !sh.stall[0].sold && sh.cur.done; }")
        # a seeker can still be offered the sealed ware
        await pg.evaluate("() => { const R = MC.rules, sh = R.S.shop; sh.cur.done = true; const f = R.FX[sh.stall[0].id]; sh.queue[sh.ci + 1] = {type:'seeker'}; MC.UI.render(); }")
        await pg.click('[data-a=next]'); await pg.wait_for_timeout(1500)
        await pg.evaluate("() => { const R = MC.rules, c = R.S.shop.cur; c.spec = {k:'deck', v:R.FX[R.S.shop.stall[0].id].deck}; c.line = R.speech(c); MC.UI.render(); }")
        await pg.locator('.stall .card').nth(0).click(); await pg.click('[data-a=offer]'); await pg.wait_for_timeout(500)
        ok['seekers can buy the sealed ware'] = await pg.evaluate("() => MC.rules.S.shop.stall[0].sold")
        # off the counter, the seal does nothing
        ok['no seal when not on the counter'] = await pg.evaluate("() => { const R = MC.rules; R.S.equipped = ['compass', 'quill', 'lamp']; const r = R.act('seal', 1); R.S.equipped = ['compass', 'seal', 'quill']; return r === null; }")
        # landmark packs and three-property requests
        await pg.evaluate("() => { const R = MC.rules, S = R.S; S.phase = 'market'; S.modal = null; S.hours = 500; R.genMarket(); MC.UI.render(); }")
        await pg.locator('[data-a=pack]').first.click(); await pg.wait_for_timeout(400)
        ok['pack holds a landmark'] = await pg.evaluate("() => { const S = MC.rules.S; return !!S.packLandmark && MC.rules.FX[S.packLandmark].value >= 8 && S.packReveal.includes(S.packLandmark); }") and await pg.locator('#modal .landmark').count() == 1
        await pg.screenshot(path=f'{OUT}/m3-landmark.png')
        three = await pg.evaluate("""() => { const R = MC.rules; let n = 0, ok = true, ex = '';
          for (let i = 0; i < 400; i++) { R.startPrep(); R.openShop(); for (const q of R.S.shop.queue) {} const c = R.S.shop.cur; if (c.spec && c.spec.k === 'and' && c.spec.c) { n++; const req = R.buildReq(c.spec); ex = req.text; } }
          return {n, ex}; }""")
        ok['three-property requests appear'] = three['n'] > 0
        print('example:', three)
        # Chapters 8 and 9: the Bronze Coin, the Astrolabe, bright echoes to +4, BCE years
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(9); R.S.perks.push('bronze'); R.S.equipped = ['bronze', 'astrolabe', 'quill']; R.S.modal = null; R.startPrep(); R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(500)
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(1300)
        await pg.evaluate(NEXT, 'browser'); await pg.click('[data-a=next]'); await pg.wait_for_timeout(1500)
        await pg.evaluate("() => scrollTo(0, 0)")
        base = await pg.evaluate("() => MC.rules.S.shop.earned")
        await pg.click('[data-a=haggle]'); await pg.wait_for_timeout(200)
        ok['coin is spinning'] = await pg.locator('.coinon').count() == 1
        await pg.screenshot(path=f'{OUT}/m4-coin.png')
        await pg.click('[data-a=ring]'); await pg.wait_for_timeout(400)
        paid = await pg.evaluate("(b) => { const R = MC.rules, sh = R.S.shop, w = sh.stall[sh.cur.bought]; return {got: sh.earned - b, worth: R.worth(R.FX[w.id]) + (R.fitsStreet(R.FX[w.id]) ? 2 : 0)}; }", base)
        ok['the sale paid double'] = paid['got'] == 2 * paid['worth']
        ok['once a day'] = await pg.evaluate("() => MC.rules.act('haggle') === null")
        ok['BCE years on cards'] = await pg.evaluate("() => [...document.querySelectorAll('.stall .card .yr')].some(e => /BCE/.test(e.textContent)) || !MC.rules.S.shop.stall.some(w => MC.rules.FX[w.id].year < 0)")
        await pg.evaluate("() => { const R = MC.rules, S = R.S; S.phase = 'market'; S.modal = null; S.hours = 500; R.genMarket(); MC.UI.render(); }")
        ok['astrolabe adds a single'] = await pg.evaluate("() => MC.rules.S.market.singles.length === 5")
        before = await pg.evaluate("() => MC.rules.S.market.singles.slice()")
        await pg.screenshot(path=f'{OUT}/m5-astrolabe.png', full_page=True)
        await pg.click('[data-a=astro]'); await pg.wait_for_timeout(200)
        after = await pg.evaluate("() => MC.rules.S.market.singles.slice()")
        ok['astrolabe refreshes once'] = before != after and await pg.locator('[data-a=astro]').count() == 0
        ok['echoes reach +4'] = await pg.evaluate("() => { const R = MC.rules, id = R.ownedAll()[0]; R.S.soldCount[id] = 15; return R.shine(id) === 4; }")
        ok['owl asks by century'] = await pg.evaluate("() => MC.rules.goalLabel() === 'the 200s BCE'")
        for k, v in ok.items(): print(('PASS' if v else 'FAIL'), k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
