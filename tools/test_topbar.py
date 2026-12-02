"""The top bar keeps the title on one line and nothing spills over, from small phones to tablets, with big hour counts."""
import asyncio, os, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        bad = []
        for w in (320, 375, 390, 820):
            pg = await b.new_page(viewport={'width':w, 'height':700}, device_scale_factor=2)
            await pg.goto(URL); await pg.wait_for_timeout(300)
            for hours in (9, 120, 1250, 12500):
                for endless in (False, True):
                    m = await pg.evaluate(f"""() => {{ const R = MC.rules; R.S.modal = null; R.S.hours = {hours}; R.S.endless = {str(endless).lower()};
                      if (R.S.endless && !R.endlessOn()) R.S.endless = false; MC.ui && MC.ui.render ? MC.ui.render() : document.querySelector('[data-a=menu]').click();
                      return 0; }}""")
                    await pg.evaluate("() => { const S = MC.rules.S; S.modal = null; MC.rules.save(); }")
                    await pg.reload(); await pg.wait_for_timeout(250)
                    await pg.evaluate(f"() => {{ MC.rules.S.hours = {hours}; MC.rules.save(); }}"); await pg.reload(); await pg.wait_for_timeout(250)
                    r = await pg.evaluate("""() => { const t = document.querySelector('.title'), top = document.getElementById('top');
                      const lh = parseFloat(getComputedStyle(t).fontSize) * 1.3;
                      return {oneLine: t.getBoundingClientRect().height < lh, fits: top.scrollWidth <= top.clientWidth + 1,
                              menuIn: document.querySelector('[data-a=menu]').getBoundingClientRect().right <= innerWidth}; }""")
                    if not all(r.values()): bad.append((w, hours, endless, r))
            await pg.screenshot(path=f'{OUT}/top-{w}.png', clip={'x':0, 'y':0, 'width':w, 'height':70})
            await pg.close()
        print('PASS top bar' if not bad else f'FAIL {bad}')
        await b.close()
asyncio.run(main())
