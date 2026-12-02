"""Shoppers who come back (D-65): a sale to a shopper is remembered; a day or so later they pop in first thing
to say what the echo meant (their wish's own line if it came true); nothing changes hands; each sale returns
once; old sales and neighbors from a past street don't come back; the collection keeps their words;
older saves and save codes load; the visit fits a small phone, with Larger text too."""
import asyncio, os, pathlib, json
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
KEY = 'moments-and-co-anim-v1'

# Open the shop on a fresh day with a shopper whose request (and, if possible, wish) fits the first ware.
SALE_SETUP = """() => { const R = MC.rules, S = R.S;
  R.openShop(); const sh = S.shop;
  sh.queue = [{type:'seeker'}, {type:'browser'}, {type:'browser'}]; sh.ci = 0;
  const i = sh.stall.findIndex(w => MC.HINTS.some(h => h.deck ? h.deck === R.FX[w.id].deck : R.FX[w.id].tags.includes(h.tag)));
  const k = i < 0 ? 0 : i, f = R.FX[sh.stall[k].id], c = sh.cur;
  Object.assign(c, {type:'seeker', done:false, spec:{k:'deck', v:f.deck}, hint:MC.HINTS.findIndex(h => h.deck ? h.deck === f.deck : f.tags.includes(h.tag)), name:'Wen', from:'a quilter from 1930s Kansas', local:false});
  c.line = R.speech(c); S.modal = null; R.save(); return k; }"""
NEW_DAY = """() => { const R = MC.rules, S = R.S; S.day++; R.startPrep(); R.openShop(); S.modal = null; R.save();
  const c = S.shop.cur; return {type:c.type, name:c.name, from:c.from, echo:c.echo, line:c.line, ci:S.shop.ci, qlen:S.shop.queue.length}; }"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':375, 'height':560}, device_scale_factor=2)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok = {}
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { const R = MC.rules; R.S = R.newGame(); R.S.day = 2; R.startPrep(); R.S.modal = null; R.save(); }")
        ok['every wish has a return line'] = await pg.evaluate("() => MC.HINTS.every(h => typeof h.back === 'string' && h.back.length > 20)")

        # 1. a real sale through the screen is remembered, with the wish that came true
        k = await pg.evaluate(SALE_SETUP)
        await pg.reload(); await pg.wait_for_timeout(500)
        await pg.click(f'.stall .card >> nth={k}'); await pg.wait_for_timeout(150); await pg.click('[data-a=offer]'); await pg.wait_for_timeout(600)
        rec = await pg.evaluate("() => MC.rules.S.backlog.slice()")
        sold_id = await pg.evaluate(f"() => MC.rules.S.shop.stall[{k}].id")
        ok['a sale is remembered (who, what, the wish)'] = len(rec) == 1 and rec[0]['n'] == 'Wen' and rec[0]['id'] == sold_id and rec[0]['h'] >= 0 and 'skin' in rec[0]['l']

        # 2. the next day they come back first thing, and the first ever return is certain
        v = await pg.evaluate(NEW_DAY)
        ok['next day: they come back, first in line, on top of the day'] = v['type'] == 'back' and v['name'] == 'Wen' and v['ci'] == 0 and v['echo'] == sold_id
        wish_back = await pg.evaluate(f"() => MC.HINTS[{rec[0]['h']}].back")
        ok['they say their wish\'s own return line, and "yesterday"'] = v['line'] == f"Hello again! You found me this echo yesterday. {wish_back}"
        await pg.reload(); await pg.wait_for_timeout(2200)
        talk = await pg.locator('.talk').inner_text()
        echo_name = await pg.evaluate(f"() => MC.rules.FX['{sold_id}'].name")
        ok['on screen: name, badge, the echo they bought'] = 'Wen' in talk and 'Back to say thanks' in talk and echo_name in talk
        ok['the bar: only "Lovely to hear"'] = await pg.locator('#bar [data-a=hearback]').count() == 1 and await pg.locator('#bar [data-a=offer]').count() == 0
        await pg.screenshot(path=f'{OUT}/r1-back-375.png')
        await pg.click('.stall .card >> nth=0'); await pg.wait_for_timeout(150)
        ok['tapping a ware only shows its story'] = await pg.evaluate("() => MC.rules.S.shop.cur.sel === null")
        hours = await pg.evaluate("() => MC.rules.S.hours")
        await pg.click('[data-a=hearback]'); await pg.wait_for_timeout(900)
        st = await pg.evaluate("() => { const S = MC.rules.S, c = S.shop.cur; return {done:c.done, msg:c.msg, hours:S.hours, backlog:S.backlog.length, heardN:S.heardN}; }")
        byes = await pg.evaluate("() => MC.BACK.bye")
        ok['"Lovely to hear": a goodbye, then Next; no hours change'] = st['done'] and st['msg'] in byes and st['hours'] == hours and await pg.locator('#bar [data-a=next]').count() == 1
        ok['each sale comes back once'] = st['backlog'] == 0 and st['heardN'] == 1
        await pg.screenshot(path=f'{OUT}/r2-bye-375.png')

        # 3. without a wish: one of the general lines; "the other day" after two days
        v = await pg.evaluate("""() => { const R = MC.rules, S = R.S, f = R.FX[S.shop.stall[1].id];
          S.backlog = [{d:S.day - 1, ch:S.chapter, n:'Kofi', f:'a sailor from 1600s Amsterdam', l:{skin:'#9a6644', coat:'#3d6b4f', hair:'#2b1d16', hairStyle:'short', hat:'cap', hatColor:'#333', acc:'none', scarf:'#c0504a'}, id:f.id, h:-1, loc:false}];
          S.heardN = 0; S.phase = 'closed'; S.day++; R.startPrep(); R.openShop(); const c = S.shop.cur; return {type:c.type, line:c.line}; }""")
        anys = await pg.evaluate("() => MC.BACK.any")
        ok['no wish: a general line, "the other day"'] = v['type'] == 'back' and v['line'].startswith('Hello again! You found me this echo the other day. ') and v['line'].split('the other day. ')[1] in anys

        # 4. too old, or a neighbor from a street that's gone: they don't come back
        v = await pg.evaluate("""() => { const R = MC.rules, S = R.S, id = S.shop.stall[0].id, L = {skin:'#f3d2b3', coat:'#333', hair:'#222', hairStyle:'bob', hat:'none', hatColor:'#333', acc:'none', scarf:'#333'};
          S.heardN = 1; let seen = 0;
          for (let t = 0; t < 40; t++) {
            S.backlog = [{d:S.day - 4, ch:S.chapter, n:'Old', f:'x', l:L, id, h:-1, loc:false}, {d:S.day - 1, ch:S.chapter - 1, n:'Nb', f:'a baker from just down the street, 1955', l:L, id, h:-1, loc:true}];
            const q = R.buildQueue ? R.buildQueue().queue : null; if (q && q[0].type === 'back') seen++; }
          return seen; }""")
        ok['old sales and past neighbors stay away'] = v == 0
        rate = await pg.evaluate("""() => { const R = MC.rules, S = R.S, id = S.shop.stall[0].id, L = {skin:'#f3d2b3', coat:'#333', hair:'#222', hairStyle:'bob', hat:'none', hatColor:'#333', acc:'none', scarf:'#333'};
          S.heardN = 5; let seen = 0;
          for (let t = 0; t < 400; t++) { S.backlog = [{d:S.day - 2, ch:S.chapter, n:'A', f:'x', l:L, id, h:-1, loc:false}]; if (R.buildQueue().queue[0].type === 'back') seen++; }
          return seen / 400; }""")
        ok[f'after the first, now and then ({rate:.0%} of eligible days)'] = 0.3 < rate < 0.5

        # 5. the collection keeps their words
        heard_id = await pg.evaluate("() => Object.keys(MC.rules.S.heard)[0]")
        await pg.evaluate("() => { const R = MC.rules, S = R.S; S.backlog = []; S.phase = 'closed'; S.day++; R.startPrep(); S.modal = null; R.save(); }")
        await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('#bar [data-a=coll]'); await pg.wait_for_timeout(200)
        await pg.locator(f'#modal [data-a=cstory][data-v="{heard_id}"]').scroll_into_view_if_needed()
        await pg.click(f'#modal [data-a=cstory][data-v="{heard_id}"]'); await pg.wait_for_timeout(200)
        story = await pg.locator('#modal .cstory').inner_text()
        ok['collection: their words, and who said them'] = 'came back to tell you' in story and ('Wen' in story or 'Kofi' in story)
        await pg.locator('#modal .cstory').scroll_into_view_if_needed(); await pg.screenshot(path=f'{OUT}/r3-collection-375.png')
        await pg.click('#modal [data-a=close]')

        # 6. save codes carry it; an older save without it loads
        back = await pg.evaluate("""async () => { const R = MC.rules, code = await R.makeCode(), r = await R.readCode(code);
          return r.ok && JSON.stringify(r.state.heard) === JSON.stringify(R.S.heard) && r.state.heardN === R.S.heardN; }""")
        ok['save codes carry it'] = back
        await pg.evaluate(f"() => {{ const s = JSON.parse(localStorage.getItem('{KEY}')); delete s.backlog; delete s.heard; delete s.heardN; s.modal = null; localStorage.setItem('{KEY}', JSON.stringify(s)); }}")
        await pg.reload(); await pg.wait_for_timeout(400)
        ok['older save: loads with empty defaults'] = await pg.evaluate("() => { const S = MC.rules.S; return Array.isArray(S.backlog) && S.backlog.length === 0 && typeof S.heard === 'object' && S.heardN === 0; }")

        # 7. the visit on a taller phone, and with Larger text
        for W, H in ((390, 750),):
            pg2 = await b.new_page(viewport={'width':W, 'height':H}, device_scale_factor=2)
            pg2.on('pageerror', lambda e: errs.append(str(e)))
            await pg2.goto(URL); await pg2.wait_for_timeout(300)
            await pg2.evaluate("""() => { const R = MC.rules, S = R.S; S.backlog = [{d:S.day - 1, ch:S.chapter, n:'Fumiko', f:'an astronomer from 1600s Prague', l:{skin:'#e0b48f', coat:'#5b5f97', hair:'#2b1d16', hairStyle:'long', hat:'none', hatColor:'#333', acc:'glasses', scarf:'#333'}, id:R.ownedAll()[0], h:1, loc:false}];
              S.heardN = 0; S.day++; R.startPrep(); R.openShop(); S.modal = null; R.save(); }""")
            await pg2.reload(); await pg2.wait_for_timeout(2400)
            await pg2.screenshot(path=f'{OUT}/r4-back-{W}.png')
            await pg2.evaluate("() => document.documentElement.classList.add('bigtext')"); await pg2.wait_for_timeout(150)
            ok['larger text: nothing off the side'] = await pg2.evaluate("() => document.documentElement.scrollWidth <= innerWidth + 1")
            await pg2.close()
        for k2, v2 in ok.items(): print('PASS' if v2 else 'FAIL', k2)
        print('errors', errs)
        await b.close()
asyncio.run(main())
