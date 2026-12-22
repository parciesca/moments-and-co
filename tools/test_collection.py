"""Stories in the collection: tapping a fragment's name opens its story and Read more link in place,
the list keeps its scroll position, and Archive (inside the story, asked twice) works without jumping."""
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
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(4); R.S.modal = null; R.save(); }"); await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('[data-a=menu]'); await pg.click('#modal [data-a=coll]'); await pg.wait_for_timeout(250)
        names = pg.locator('#modal [data-a=cstory]')
        n = await names.count()
        target = names.nth(n * 2 // 3)
        fid = await target.get_attribute('data-v')
        await pg.evaluate(f"() => {{ MC.rules.S.soldCount['{fid}'] = 3; }}")
        await target.scroll_into_view_if_needed(); await pg.wait_for_timeout(100)
        y0 = (await target.bounding_box())['y']; s0 = await pg.evaluate("() => document.querySelector('#modal .letter').scrollTop")
        await target.click(); await pg.wait_for_timeout(200)
        t2 = pg.locator(f'#modal [data-a=cstory][data-v="{fid}"]')
        y1 = (await t2.bounding_box())['y']; s1 = await pg.evaluate("() => document.querySelector('#modal .letter').scrollTop")
        ok['list keeps its place'] = abs(y1 - y0) < 2 and s0 > 100 and abs(s1 - s0) < 2
        story = await pg.locator('#modal .cstory').inner_text()
        blurb = await pg.evaluate(f"() => MC.rules.FX['{fid}'].blurb")
        ok['story shows the blurb'] = blurb[:40].replace("'", '\u2019') in story.replace("'", '\u2019')
        ok['sold count shown'] = '3 times' in story
        href = await pg.locator('#modal .cstory a.more').get_attribute('href') if await pg.locator('#modal .cstory a.more').count() else ''
        ok['Read more links to Wikipedia'] = href.startswith('https://en.wikipedia.org/wiki/')
        ok['marked expanded'] = await t2.get_attribute('aria-expanded') == 'true'
        await pg.screenshot(path=f'{OUT}/c1-story.png')
        await t2.click(); await pg.wait_for_timeout(150)
        ok['tap again closes'] = await pg.locator('#modal .cstory').count() == 0
        # Archive lives inside an opened story and asks once before it does anything
        ok['no Archive button in the list'] = await pg.locator('#modal [data-a=arch]').count() == 0
        row = pg.locator('#modal [data-a=cstory]').nth(n // 2); rid = await row.get_attribute('data-v')
        await row.scroll_into_view_if_needed(); await row.click(); await pg.wait_for_timeout(200)
        arch = pg.locator('#modal [data-a=arch]')
        await arch.scroll_into_view_if_needed(); await pg.wait_for_timeout(80)
        sa = await pg.evaluate("() => document.querySelector('#modal .letter').scrollTop")
        before = await pg.evaluate("() => MC.rules.ownedAll().length")
        await arch.click(); await pg.wait_for_timeout(200)
        ok['first tap only asks'] = await pg.evaluate("() => MC.rules.ownedAll().length") == before and 'Yes' in await arch.inner_text()
        await arch.click(); await pg.wait_for_timeout(200)
        sb = await pg.evaluate("() => document.querySelector('#modal .letter').scrollTop")
        ok['Archive works and keeps the place'] = await pg.evaluate("() => MC.rules.ownedAll().length") == before - 1 and not await pg.evaluate(f"() => MC.rules.ownedAll().includes('{rid}')") and abs(sb - sa) < 60 and sa > 100
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
