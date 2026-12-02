"""The welcome-back note: shown after two or more days away (and only then), says where you are and what the owl
is waiting for, names the keepsakes on the counter, and never appears over another letter or on a new game."""
import asyncio, os, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
KEY = 'moments-and-co-anim-v1'
async def away(pg, days, setup="") :
    await pg.evaluate(f"""() => {{ const s = JSON.parse(localStorage.getItem('{KEY}')); s.lastPlayed = Date.now() - {days} * 864e5; s.modal = null; {setup}
      localStorage.setItem('{KEY}', JSON.stringify(s)); }}""")
    await pg.reload(); await pg.wait_for_timeout(350)
    return await pg.evaluate("() => MC.rules.S.modal")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        ok['new game: the intro, not a welcome'] = await pg.evaluate("() => MC.rules.S.modal") == 'intro'
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(4); R.S.modal = null; R.S.arch.given = ['x']; R.save(); }"); await pg.reload(); await pg.wait_for_timeout(300)
        ok['one day away: nothing'] = await away(pg, 1) is None
        ok['three days away: welcome'] = await away(pg, 3) == 'welcome'
        text = await pg.locator('#modal .letter').inner_text()
        ok['says the chapter and the owl\'s count'] = 'Chapter 4' in text and '1 of 3' in text
        perks = await pg.evaluate("() => { const P = MC.rules.PERKS(); return MC.rules.S.perks.filter(p => MC.rules.has(p)).map(p => P[p].name); }")
        ok['names the keepsakes on the counter'] = all(n in text for n in perks) and len(perks) > 0
        ok['no day count'] = 'days' not in text.lower()
        await pg.screenshot(path=f'{OUT}/w1-welcome.png')
        await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(150)
        await pg.reload(); await pg.wait_for_timeout(300)
        ok['right after: nothing'] = await pg.evaluate("() => MC.rules.S.modal") is None
        ok['another letter open: no welcome on top'] = await away(pg, 5, "s.modal = 'menu';") == 'menu'
        ok['memory back: says the window is ready'] = await away(pg, 4, "s.arch.done = true;") == 'welcome' and 'next era' in await pg.locator('#modal .letter').inner_text()
        await pg.click('#modal [data-a=close]')
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
