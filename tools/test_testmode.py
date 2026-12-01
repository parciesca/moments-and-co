"""Test tools are hidden from players: five taps on the menu title show or hide them; ?test also turns them on."""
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
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(300)
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(150)
        ok['hidden by default'] = await pg.locator('#modal [data-a=jump]').count() == 0
        ok['welcome, not test'] = 'test' not in (await pg.locator('#modal .letter').inner_text()).lower()
        await pg.screenshot(path=f'{OUT}/t1-menu.png')
        for _ in range(5): await pg.click('#modal .letter h3'); await pg.wait_for_timeout(60)
        ok['five taps show them'] = await pg.locator('#modal [data-a=jump]').count() == 10
        await pg.locator('.testtools').scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/t2-tools.png')
        await pg.click('#modal [data-a=jump][data-v="3"]'); await pg.wait_for_timeout(100)
        ok['jump still asks first'] = await pg.evaluate("() => MC.rules.S.chapter") == 1
        await pg.click('#modal [data-a=jump][data-v="3"]'); await pg.wait_for_timeout(300)
        ok['jump works'] = await pg.evaluate("() => MC.rules.S.chapter") == 3
        await pg.reload(); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(300)
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(150)
        ok['remembered on this device'] = await pg.locator('#modal [data-a=jump]').count() == 10
        await pg.click('#modal [data-a=testoff]'); await pg.wait_for_timeout(150)
        ok['hide button'] = await pg.locator('#modal [data-a=jump]').count() == 0
        await pg.goto(URL + '?test'); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(300)
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(150)
        ok['?test turns them on'] = await pg.locator('#modal [data-a=jump]').count() == 10
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
