"""Browser test for keepsake slots, tags on cards, save codes, the market nudge and sound cues."""
import asyncio, os, pathlib, json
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
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(4); R.S.modal = null; R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(500)
        st = await pg.evaluate("() => ({eq: MC.rules.S.equipped.slice(), perks: MC.rules.S.perks.slice(), slots: MC.rules.perkSlots()})")
        ok['counter starts full'] = len(st['eq']) == 2 and st['slots'] == 2
        await pg.locator('.counter').scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/k1-counter.png')
        off = [x for x in st['perks'] if x not in st['eq']][0]
        ok['full counter blocks a third'] = await pg.locator(f'.keep[data-v={off}]').is_disabled()
        await pg.click(f'.keep[data-v={st["eq"][0]}]'); await pg.wait_for_timeout(150)
        await pg.click(f'.keep[data-v={off}]'); await pg.wait_for_timeout(150)
        eq2 = await pg.evaluate("() => MC.rules.S.equipped.slice()")
        ok['swap a keepsake'] = off in eq2 and st['eq'][0] not in eq2 and len(eq2) == 2
        await pg.screenshot(path=f'{OUT}/k2-swapped.png')
        # save code from the morning
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f'{OUT}/k3-menu.png', full_page=False)
        await pg.click('#modal [data-a=code]'); await pg.wait_for_timeout(500)
        code = await pg.input_value('#codeout')
        ok['code written'] = code.startswith('MC1.')
        await pg.click('#modal [data-a=copycode]'); await pg.wait_for_timeout(300)
        msg = await pg.locator('#modal .dc').last.inner_text()
        ok['copy gives feedback'] = 'Cop' in msg or 'Press and hold' in msg
        await pg.screenshot(path=f'{OUT}/k4-code.png')
        before = await pg.evaluate("() => ({h: MC.rules.S.hours, ch: MC.rules.S.chapter, n: MC.rules.ownedAll().length, eq: MC.rules.S.equipped.slice()})")
        await pg.click('#modal [data-a=close]')
        # start over, then load the code back
        await pg.evaluate("() => { MC.rules.S = MC.rules.newGame(); MC.rules.startPrep(); MC.rules.S.modal = null; MC.rules.save(); }")
        await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('[data-a=menu]'); await pg.click('#modal [data-a=codein]'); await pg.wait_for_timeout(150)
        await pg.fill('#codein', 'not a code'); await pg.click('#modal [data-a=readcode]'); await pg.wait_for_timeout(300)
        ok['bad code explained'] = await pg.locator('#modal .err').count() == 1
        await pg.fill('#codein', code[:40] + '\n' + code[40:]); await pg.click('#modal [data-a=readcode]'); await pg.wait_for_timeout(400)
        ok['good code previewed'] = await pg.locator('#modal .okline').count() == 1
        await pg.screenshot(path=f'{OUT}/k5-loadcheck.png')
        await pg.click('#modal [data-a=usecode]'); await pg.wait_for_timeout(600)
        after = await pg.evaluate("() => ({h: MC.rules.S.hours, ch: MC.rules.S.chapter, n: MC.rules.ownedAll().length, eq: MC.rules.S.equipped.slice(), phase: MC.rules.S.phase})")
        ok['code restores the shop'] = after['h'] == before['h'] and after['ch'] == before['ch'] and after['n'] == before['n'] and after['eq'] == before['eq'] and after['phase'] == 'prep'
        await pg.screenshot(path=f'{OUT}/k6-restored.png')
        # in the shop: codes wait for the morning or the market; wares show tags
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(1800)
        ok['tags on wares'] = await pg.locator('.stall .card .tg').count() > 0
        cues = await pg.evaluate("() => MC.Sound.recent()")
        await pg.screenshot(path=f'{OUT}/k7-shop-tags.png')
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(150)
        ok['no code mid-day'] = await pg.locator('#modal [data-a=code]').is_disabled()
        await pg.click('#modal [data-a=close]')
        # the market after a memory nudges for a code
        await pg.evaluate("() => { const S = MC.rules.S; S.codeNudge = true; S.phase = 'market'; S.modal = null; MC.rules.genMarket(); MC.rules.save(); }")
        await pg.reload(); await pg.wait_for_timeout(400)
        ok['market nudge'] = await pg.locator('main [data-a=code]').count() == 1
        await pg.screenshot(path=f'{OUT}/k8-nudge.png')
        ok['sound cues fire'] = all(c in cues for c in ['open', 'bell', 'talk'])
        # an old v2 save with the Chapter 3 bonus slot
        await pg.evaluate("() => { const s = JSON.parse(JSON.stringify(MC.rules.S)); s.v = 2; s.slots = 9; s.slotsBought = 3; delete s.equipped; localStorage.setItem('moments-and-co-anim-v1', JSON.stringify(s)); }")
        await pg.reload(); await pg.wait_for_timeout(400)
        ok["old save keeps 8 slots"] = await pg.evaluate("() => MC.rules.S.v === MC.rules.newGame().v && MC.rules.S.slots === 8 && Array.isArray(MC.rules.S.owned.I)")
        for k, v in ok.items(): print(('PASS' if v else 'FAIL'), k)
        print('cues', sorted(set(cues)))
        print('errors', errs)
        await b.close()
asyncio.run(main())
