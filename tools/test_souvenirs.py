"""Souvenirs on the shelves (D-66): one object from each memory, for looks only. None at the start; a memory's
souvenir appears once its letter has been read (not while the echoes fly to the frame), and grows in;
the letter and the album say what it left; earlier chapters' souvenirs are simply there; every one after
the finale; they never catch a tap (the memory frame under the Frost Fair card still opens the album);
nothing is added to the save. Close-ups at phone and tablet sizes go to tools/out/."""
import asyncio, os, pathlib, json
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
COUNT = "() => document.querySelectorAll('#souv > g').length"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        ok['every memory names its souvenir'] = await pg.evaluate("() => MC.rules.ERAS.every(e => typeof e.memory.souvenir === 'string' && e.memory.souvenir.length > 5)")
        await pg.evaluate("() => { const R = MC.rules; R.S = R.newGame(); R.startPrep(); R.S.modal = null; R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(400)
        ok['a new shop: no souvenirs'] = await pg.evaluate(COUNT) == 0
        keys_before = await pg.evaluate("() => Object.keys(MC.rules.S).sort().join(',')")

        # Chapter 1's memory, through the screen: the owl's third echo
        await pg.evaluate("""() => { const R = MC.rules, S = R.S;
          const fit = R.LIB.filter(f => R.goalTest(f)).map(f => f.id);
          S.arch.given = fit.slice(0, 2); R.openShop(); const sh = S.shop;
          sh.queue = [{type:'archivist'}, {type:'browser'}]; sh.ci = 0; sh.stall[0] = {id:fit[2], sold:false};
          sh.ci = -1; R.act('next'); S.modal = null; R.save(); }""")
        await pg.reload(); await pg.wait_for_timeout(2400)
        await pg.click('.stall .card >> nth=0'); await pg.wait_for_timeout(150); await pg.click('[data-a=offer]')
        await pg.wait_for_timeout(700)
        ok['while the echoes fly to the frame: not yet'] = await pg.evaluate(COUNT) == 0
        for _ in range(40):
            if await pg.evaluate("() => MC.rules.S.modal === 'memory'"): break
            await pg.wait_for_timeout(250)
        ok['while the letter is open: not yet'] = await pg.evaluate(COUNT) == 0
        await pg.wait_for_timeout(5500)
        note = await pg.locator('#modal .souvnote').inner_text()
        ok['the letter says what it left'] = 'It left something in your shop: a little television, still showing the Moon.' in note
        await pg.screenshot(path=f'{OUT}/sv1-letter.png')
        await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(300)
        ok['after the letter: the television grows in'] = await pg.evaluate("() => document.querySelectorAll('#souv > g').length === 1 && !!document.querySelector('#souv .sv.new')")
        await pg.wait_for_timeout(1300)
        await pg.locator('.stage').screenshot(path=f'{OUT}/sv2-first.png')
        await pg.reload(); await pg.wait_for_timeout(400)
        ok['on the next visit it is simply there'] = await pg.evaluate("() => document.querySelectorAll('#souv > g').length === 1 && !document.querySelector('#souv .sv.new')")
        added = await pg.evaluate(f"() => {{ const before = {json.dumps(keys_before)}.split(','); return Object.keys(MC.rules.S).filter(k => !before.includes(k)); }}")
        ok[f'nothing new in the save {added}'] = not any('souv' in k.lower() for k in added) and 'souv' not in await pg.evaluate("() => localStorage.getItem('moments-and-co-anim-v1')")

        # Chapter 5: the first four memories' souvenirs; the album says what each left
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(5); R.S.modal = null; R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(400)
        ok['Chapter 5: four souvenirs'] = await pg.evaluate(COUNT) == 4
        await pg.click('[data-a=menu]'); await pg.click('#modal [data-a=albumopen]'); await pg.wait_for_timeout(200)
        await pg.click('#modal [data-a=albummem][data-v="2"]'); await pg.wait_for_timeout(200)
        page = await pg.locator('#modal .letter').inner_text()
        ok['album: what the memory left'] = 'It left something in your shop: a little silver plane.' in page
        await pg.click('#modal [data-a=close]')

        # after the finale: all ten
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(10); R.S.arch.done = true; R.seeFinale(); R.S.modal = null; R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(400)
        ok['after the finale: all ten'] = await pg.evaluate(COUNT) == 10
        # the Frost Fair card sits on the memory frame; a tap there still opens the album
        pt = await pg.evaluate("() => { const r = document.querySelectorAll('#souv > g')[4].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }")
        await pg.mouse.click(pt[0], pt[1]); await pg.wait_for_timeout(250)
        ok['souvenirs never catch a tap'] = await pg.evaluate("() => MC.rules.S.modal === 'album'")
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(500)
        await pg.locator('.stage').screenshot(path=f'{OUT}/sv3-all-375.png')
        for W, H in ((390, 750), (820, 1180)):
            pg2 = await b.new_page(viewport={'width':W, 'height':H}, device_scale_factor=2)
            pg2.on('pageerror', lambda e: errs.append(str(e)))
            save = await pg.evaluate("() => localStorage.getItem('moments-and-co-anim-v1')")
            await pg2.goto(URL); await pg2.evaluate("s => localStorage.setItem('moments-and-co-anim-v1', s)", save)
            await pg2.reload(); await pg2.wait_for_timeout(600)
            ok[f'{W}x{H}: all ten drawn'] = await pg2.evaluate(COUNT) == 10
            await pg2.locator('.stage').screenshot(path=f'{OUT}/sv4-all-{W}.png')
            await pg2.close()
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
