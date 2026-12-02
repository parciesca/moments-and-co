import asyncio
from playwright.async_api import async_playwright
import os, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'
OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
FIT = """() => { const R = MC.rules, S = R.S, c = S.shop.cur; if (!c.spec) return -1; const req = R.buildReq(c.spec);
  const w = R.avail().find(x => req.test(R.FX[x.id])); return w ? w.i : -1; }"""
# usage: python3 test_chapters.py [chapters, e.g. 5 or 1,2,3] [width height]
CHS = [int(x) for x in sys.argv[1].split(',')] if len(sys.argv) > 1 else None
W, H = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (390, 844)
async def run(b, ch):
    pg = await b.new_page(viewport={'width':W,'height':H}, device_scale_factor=2)
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
    await pg.goto(URL); await pg.wait_for_timeout(400)
    await pg.evaluate(f"() => {{ MC.rules.jumpTo({ch}); MC.rules.S.arch.given = []; MC.rules.save(); }}")
    await pg.reload(); await pg.wait_for_timeout(700)
    if ch > 1: await pg.screenshot(path=f'{OUT}/e{ch}-1-letter.png'); await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(300)
    else: await pg.click('#modal [data-a=close]') if await pg.query_selector('#modal [data-a=close]') else None
    await pg.screenshot(path=f'{OUT}/e{ch}-2-prep.png')
    # two echoes already given, so this day's Archivist visit wakes the memory
    await pg.evaluate("""() => { const R = MC.rules, S = R.S, g = R.ERA().goal; S.arch.given = R.LIB.filter(f => R.goalTest(f)).slice(0, 2).map(f => f.id); R.save(); }""")
    await pg.click('[data-a=open]'); await pg.wait_for_timeout(1900)
    # the owl comes second, so a small stall can't sell out before she arrives
    await pg.evaluate("() => { const sh = MC.rules.S.shop; sh.queue = sh.queue.map((q, i) => q.type === 'archivist' ? {type:'seeker'} : q); sh.queue[1] = {type:'archivist'}; }")
    await pg.screenshot(path=f'{OUT}/e{ch}-3-shop.png')
    habits = 0
    for step in range(40):
        info = await pg.evaluate("() => { const S = MC.rules.S; return S.phase === 'shop' ? {t:S.shop.cur.type, done:S.shop.cur.done, rid:S.shop.cur.rid||''} : {phase:S.phase}; }")
        if 'phase' in info: break
        if not info['done']:
            if info['t'] in ('regular','trader') and habits < 4:
                await pg.wait_for_timeout(3000); await pg.screenshot(path=f"{OUT}/e{ch}-4-{info['t']}-{info['rid'] or 'marlowe'}.png"); habits += 1
            if info['t'] == 'archivist':
                await pg.evaluate("""() => { const R = MC.rules, S = R.S, req = R.buildReq(S.shop.cur.spec);
                  if (!R.avail().some(x => req.test(R.FX[x.id]))) { const f = R.LIB.find(f => req.test(f)); S.shop.stall[0] = {id:f.id, sold:false}; } }""")
                await pg.wait_for_timeout(1500)
            if info['t'] == 'browser': await pg.click('[data-a=ring]'); await pg.wait_for_timeout(300)
            elif info['t'] == 'trader': await pg.click('[data-a=decline]'); await pg.wait_for_timeout(300)
            elif info['t'] == 'back': await pg.click('[data-a=hearback]'); await pg.wait_for_timeout(300)
            else:
                i = await pg.evaluate(FIT)
                if i < 0: await pg.click('[data-a=decline]'); await pg.wait_for_timeout(300)
                else:
                    await pg.click(f'.stall .card >> nth={i}'); await pg.wait_for_timeout(200); await pg.click('[data-a=offer]')
                    if info['t'] == 'archivist':
                        await pg.wait_for_timeout(2600); await pg.wait_for_timeout(4800)
                        await pg.screenshot(path=f'{OUT}/e{ch}-5-memory.png')
                        if await pg.locator('#modal [data-a=finale]').count():
                            # the last chapter: the owl's last ask, the first market, then decide later
                            await pg.click('#modal [data-a=finale]'); await pg.wait_for_timeout(300)
                            await pg.click('#modal [data-a=uruk]'); await pg.wait_for_timeout(1500)
                            await pg.click('#modal [data-a=choice]'); await pg.wait_for_timeout(300)
                            await pg.click('#modal [data-a=later]'); await pg.wait_for_timeout(300)
                        else: await pg.click('#modal [data-a=close]'); await pg.wait_for_timeout(300)
                    else: await pg.wait_for_timeout(600)
        await pg.click('[data-a=next]'); await pg.wait_for_timeout(1500)
    await pg.click('#modal [data-a=market]'); await pg.wait_for_timeout(1500)
    await pg.screenshot(path=f'{OUT}/e{ch}-6-market.png', full_page=True)
    await pg.click('[data-a=morning]'); await pg.wait_for_timeout(900)
    await pg.screenshot(path=f'{OUT}/e{ch}-7-nextmorning.png')
    st = await pg.evaluate("() => { const S = MC.rules.S; return {ch:S.chapter, day:S.day, given:S.arch.given.length, done:S.arch.done, perks:S.perks, onward:!!document.querySelector('[data-a=onward]'), endless:MC.rules.endlessOn()}; }")
    print(ch, st, 'errors', errs)
    await pg.close()
async def count_chapters(b):
    pg = await b.new_page(); await pg.goto(URL); n = await pg.evaluate("() => MC.rules.ERAS.length"); await pg.close(); return n
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        n = await count_chapters(b)
        for ch in (CHS or range(1, n + 1)): await run(b, ch)
        await b.close()
asyncio.run(main())
