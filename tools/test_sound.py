"""Renders every sound cue offline and measures it (peak, loudness, length, broken samples), then checks
the menu's Sound setting and the sampler in the test tools."""
import asyncio, os, pathlib, json
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        stats = await pg.evaluate("async () => { const o = {}; for (const k of Object.keys(MC.Sound.CUES)) o[k] = await MC.Sound.measure(k); return o; }")
        print(f"{'cue':11} {'peak':>6} {'rms':>7} {'secs':>5}")
        for k, v in stats.items(): print(f"{k:11} {v['peak']:6.3f} {v['rms']:7.4f} {v['length']:5.2f}" + ('  BROKEN' if v['bad'] else ''))
        ok = {}
        ok['every cue renders'] = all(v['bad'] == 0 and v['peak'] > 0.01 for v in stats.values())
        ok['nothing too loud'] = all(v['peak'] <= 0.6 for v in stats.values())
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(300)
        ok['default is soft'] = await pg.evaluate("() => MC.Sound.level") == 'soft'
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(150)
        await pg.screenshot(path=f'{OUT}/s1-menu-sound.png')
        await pg.click('#modal [data-a=sound][data-v=normal]'); await pg.wait_for_timeout(150)
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(300)
        ok['setting remembered'] = await pg.evaluate("() => MC.Sound.level") == 'normal'
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(150)
        ok['no sampler for players'] = await pg.locator('#modal [data-a=hear]').count() == 0
        for _ in range(5): await pg.click('#modal .letter h3'); await pg.wait_for_timeout(60)
        n = await pg.locator('#modal [data-a=hear]').count()
        ok['sampler in test tools'] = n == len(stats)
        for k in ['bell', 'sold', 'memory', 'haggle']: await pg.click(f'#modal [data-a=hear][data-v={k}]'); await pg.wait_for_timeout(80)
        await pg.locator('.sampler').first.scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/s2-sampler.png')
        await pg.click('#modal [data-a=sound][data-v=off]'); await pg.wait_for_timeout(100)
        ok['off works'] = await pg.evaluate("() => MC.Sound.level") == 'off'
        await pg.click('#modal [data-a=sound][data-v=soft]')
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
