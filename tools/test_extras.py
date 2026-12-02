"""A few quiet extras (D-67): two days in the year change the calendar (and one brings a greeting); two neighbors
visit once each and come back with their own line; rarer browsing lines and history puns only from shoppers who'd
get them; two planted wishes that come true with their own echoes; wishes already in saves keep their place;
older saves and save codes load."""
import asyncio, os, pathlib, datetime, json
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
OUT = pathlib.Path(__file__).resolve().parent / 'out'; OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
KEY = 'moments-and-co-anim-v1'
YEAR = "(c => { const m = /(\\d+)s( BCE)?/.exec(c.from || ''); return c.local ? MC.rules.ERAS[MC.rules.S.chapter - 1].local.year : m ? (m[2] ? -m[1] : +m[1]) : null; })"
# Serve one shopper the way a player could: browsers ring up, returners hear back, seekers get a fitting ware or a no.
SERVE = """c => { const R = MC.rules;
  if (c.type === 'back') R.act('hearback'); else if (c.type === 'browser') R.act('ring'); else if (c.type === 'trader') R.act('decline');
  else { const q = R.buildReq(c.spec), h = c.hint >= 0 ? MC.HINTS[c.hint] : null, fits = x => q.test(R.FX[x.id]),
    wish = x => h && (h.ids ? h.ids.includes(x.id) : h.deck ? R.FX[x.id].deck === h.deck : R.FX[x.id].tags.includes(h.tag)),
    w = R.avail().find(x => fits(x) && wish(x)) || R.avail().find(fits);
    if (w) { R.act('sel', w.i); R.act('offer'); } else R.act('decline'); } }"""

async def day_page(b, when):
    ctx = await b.new_context(viewport={'width':375, 'height':560}, device_scale_factor=2)
    pg = await ctx.new_page(); await pg.clock.set_fixed_time(when)
    return ctx, pg

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=['--no-sandbox'])
        ok = {}; errs = []

        # 1. the calendar on two days of the year, and every other day
        for tag, when, mon, day, thing in (('a', datetime.datetime(2027, 1, 27, 10), 'JAN', '27', 'cake'), ('b', datetime.datetime(2027, 5, 4, 10), 'MAY', '4', 'flowers'), ('c', datetime.datetime(2027, 3, 3, 10), 'JUNE', '12', None)):
            ctx, pg = await day_page(b, when); pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.wait_for_timeout(300)
            await pg.evaluate("() => { const R = MC.rules; R.S = R.newGame(); R.S.day = 2; R.startPrep(); R.openShop(); R.S.modal = null; R.save(); }")
            await pg.reload(); await pg.wait_for_timeout(600)
            cal = await pg.evaluate("() => [document.getElementById('calMon').textContent, document.getElementById('calDay').textContent, document.getElementById('treat').childElementCount]")
            ok[f'calendar {mon} {day}'] = cal[0] == mon and cal[1] == day and (cal[2] > 0) == bool(thing)
            first = await pg.evaluate(f"() => {{ const R = MC.rules, serve = {SERVE}; for (let i = 0; i < 14; i++) {{ const c = R.S.shop.cur; if (c.type !== 'archivist') return c.line; serve(c); R.act('next'); }} return ''; }}")
            hello = first.startswith('Happy birthday! A little bird told me.')
            if hello != (mon == 'JAN'): print('   first shopper said:', first[:140])
            ok[f'calendar {mon} {day}: the first visitor' + (' says happy birthday' if mon == 'JAN' else ' says nothing special')] = hello == (mon == 'JAN')
            if thing: await pg.locator('.stage').screenshot(path=f'{OUT}/x-{tag}.png')
            await ctx.close()

        ctx, pg = await day_page(b, datetime.datetime(2027, 3, 3, 10)); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        ok['wishes already in saves keep their place'] = await pg.evaluate("() => MC.HINTS.length === 21 && MC.HINTS[16].tag === 'trade' && MC.HINTS[18].tag === 'book' && !!MC.HINTS[19].ids && !!MC.HINTS[20].ids")
        ok['every wish and neighbor has a return line'] = await pg.evaluate("() => MC.HINTS.every(h => h.back) && Object.values(MC.SECRETS.guests).every(g => g.back && g.wish && g.thanks)")

        # 2. the two neighbors: once each, from day 3, a couple of days apart, and back the next day with their own words
        log = await pg.evaluate(f"""() => {{ const R = MC.rules, serve = {SERVE}; R.S = R.newGame(); R.startPrep(); const out = [];
          for (let d = 0; d < 14; d++) {{ R.openShop();
            for (let g = 0; g < 80 && R.S.phase === 'shop'; g++) {{ const c = R.S.shop.cur;
              if (!c.done) {{ if (c.guest) out.push({{day:R.S.day, k:c.guest, name:c.name, line:c.line}}); const was = c.type; serve(c);
                if (c.guest) out.push({{day:R.S.day, k:c.guest, msg:c.msg, sold:c.sold != null}}); if (was === 'back' && c.bs) out.push({{day:R.S.day, back:c.bs, line:c.line}}); }}
              R.act('next'); }}
            R.S.day++; R.startPrep(); }}
          return {{out, guests:R.S.guests}}; }}""")
        arr = [e for e in log['out'] if 'line' in e and 'k' in e]
        ok['Kayla first, from day 3; Davy two or more days later; once each'] = [e['k'] for e in arr] == ['kayla', 'davy'] and arr[0]['day'] >= 3 and arr[1]['day'] - arr[0]['day'] >= 2 and [g['k'] for g in log['guests']] == ['kayla', 'davy']
        G = await pg.evaluate("() => MC.SECRETS.guests")
        ok['their wishes, after the request'] = all(G[e['k']]['wish'] in e['line'] and e['line'].index('Have you got') < e['line'].index(G[e['k']]['wish']) for e in arr)
        sales = [e for e in log['out'] if 'msg' in e]
        ok['a sale: their thanks, with a little extra'] = all((not e['sold']) or (G[e['k']]['thanks'] in e['msg'] and "Here's a little extra." in e['msg']) for e in sales) and any(e['sold'] for e in sales)
        backs = [e for e in log['out'] if 'back' in e]
        ok['and they come back with their own words'] = all(G[e['back']]['back'] in e['line'] for e in backs) and {e['back'] for e in backs} == {e['k'] for e in sales if e['sold']}
        ok['not past Chapter 5, not on a chapter\'s first day'] = await pg.evaluate("""() => { const R = MC.rules; R.S = R.newGame(); R.jumpTo(6); R.S.day = R.S.chapterStart + 2; R.S.guests = [];
          const a = R.buildQueue().queue.some(q => q.guest); R.S = R.newGame(); R.jumpTo(3); R.S.guests = []; R.S.day = R.S.chapterStart; const b2 = R.buildQueue().queue.some(q => q.guest);
          R.S.day = R.S.chapterStart + 1; const c = R.buildQueue().queue.some(q => q.guest); return !a && !b2 && c; }""")
        ok['the Spyglass never previews a neighbor'] = await pg.evaluate("""() => { const R = MC.rules; R.S = R.newGame(); R.jumpTo(6); R.S.guests = []; R.S.perks.push('spyglass'); R.S.equipped = ['spyglass'];
          R.S.chapter = 3; R.S.day = R.S.chapterStart + 1; R.prepSpyglass ? R.prepSpyglass() : R.startPrep(); return R.S.dayQueue.queue.filter(q => q.guest).every(q => !q.pre); }""")

        # 3. rarer browsing lines and puns: only from shoppers who'd get them
        res = await pg.evaluate(f"""() => {{ const R = MC.rules, Y = {YEAR}, serve = {SERVE}; R.S = R.newGame(); R.jumpTo(4); R.startPrep();
          const bad = [], seen = {{rare:0, puns:0, browsers:0}}, rare = MC.BROWSE_RARE, P = MC.PUNS;
          for (let d = 0; d < 40; d++) {{ R.openShop();
            for (let g = 0; g < 80 && R.S.phase === 'shop'; g++) {{ const c = R.S.shop.cur;
              if (!c.done) {{ const y = Y(c);
                if (c.type === 'browser') {{ seen.browsers++; const r = rare.find(l => l.say === c.say); if (r) {{ seen.rare++; if (r.since && y != null && y < r.since) bad.push(c.from + ' :: ' + c.say); }} }}
                serve(c);
                if (c.type === 'seeker' && c.msg) {{ const j = P.find(l => c.msg.includes(l.say)); if (j) {{ seen.puns++; if (j.since && y != null && y < j.since) bad.push(c.from + ' :: ' + j.say); }} }} }}
              R.act('next'); }}
            R.S.day++; R.startPrep(); }}
          return {{bad, seen}}; }}""")
        s = res['seen']
        ok[f"rarer lines and puns fit the shopper's time ({s['rare']} of {s['browsers']} browsers, {s['puns']} puns in 40 days)"] = not res['bad'] and 0.05 < s['rare'] / max(1, s['browsers']) < 0.3 and s['puns'] >= 3
        if res['bad']: print(res['bad'][:5])

        # 4. the two planted wishes: with their echo on the stall and a request it fits, they usually come up, and selling it brings the tip;
        #    never from a shopper who lived before the history they mention
        res = await pg.evaluate("""() => { const R = MC.rules, H = MC.HINTS, out = {};
          const L = {skin:'#e0b48f', coat:'#5b5f97', hair:'#2b1d16', hairStyle:'short', hat:'none', hatColor:'#333', acc:'none', scarf:'#333'};
          for (const [k, ch, id] of [[19, 10, 'W913'], [20, 6, 'W603']]) {
            R.S = R.newGame(); R.jumpTo(ch); R.openShop(); const sh = R.S.shop; sh.stall[0] = {id, sold:false};
            let said = 0, tips = 0, early = 0;
            for (let t = 0; t < 40; t++) {
              const from = t % 4 === 3 ? 'a potter from 300s BCE Athens' : 'a pilot from 1930s Chicago';
              sh.stall[0].sold = false; sh.queue = [{type:'seeker', pre:{name:'A', from, look:L, spec:{k:'deck', v:'W'}}}, {type:'browser'}]; sh.ci = -1; R.act('next');
              const c = sh.cur; if (c.hint !== k) continue;
              if (from.includes('BCE')) { early++; continue; }
              said++; sh.stall[0].sold = false; R.act('sel', 0); R.act('offer'); if (c.msg.includes(H[k].tip) && c.pay.includes('tip')) tips++;
            }
            out[k] = {said, tips, early};
          }
          return out; }""")
        r19, r20 = res['19'], res['20']
        ok[f"Roman Empire wish: comes up ({r19['said']} of 30), comes true ({r19['tips']}), never too early ({r19['early']})"] = r19['said'] >= 15 and r19['tips'] == r19['said'] and r19['early'] == 0
        ok[f"Wars of the Roses wish: comes up ({r20['said']} of 30), comes true ({r20['tips']}), never too early ({r20['early']})"] = r20['said'] >= 15 and r20['tips'] == r20['said'] and r20['early'] == 0

        # 5. saves and save codes
        await pg.evaluate("() => { const R = MC.rules; R.S = R.newGame(); R.S.day = 6; R.S.guests = [{k:'kayla', d:4}]; R.startPrep(); R.S.modal = null; R.save(); }")
        ok['save codes carry who has visited'] = await pg.evaluate("async () => { const R = MC.rules, r = await R.readCode(await R.makeCode()); return r.ok && JSON.stringify(r.state.guests) === JSON.stringify(R.S.guests); }")
        await pg.evaluate(f"() => {{ const s = JSON.parse(localStorage.getItem('{KEY}')); delete s.guests; localStorage.setItem('{KEY}', JSON.stringify(s)); }}")
        await pg.reload(); await pg.wait_for_timeout(400)
        ok['an older save loads, with nobody visited yet'] = await pg.evaluate("() => Array.isArray(MC.rules.S.guests) && MC.rules.S.guests.length === 0")
        await ctx.close()
        for k, v in ok.items(): print('PASS' if v else 'FAIL', k)
        print('errors', errs)
        await b.close()
asyncio.run(main())
