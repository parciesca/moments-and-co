import asyncio, json, sys
from playwright.async_api import async_playwright
import os, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'
OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
SIZES=[(375,560),(375,629),(390,664),(390,750)]
JS="""() => { const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top + scrollY), Math.round(b.bottom + scrollY)]; };
 const cards = [...document.querySelectorAll('.stall .card')].map(e => Math.round(e.getBoundingClientRect().bottom + scrollY));
 return {stage:r('#stage'), talk:r('.talk'), say:r('.talk .say'), row1:cards[0], row2:cards[cards.length-1], bar:Math.round(document.getElementById('bar').getBoundingClientRect().top), vh:innerHeight, doc:document.documentElement.scrollHeight}; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        for w,h in SIZES:
            pg = await b.new_page(viewport={'width':w,'height':h}, device_scale_factor=2)
            await pg.goto(URL); await pg.wait_for_timeout(300)
            await pg.evaluate("() => { const R = MC.rules; R.jumpTo(2); R.S.modal = null; R.save(); }")
            await pg.reload(); await pg.wait_for_timeout(300)
            await pg.click('[data-a=open]'); await pg.wait_for_timeout(1800)
            m = await pg.evaluate(JS)
            print(w,h,json.dumps(m))
            await pg.screenshot(path=f'{OUT}/m-{w}x{h}.png')
            await pg.close()
        await b.close()
asyncio.run(main())
