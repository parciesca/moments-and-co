"""iPhone-like audio rules: audio set up outside a tap stays 'interrupted', and only a tap can wake it.
Checks the game is not silent after the first tap (Gary's bug, Dec 2) and recovers after the phone locks."""
import asyncio, os, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
IPHONE_LIKE = """(() => {
  const Real = window.AudioContext; if (!Real) return;
  const A = window.__ac = {made: 0, madeInTap: [], resumes: 0, sounds: 0, list: []};
  let inTap = false;
  for (const ev of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(ev, () => { inTap = true; setTimeout(() => inTap = false, 0); }, true);
  class IPhoneLike extends Real {
    constructor() { super(); A.made++; A.madeInTap.push(inTap); A.list.push(this); this.__st = 'interrupted'; }
    get state() { return this.__st; }
    resume() { A.resumes++; if (inTap) this.__st = 'running'; return super.resume(); }
    suspend() { this.__st = 'suspended'; return super.suspend(); }
    createOscillator() { if (this.__st === 'running') A.sounds++; return super.createOscillator(); }
  }
  window.AudioContext = IPhoneLike; window.webkitAudioContext = IPhoneLike;
})();"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
        ctx = await b.new_context(viewport={'width':375, 'height':560})
        await ctx.add_init_script(IPHONE_LIKE)
        pg = await ctx.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { MC.rules.S.modal = null; MC.rules.save(); }"); await pg.reload(); await pg.wait_for_timeout(800)
        a = await pg.evaluate("() => window.__ac")
        ok['no audio set up before a tap'] = a['made'] == 0
        await pg.click('[data-a=open]'); await pg.wait_for_timeout(2600)
        a = await pg.evaluate("() => ({made: __ac.made, inTap: __ac.madeInTap[0], state: __ac.list[0] && __ac.list[0].state, sounds: __ac.sounds})")
        ok['first tap sets up and wakes the audio'] = a['made'] == 1 and a['inTap'] and a['state'] == 'running'
        ok['the shop is not silent after the first tap'] = a['sounds'] > 0
        # the phone locks or a call comes in
        await pg.evaluate("() => { __ac.list[0].__st = 'interrupted'; __ac.sounds = 0; }")
        await pg.evaluate("() => MC.Sound.cue('sold')")
        ok['while interrupted, cues wait quietly'] = await pg.evaluate("() => __ac.sounds") == 0
        await pg.mouse.click(10, 300); await pg.wait_for_timeout(100)
        await pg.evaluate("() => MC.Sound.cue('sold')"); await pg.wait_for_timeout(100)
        st = await pg.evaluate("() => ({state: __ac.list[0].state, sounds: __ac.sounds, made: __ac.made})")
        ok['the next tap wakes it again'] = st['state'] == 'running' and st['sounds'] > 0 and st['made'] == 1
        # sound off stays off, even after taps
        await pg.evaluate("() => { MC.Sound.setLevel('off'); __ac.sounds = 0; }")
        await pg.mouse.click(10, 300); await pg.evaluate("() => MC.Sound.cue('sold')"); await pg.wait_for_timeout(100)
        ok['Off stays silent'] = await pg.evaluate("() => __ac.sounds") == 0
        await pg.evaluate("() => MC.Sound.setLevel('soft')")
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
