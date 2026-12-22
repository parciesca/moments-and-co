"""The drawings: every fragment has a picture, every shelf an emblem, every memory its parts, everyone an outfit for their
own time; nothing decorative on the stage catches taps or changes the save; and the rain keeps to its own days."""
import asyncio, os, pathlib, json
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
        r = await pg.evaluate("() => { const F = Object.values(MC.rules.FX); return {n: F.length, bad: F.filter(f => !MC.Pics.keys.includes(MC.Pics.of(f)) || !MC.Pics.inner(MC.Pics.of(f))).map(f => f.id), kinds: new Set(F.map(f => MC.Pics.of(f))).size}; }")
        print('fragments', r); ok['every fragment has a picture'] = r['n'] > 800 and not r['bad'] and r['kinds'] > 80
        ok['no broken numbers in any picture'] = await pg.evaluate("() => { const all = MC.Pics.keys.map(k => MC.Pics.inner(k)).join('') + [1,2,3,4,5,6,7,8,9,10,11,'heirlooms'].map(c => MC.Scene.memoryArt(c, 4)).join(''); return !/NaN|undefined|\\$[A-Za-z]/.test(all); }")
        parts = await pg.evaluate("() => [1,2,3,4,5,6,7,8,9,10,11,'heirlooms'].map(c => { const d = document.createElement('div'); const seen = lit => { d.innerHTML = '<svg>' + MC.Scene.memoryArt(c, lit) + '</svg>'; return [1,2,3,4].map(i => [d.querySelectorAll('.mp' + i).length > 0, [...d.querySelectorAll('.mp' + i)].every(g => g.classList.contains('on') === (lit >= i))]); }; const a = seen(4), n = a.filter(x => x[0]).length; return [n, [0,1,2,3].every(l => seen(l).every(x => x[1]))]; })")
        ok['memories light up part by part'] = all(x == [3, True] for x in parts[:10]) and parts[10] == [4, True] and parts[11] == [3, True]
        wear = await pg.evaluate("() => { const o = []; for (const e of MC.rules.ERAS) for (const rid in e.regulars) { const k = MC.Wear.pick({rid, ch: e.ch, from: e.regulars[rid].from, look: e.regulars[rid].look}); o.push([e.ch, rid, k, !!k]); } return o; }")
        ok['every regular is dressed'] = all(w[3] for w in wear) and len(wear) > 50
        # taps go through everything on the stage, and drawing it changes nothing in the save
        await pg.evaluate("() => { const R = MC.rules; R.jumpTo(9); R.S.modal = null; R.save(); }"); await pg.reload(); await pg.wait_for_timeout(500)
        ok['nothing on the stage is a button by accident'] = await pg.evaluate("() => [...document.querySelectorAll('#wares *, #rain, #sign *, #souv *')].every(e => !e.closest('[data-a]') || e.closest('#keeps'))")
        sv = "() => { const s = JSON.parse(localStorage.getItem('moments-and-co-anim-v1')); return JSON.stringify(s); }"
        a = await pg.evaluate(sv); await pg.wait_for_timeout(1500); ok['watching changes nothing'] = a == await pg.evaluate(sv)
        wet = await pg.evaluate("() => { const R = MC.rules, out = {}; for (let c = 1; c <= 10; c++) { const S = JSON.parse(JSON.stringify(R.S)); R.S.chapter = c; let n = 0; for (let d = 1; d <= 60; d++) { R.S.day = d; MC.Scene.sync(R.S); if (document.querySelectorAll('#rain .drop').length) n++; } out[c] = n; R.S.chapter = S.chapter; R.S.day = S.day; } return out; }")
        print('wet days in 60, by chapter:', wet)
        ok['rain now and then in every chapter, never most days'] = all(2 <= n <= 18 for n in wet.values())
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
