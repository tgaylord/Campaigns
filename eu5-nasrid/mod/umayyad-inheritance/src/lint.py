#!/usr/bin/env python3
"""Static checks for the Umayyad Inheritance mod, for nights when the game can't be run.

Usage: python3 src/lint.py [--fix-bom]

Checks:
  - braces balance in every script file
  - every umy_ scripted effect / trigger used is defined
  - every umy.N event referenced is defined, and every event has its loc keys
  - every decision has .title/.desc and option names localized
  - every custom_tooltip / desc / option name key used is localized
  - every umy_ modifier and opinion used is defined and localized
  - track tooltip keys (umy_tt_<track>_<p|m><n>) exist for every call
  - script and loc files start with a UTF-8 BOM (--fix-bom adds it)
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'mod'
BOM = '﻿'
errors, warnings = [], []

def strip_comments(t):
    return re.sub(r'#[^\n]*', '', t)

scripts = sorted(p for p in ROOT.rglob('*.txt'))
locs = sorted(p for p in ROOT.rglob('*.yml'))
fix = '--fix-bom' in sys.argv

# BOM
for p in scripts + locs:
    raw = p.read_text(encoding='utf-8')
    if not raw.startswith(BOM):
        if fix:
            p.write_text(BOM + raw, encoding='utf-8')
        else:
            warnings.append(f'{p.relative_to(ROOT)}: no UTF-8 BOM')

text = {p: strip_comments(p.read_text(encoding='utf-8').lstrip(BOM)) for p in scripts}

# braces
for p, t in text.items():
    depth = 0
    for i, ch in enumerate(t):
        if ch == '{': depth += 1
        elif ch == '}':
            depth -= 1
            if depth < 0:
                errors.append(f'{p.relative_to(ROOT)}: unmatched }} near char {i}'); break
    if depth > 0:
        errors.append(f'{p.relative_to(ROOT)}: {depth} unclosed {{')

def top_keys(t):
    keys, depth = [], 0
    for m in re.finditer(r'([A-Za-z0-9_.:]+)\s*=\s*\{|\{|\}', t):
        tok = m.group(0)
        if tok == '{': depth += 1
        elif tok == '}': depth -= 1
        else:
            if depth == 0: keys.append(m.group(1))
            depth += 1
    return keys

defs = {}
for p, t in text.items():
    kind = p.parent.name
    for k in top_keys(t):
        defs.setdefault(kind, set()).add(k)

all_text = '\n'.join(text.values())
effects = defs.get('scripted_effects', set())
triggers = defs.get('scripted_triggers', set())
events = {k for k in defs.get('events', set()) if re.match(r'umy[a-z0-9_]*\.\d+$', k)}
decisions = defs.get('decisions', set())
modifiers = defs.get('static_modifiers', set())
opinions = defs.get('biases', set())
cbs = defs.get('casus_belli', set())
wargoals = defs.get('wargoals', set())
treaties = defs.get('peace_treaties', set())
# Phase iii: laws (and the policies inside them), reforms, privileges, offices, buildings, disasters.
others = set()
for kind in ('laws', 'government_reforms', 'estate_privileges', 'bureaucracies', 'building_types', 'disasters',
             'situations', 'customizable_localization', 'modifier_type_definitions'):
    others |= defs.get(kind, set())
for p, t in text.items():
    if p.parent.name == 'laws':
        others |= set(re.findall(r'\b(umy_\w+_policy)\s*=\s*\{', t))
VANILLA_LOC = {'an_event_occurs_tt', 'no_event_occurs_tt'}

# loc
loc = {}
for p in locs:
    for line in p.read_text(encoding='utf-8').lstrip(BOM).splitlines():
        m = re.match(r'\s+([A-Za-z0-9_.\-]+):\d*\s*"(.*)"\s*$', line)
        if m:
            if m.group(1) in loc:
                errors.append(f'duplicate loc key {m.group(1)}')
            loc[m.group(1)] = m.group(2)

def need_loc(key, where):
    if key not in loc and key not in VANILLA_LOC:
        errors.append(f'missing loc: {key} ({where})')

# effects / triggers used
for m in re.finditer(r'(?<!scope:)(?<!var:)\b(umy_[a-z_]+)\s*=\s*(yes|no|\{)', all_text):
    name = m.group(1)
    if name in effects or name in triggers or name in decisions or name in modifiers or name in opinions \
       or name in cbs or name in wargoals or name in treaties or name in others:
        continue
    # variables, flags and scopes are not definitions
    if re.search(r'(name|modifier|type|value)\s*=\s*' + re.escape(name), all_text):
        continue
    warnings.append(f'unknown umy_ block used: {name}')

# events referenced
for m in re.finditer(r'\b(umy[a-z0-9_]*\.\d+)\b', all_text):
    if m.group(1) not in events:
        errors.append(f'event referenced but not defined: {m.group(1)}')

# event loc
ev_text = '\n'.join(t for p, t in text.items() if p.parent.name == 'events')
for m in re.finditer(r'\n(umy[a-z0-9_]*\.\d+)\s*=\s*\{', '\n' + ev_text):
    eid = m.group(1)
    start = m.end(); depth = 1; j = start
    while depth:
        c = ev_text[j - 1] if False else None
        break
    body_start = ev_text.find(eid + ' = {')
    depth, j = 0, body_start
    while True:
        ch = ev_text[j]
        if ch == '{': depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0: break
        j += 1
    body = ev_text[body_start:j]
    if 'hidden = yes' in body:
        continue
    for k in re.findall(r'\b(?:title|desc|name)\s*=\s*([A-Za-z0-9_.]+)', body):
        if '.' in k:  # loc keys are dotted; variable names are not
            need_loc(k, eid)

# decisions loc
for d in decisions:
    need_loc(d + '.title', 'decision')
    need_loc(d + '.desc', 'decision')

dec_text = '\n'.join(t for p, t in text.items() if p.parent.name == 'decisions')
for k in re.findall(r'\bname\s*=\s*([A-Za-z0-9_.]+)', dec_text):
    if '.' in k:
        need_loc(k, 'decision option')

# tooltips and random_list descs
for k in re.findall(r'custom_tooltip\s*=\s*([A-Za-z0-9_.$]+)', all_text):
    if '$' in k: continue
    need_loc(k, 'custom_tooltip')
for k in re.findall(r'\btext\s*=\s*([A-Za-z0-9_.]+)', all_text):
    need_loc(k, 'custom_tooltip text')
for k in re.findall(r'\bdesc\s*=\s*(umy[A-Za-z0-9_.]+)', all_text):
    need_loc(k, 'desc')

# track tooltip calls
for m in re.finditer(r'umy_change_(legitimacy|resolve|heat|pretender_risk)\s*=\s*\{\s*value\s*=\s*(-?\d+)\s+tt\s*=\s*([pm]\d+)\s*\}', all_text):
    track, val, tt = m.groups()
    want = ('p' if int(val) > 0 else 'm') + str(abs(int(val)))
    if tt != want:
        errors.append(f'tooltip mismatch: umy_change_{track} value={val} tt={tt} (want {want})')
    need_loc(f'umy_tt_{track.replace("_risk","")}_{tt}', 'track tooltip')

# modifiers and opinions used
for k in re.findall(r'modifier\s*=\s*(umy_[a-z_]+)', all_text):
    if k in modifiers:
        need_loc('STATIC_MODIFIER_NAME_' + k, 'modifier')
    elif k in opinions:
        need_loc(k, 'opinion')
    else:
        errors.append(f'modifier/opinion used but not defined: {k}')

# CB / war goal / treaty loc
for c in cbs:
    need_loc(c, 'cb'); need_loc(c + '_desc', 'cb')
for w in wargoals:
    need_loc('war_goal_' + w, 'war goal'); need_loc('war_goal_' + w + '_desc', 'war goal')
for tr in treaties:
    for suf in ('', '_desc', '_entry', '_entry_short'):
        need_loc(tr + suf, 'treaty')

# loc references to $keys$
for k, v in loc.items():
    for ref in re.findall(r'\$([A-Za-z0-9_.]+)\$', v):
        if ref.isupper() or ref in ('THRESHOLD',):
            continue
        if ref.startswith('umy') and ref not in loc:
            errors.append(f'loc {k} references missing ${ref}$')
    if v.count('[') != v.count(']'):
        errors.append(f'loc {k}: unbalanced [ ]')

for w in warnings: print('WARN ', w)
for e in errors: print('ERROR', e)
print(f'{len(scripts)} script files, {len(locs)} loc files, {len(loc)} loc keys, {len(events)} events: '
      f'{len(errors)} errors, {len(warnings)} warnings')
sys.exit(1 if errors else 0)
