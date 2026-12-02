"""Easier reading: no visible text under 12px on the main screens, shelf-coloured headings at 4.5:1 or better,
and the Larger text switch grows the text, is remembered, and doesn't push anything off a 375px screen."""
import asyncio, os, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
MIN_SIZE = """() => { let min = 99, where = '';
  for (const root of [document.querySelector('main'), document.getElementById('modal'), document.getElementById('bar')]) {
    if (!root) continue;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (!n.textContent.trim() || n.parentElement.closest('svg')) continue;
      const el = n.parentElement, r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (!r.width || cs.visibility === 'hidden' || cs.display === 'none') continue;
      const f = parseFloat(cs.fontSize); if (f < min) { min = f; where = el.className + ': ' + n.textContent.trim().slice(0, 30); }
    } }
  return [min, where]; }"""
CONTRAST = """() => { const lum = c => { const v = c.match(/\\d+/g).slice(0, 3).map(x => x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const paper = lum('rgb(255,248,236)');
  return [...document.querySelectorAll('#modal h4[style]')].map(h => +((paper + 0.05) / (lum(getComputedStyle(h).color) + 0.05)).toFixed(2)); }"""
async def screens(pg, label, ok):
    worst = (99, '')
    await pg.evaluate("() => { const R = MC.rules; R.jumpTo(5); R.S.modal = null; R.save(); }"); await pg.reload(); await pg.wait_for_timeout(400)
    worst = min(worst, tuple(await pg.evaluate(MIN_SIZE)))
    await pg.click('[data-a=open]'); await pg.wait_for_timeout(2600)
    worst = min(worst, tuple(await pg.evaluate(MIN_SIZE)))
    await pg.screenshot(path=f'{OUT}/r-{label}-shop.png')
    ok[f'{label}: nothing off the side'] = await pg.evaluate("() => document.scrollingElement.scrollWidth <= innerWidth + 1")
    await pg.click('[data-a=menu]'); await pg.wait_for_timeout(150)
    worst = min(worst, tuple(await pg.evaluate(MIN_SIZE)))
    await pg.click('#modal [data-a=coll]'); await pg.wait_for_timeout(200)
    worst = min(worst, tuple(await pg.evaluate(MIN_SIZE)))
    ratios = await pg.evaluate(CONTRAST)
    ok[f'{label}: shelf headings 4.5:1 ({min(ratios) if ratios else "none"})'] = bool(ratios) and min(ratios) >= 4.5
    await pg.screenshot(path=f'{OUT}/r-{label}-coll.png')
    await pg.click('#modal [data-a=close]')
    await pg.evaluate("() => { const S = MC.rules.S; S.phase = 'market'; S.modal = null; MC.rules.genMarket(); MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(400)
    worst = min(worst, tuple(await pg.evaluate(MIN_SIZE)))
    ok[f'{label}: smallest text {worst[0]}px ({worst[1]})'] = worst[0] >= 12
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        ok = {}
        await screens(pg, 'standard', ok)
        before = await pg.evaluate("() => parseFloat(getComputedStyle(document.body).fontSize)")
        await pg.click('[data-a=menu]'); await pg.wait_for_timeout(150)
        await pg.click('#modal [data-a=text][data-v=larger]'); await pg.wait_for_timeout(150)
        after = await pg.evaluate("() => parseFloat(getComputedStyle(document.body).fontSize)")
        ok['Larger text grows the text'] = after > before * 1.1
        await pg.screenshot(path=f'{OUT}/r-larger-menu.png')
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(300)
        ok['Larger text remembered'] = await pg.evaluate("() => document.documentElement.classList.contains('bigtext')")
        ok['top bar stays one line'] = await pg.evaluate("() => { const t = document.querySelector('.title'); return t.getBoundingClientRect().height < parseFloat(getComputedStyle(t).fontSize) * 1.3; }")
        await screens(pg, 'larger', ok)
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
