#!/usr/bin/env python3
"""Build js/cards.js from content/cards/chNN.json.

Usage: python3 tools/build_cards.py [last_chapter]   (default: 4, the chapters in the game so far)
Card JSON keeps tags as space-separated words and a `checks` list for the fact-check; the game gets tags as a list.
"""
import json, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
last = int(sys.argv[1]) if len(sys.argv) > 1 else 4
cards = []
for ch in range(1, last + 1):
    for c in json.load(open(ROOT / 'content' / 'cards' / f'ch{ch:02d}.json')):
        tags = c['tags'].split() if isinstance(c['tags'], str) else list(c['tags'])
        cards.append({'id': c['id'], 'deck': c['deck'], 'year': c['year'], 'region': c['region'], 'name': c['name'],
                      'tags': tags, 'value': c['value'], 'blurb': c['blurb'], 'src': c.get('src')})
ids = [c['id'] for c in cards]
assert len(ids) == len(set(ids)), 'duplicate card ids'
out = ROOT / 'js' / 'cards.js'
out.write_text(f"/* Fragments for Chapters 1 to {last}, fact-checked against Wikipedia. Built by tools/build_cards.py from content/cards. */\n"
               "window.MC = window.MC || {};\n"
               "MC.CARDS = " + json.dumps(cards, ensure_ascii=False, separators=(',', ':')) + ";\n", encoding='utf-8')
print(f'{len(cards)} cards from chapters 1-{last} -> {out.relative_to(ROOT)}')
