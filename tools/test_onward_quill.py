import asyncio
from playwright.async_api import async_playwright
import os, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'
OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':390,'height':844}, device_scale_factor=2)
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(400)
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(1); R.S.arch.done = true; R.S.perks = ['peek']; R.S.arch.given = ['S10','L12','W08']; R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(600)
        await pg.screenshot(path=f'{OUT}/f1-onward.png')
        await pg.click('[data-a=onward]'); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=f'{OUT}/f2-ch2-letter.png')
        ch = await pg.evaluate("() => MC.rules.S.chapter")
        await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(300)
        # the Quill
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(4); R.S.perks.push('quill'); R.S.equipped = ['quill']; R.S.modal = null; R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(500)
        await pg.click('[data-a=quillpick]'); await pg.wait_for_timeout(300)
        await pg.click('#modal [data-a=quill] >> nth=3'); await pg.wait_for_timeout(300)
        chosen = await pg.evaluate("() => MC.rules.S.quill")
        await pg.screenshot(path=f'{OUT}/f3-quill.png', full_page=True)
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(500)
        onstall = await pg.evaluate("() => MC.rules.S.shop.stall.map(w => w.id).includes(MC.rules.S.quill)")
        n = await pg.evaluate("() => [MC.rules.S.shop.stall.length, MC.rules.S.slots]")
        await pg.evaluate("() => { MC.rules.S.phase='market'; MC.rules.genMarket(); MC.rules.S.hours = 100; }")
        await pg.click('[data-a=menu]'); await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{OUT}/f4-market-eras.png', full_page=True)
        print('chapter after onward', ch, 'quill', chosen, 'on stall', onstall, 'stall/slots', n, 'errors', errs)
        await b.close()
asyncio.run(main())
