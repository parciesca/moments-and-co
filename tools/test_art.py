"""Close-up screenshots of a chapter's art at phone size: the street by day and night, every regular's habit,
Marlowe, a few shoppers' hats, and the memory picture. Usage: python3 test_art.py CH [W H]"""
import asyncio, os, pathlib, sys
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
CH = int(sys.argv[1]); W, H = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (375, 560)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':W, 'height':H}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate(f"() => {{ MC.rules.jumpTo({CH}); MC.rules.S.modal = null; MC.rules.save(); }}")
        await pg.reload(); await pg.wait_for_timeout(2500)
        stage = pg.locator('#stage')
        await stage.screenshot(path=f'{OUT}/a{CH}-morning.png')
        await pg.screenshot(path=f'{OUT}/a{CH}-prep-top.png')
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(1500)
        rids = await pg.evaluate("() => Object.keys(MC.rules.REGS())")
        for who in rids + ['trader', 'seeker', 'seeker', 'browser']:
            await pg.evaluate("""(who) => { const R = MC.rules, S = R.S, sh = S.shop; sh.cur.done = true;
              if (sh.ci >= sh.queue.length - 2) sh.queue.push({type:'browser'}, {type:'browser'});
              sh.queue[sh.ci + 1] = who === 'trader' || who === 'seeker' || who === 'browser' ? {type:who} : {type:'regular', rid:who};
              if (S.regs[who] != null) S.regs[who] = 0; if (!R.avail().length) sh.stall.forEach(w => w.sold = false); MC.UI.render(); }""", who)
            await pg.click('[data-a=next]'); await pg.evaluate("() => scrollTo(0, 0)")
            await pg.wait_for_timeout(3900 if who in rids else 1700)
            await pg.evaluate("() => scrollTo(0, 0)")
            await stage.screenshot(path=f'{OUT}/a{CH}-{who}.png')
            if who in rids:
                await pg.wait_for_timeout(700); await stage.screenshot(path=f'{OUT}/a{CH}-{who}-b.png')
        await pg.evaluate("() => { const S = MC.rules.S; MC.Scene.sync(Object.assign({}, S, {phase:'closed'})); }")
        await pg.wait_for_timeout(1200); await stage.screenshot(path=f'{OUT}/a{CH}-dusk.png')
        await pg.evaluate("() => { const S = MC.rules.S; S.arch.given = ['x', 'y', 'z']; MC.Scene.sync(Object.assign({}, S, {phase:'market'})); }")
        await pg.wait_for_timeout(2500); await stage.screenshot(path=f'{OUT}/a{CH}-night.png')
        await pg.evaluate("() => { MC.rules.S.modal = 'memory'; MC.UI.render(); }")
        await pg.wait_for_timeout(5200); await pg.locator('#modal .letter').screenshot(path=f'{OUT}/a{CH}-memory.png')
        print('errors', errs)
        await b.close()
asyncio.run(main())
