#!/usr/bin/env python3
"""Owner files for tracing crown land under a colonial charter (for build_map.py --owners).

A charter's towns are the crown's until the province is settled and handed to a subject. For each
extracted checkpoint that has such land, writes OUT_DIR/<date>.json whose world_owners maps each
chartered crown location to the subject it is meant for (goal expand_subject), or to NEW when the
charter will found a new colonial nation. Charters kept as crown territory are left out: that land is
ruled by the crown.

usage: charter_owners.py OUT_DIR data/extracted/*.json
"""
import json, os, sys

out = sys.argv[1]; os.makedirs(out, exist_ok=True)
for f in sys.argv[2:]:
    owners = {}
    for c in json.load(open(f)).get('charters') or []:
        if c['goal'] in ('expand_subject', 'form_colonial_nation'):
            owners.update({loc: c['for'] or 'NEW' for loc in c['crown_locations']})
    if owners:
        json.dump({'world_owners': owners}, open(os.path.join(out, os.path.basename(f)), 'w'))
        print(os.path.basename(f), len(owners), 'chartered towns')
