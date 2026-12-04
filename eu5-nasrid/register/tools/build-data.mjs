#!/usr/bin/env node
/*
 * Reads campaign/, checks it, and writes src/data.json for the site.
 *   node tools/build-data.mjs
 * Errors stop the build: a beat naming someone who isn't in the cast, a thread that doesn't exist,
 * a beat dated after its reckoning, two things with one id.
 */
import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const C = path.join(ROOT, "campaign");
const Y = (p) => yaml.load(fs.readFileSync(path.join(C, p), "utf8"), { schema: yaml.JSON_SCHEMA });
const errors = [], notes = [];

const campaign = Y("campaign.yaml");
const threads = Y("threads.yaml");
const places = Object.fromEntries(Y("places.yaml").map((p) => [p.id, p]));
const cast = Object.fromEntries(fs.readdirSync(path.join(C, "cast")).filter((f) => f.endsWith(".yaml")).map((f) => [f.replace(/\.yaml$/, ""), Y(`cast/${f}`)]));
/* Naming. A place the campaign has not named yet is called by the game's name and marked unnamed; a name
 * Claude has proposed but Trent has not approved never reaches the site. See NAMING.md. */
/* Levels. Only locations, countries and armies can be renamed in the game, and Trent does it there; every other
 * kind (a sea, an island, a province) is the court's name only, used by the Register and the story. */
const LEVELS = { location: "location", viceroyalty: "country", taifa: "country", country: "country", army: "army" };
const levelOf = (p) => p.naming?.level ?? LEVELS[p.kind] ?? "court";
const HOWS = { kept: "kept from the realm's own usage", game: "the game's name, not yet named", new: "a new name", adapted: "an adapted native name", honour: "named for a person", };
for (const p of Object.values(places)) {
  const n = p.naming;
  if (!n) continue;
  const at = `places.yaml: ${p.id}`;
  if (n.status && !["unnamed", "proposed", "approved"].includes(n.status)) errors.push(`${at}: naming status '${n.status}' should be unnamed, proposed or approved`);
  if (n.how && !HOWS[n.how]) errors.push(`${at}: naming 'how' should be one of ${Object.keys(HOWS).join(", ")}`);
  if (n.after && !cast[n.after]) errors.push(`${at}: named after '${n.after}', who is not in the cast`);
  const LANGS = ["arabic", "portuguese", "catalan", "castilian", "mixed", "native"];
  if (n.language && !LANGS.includes(n.language)) errors.push(`${at}: naming language should be one of ${LANGS.join(", ")}`);
  if (n.status === "approved" && !p.name) errors.push(`${at}: an approved name needs a name`);
  if (n.inGame !== undefined && levelOf(p) === "court") errors.push(`${at}: a ${p.kind} cannot be renamed in the game, so it takes no 'inGame'`);
  if (n.status === "approved" && (n.language ?? "arabic") === "arabic" && !p.arabic) errors.push(`${at}: an approved Arabic name needs its Arabic script too`);
  if (n.status !== "approved") {
    // until approved, the site shows the game's name
    if (n.status === "proposed") { p.proposed = { name: p.name, arabic: p.arabic, meaning: n.meaning }; }
    p.name = n.gameName ?? p.plain ?? p.game ?? p.id;
    p.unnamed = true;
    delete p.arabic;
  }
}
/* Repeats must be intentional. A name the campaign gives (proposed or approved) that is already the name of
 * another place, or that honours a person already honoured, needs `naming.repeat`: one line saying why. The
 * earlier of the two (by `decided`, then by order in places.yaml) needs nothing. */
{
  const norm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f\u02bb\u02bf\u02be\u02bc'’ʿʾ]/g, "").replace(/^(al|el)-/, "").toLowerCase().trim();
  const order = Object.keys(places);
  const given = (p) => p.naming && ["approved", "proposed"].includes(p.naming.status ?? "approved");
  const nameOf = (p) => (p.naming && p.naming.status === "proposed") ? p.proposed?.name : p.name;
  const when = (p) => [p.naming?.decided ?? "9999", order.indexOf(p.id)];
  const later = (a, b) => { const x = when(a), y = when(b); return x[0] !== y[0] ? x[0] > y[0] : x[1] > y[1]; };
  const all = Object.values(places);
  for (const p of all.filter(given)) {
    const at = `places.yaml: ${p.id}`;
    for (const q of all) {
      if (q === p || norm(nameOf(q)) !== norm(nameOf(p))) continue;
      if (given(q) && !later(p, q)) continue; // the later one carries the reason
      if (!p.naming.repeat) errors.push(`${at}: the name '${nameOf(p)}' is already the name of ${q.id}; if that is intended, say why in naming.repeat`);
    }
    if (p.naming.how === "honour" && p.naming.after) {
      for (const q of all.filter(given)) {
        if (q === p || q.naming.after !== p.naming.after || !later(p, q)) continue;
        if (!p.naming.repeat) errors.push(`${at}: ${cast[p.naming.after]?.name ?? p.naming.after} is already honoured by ${q.id}; if a second honour is intended, say why in naming.repeat`);
      }
    }
  }
}
{
  const rows = Object.values(places).filter((p) => p.naming);
  const by = (s) => rows.filter((p) => (p.naming.status ?? "approved") === s);
  const cell = (s) => String(s ?? "").replace(/\|/g, "/").replace(/\n/g, " ");
  const line = (p) => {
    const n = p.naming, nm = n.status === "approved" ? p.name : p.proposed?.name ?? "—";
    const ar = n.status === "approved" ? p.arabic : p.proposed?.arabic ?? "";
    return `| ${cell(nm)} | ${cell(ar)} | ${cell(n.language ?? "")} | ${cell(n.gameName ?? p.plain)} | ${cell(p.kind)} | ${cell(HOWS[n.how] ?? "")}${n.after ? ` (${cast[n.after]?.name ?? n.after})` : ""} | ${cell(n.meaning)} | ${cell(n.decided ?? "")} |`;
  };
  const table = (list) => list.length ? ["| Name | Arabic | Language | Game's name | Kind | How | Meaning and reason | Decided |", "|---|---|---|---|---|---|---|---|", ...list.map(line)].join("\n") : "None.";
  // who is honoured where: every person a given name is for, with each place, so a repeat is seen before it is made
  const honours = {};
  for (const p of rows) if (p.naming.how === "honour" && p.naming.after && p.naming.status !== "unnamed") (honours[p.naming.after] ??= []).push(p);
  const people = Object.entries(honours).sort((a, b) => (cast[a[0]]?.name ?? a[0]).localeCompare(cast[b[0]]?.name ?? b[0]));
  const honourTable = people.length ? ["| Person | Place | Kind | Status | Decided | Why more than one |", "|---|---|---|---|---|---|",
    ...people.flatMap(([who, ps]) => ps.map((p, i) => `| ${i ? "" : cell(cast[who]?.name ?? who)} | ${cell(p.naming.status === "approved" ? p.name : p.proposed?.name)} | ${cell(p.kind)} | ${cell(p.naming.status ?? "approved")} | ${cell(p.naming.decided ?? "")} | ${cell(p.naming.repeat ?? "")} |`))].join("\n") : "No one yet.";
  const repeats = rows.filter((p) => p.naming.repeat && p.naming.how !== "honour");
  const repeatTable = repeats.length ? ["| Name | Kind | Also the name of | Why |", "|---|---|---|---|", ...repeats.map((p) => `| ${cell(p.name)} | ${cell(p.kind)} | ${cell(Object.values(places).filter((q) => q !== p && q.name === p.name).map((q) => q.plain ?? q.id).join(", "))} | ${cell(p.naming.repeat)} |`)].join("\n") : "None.";
  const named = by("approved");
  const LV = [["location", "Locations (renamed in the game)"], ["country", "Countries (renamed in the game)"], ["army", "Armies (renamed in the game)"], ["court", "The court's names only (seas, islands, provinces: the game cannot carry them)"]];
  const todo = named.filter((p) => levelOf(p) !== "court" && p.naming.inGame !== true);
  const todoTable = todo.length ? ["| Name | Arabic | Level | Game's name now | Kind | Note |", "|---|---|---|---|---|---|", ...todo.map((p) => `| ${cell(p.name)} | ${cell(p.arabic)} | ${levelOf(p)} | ${cell(p.naming.gameName ?? p.plain)} | ${cell(p.kind)} | ${cell(p.naming.note ?? "")} |`)].join("\n") : "Nothing waiting.";
  const byLevel = LV.map(([lv, title]) => `### ${title}\n\n${table(named.filter((p) => levelOf(p) === lv))}`).join("\n\n");
  const md = `# Names of new lands and armies\n\nGenerated by tools/build-data.mjs from campaign/places.yaml. Edit places.yaml, not this file.\nThe rules are in ../SYSTEMS.md, under "Naming new lands". Most locations keep the game's name; only the important ones\nare named. A name already in use, or a second honour for the same person, stops the build unless its entry says why\nin \`naming.repeat\`.\n\n## To rename in the game\n\nApproved names Trent has not yet typed in. Set \`naming.inGame: true\` on an entry once it is done.\n\n${todoTable}\n\n## Named\n\n${byLevel}\n\n## Named after people\n\nEvery person a name honours, and each place named for them.\n\n${honourTable}\n\n## Names used twice on purpose\n\n${repeatTable}\n\n## Proposed, awaiting Trent\n\n${table(by("proposed"))}\n\n## Marked to name later (the game's name is used meanwhile)\n\n${table(by("unnamed"))}\n`;
  fs.writeFileSync(path.join(ROOT, "NAMING.md"), md);
}
const threadIds = new Set(threads.map((t) => t.id));
if (threadIds.size !== threads.length) errors.push("threads.yaml: two threads share an id");
for (const [id, p] of Object.entries(cast)) {
  for (const k of ["father", "mother"]) if (p[k] && !cast[p[k]]) errors.push(`cast/${id}: ${k} '${p[k]}' is not in the cast`);
  for (const t of p.ties ?? []) if (!cast[t.with]) errors.push(`cast/${id}: tie with '${t.with}', who is not in the cast`);
  if (p.born && p.died && p.died < p.born) errors.push(`cast/${id}: died before being born`);
}

/* A reckoning is up to two files: DATE.save.yaml, written by tools/reckon.py from the save, and DATE.yaml,
 * written by hand. The hand file wins wherever both speak; lists are replaced whole, not joined. */
const over = (base, top) => {
  if (top === undefined) return base;
  if (base && top && typeof base === "object" && typeof top === "object" && !Array.isArray(base) && !Array.isArray(top)) {
    const o = { ...base }; for (const k of Object.keys(top)) o[k] = over(base[k], top[k]); return o;
  }
  return top;
};
const rdir = fs.readdirSync(path.join(C, "reckonings")).filter((f) => f.endsWith(".yaml"));
const files = [...new Set(rdir.map((f) => f.replace(/(\.save)?\.yaml$/, "")))].sort().map((d) => `${d}.yaml`);
const readReckoning = (f) => {
  const d = f.replace(/\.yaml$/, ""), has = (n) => rdir.includes(n);
  const r = over(has(`${d}.save.yaml`) ? Y(`reckonings/${d}.save.yaml`) : {}, has(f) ? Y(`reckonings/${f}`) : {});
  if (!has(f)) notes.push(`reckonings/${d}: the save has been read, but nothing is written by hand yet (no ${f})`);
  r.title ??= `The reckoning of ${d}`;
  r.realm ??= {};
  return r;
};
const reckonings = [], beats = [], tellings = [], seen = new Set();
let prev = null;
for (const f of files) {
  const r = readReckoning(f), at = `reckonings/${f}`;
  if (r.date !== f.replace(/\.yaml$/, "")) errors.push(`${at}: the date inside (${r.date}) doesn't match the file name`);
  for (const k of ["ruler", "heir", "regent"]) if (r.court?.[k] && !cast[r.court[k]]) errors.push(`${at}: ${k} '${r.court[k]}' is not in the cast`);
  for (const c of r.court?.council ?? []) if (!cast[c.who]) errors.push(`${at}: council member '${c.who}' is not in the cast`);
  for (const w of r.standing?.wars ?? []) if (!threadIds.has(w)) errors.push(`${at}: war '${w}' is not in threads.yaml`);
  const alive = (id, d) => { const p = cast[id]; return p && !(p.died && p.died < d) && !(p.born && p.born > d); };
  for (const k of ["ruler", "heir", "regent"]) if (r.court?.[k] && cast[r.court[k]] && !alive(r.court[k], r.date)) errors.push(`${at}: ${k} ${r.court[k]} is not alive on ${r.date}`);
  (r.beats ?? []).forEach((b, i) => {
    b.id ??= `${b.on}-${i + 1}`;
    if (seen.has(b.id)) errors.push(`${at}: two beats share the id ${b.id}`); seen.add(b.id);
    if (!campaign.kinds[b.kind]) errors.push(`${at}: beat ${b.id} has kind '${b.kind}', which campaign.yaml doesn't list`);
    for (const w of b.who ?? []) if (!cast[w]) errors.push(`${at}: beat ${b.id} names '${w}', who is not in the cast`);
    for (const w of b.where ?? []) if (!places[w]) errors.push(`${at}: beat ${b.id} is at '${w}', which is not in places.yaml`);
    for (const t of b.threads ?? []) if (!threadIds.has(t)) errors.push(`${at}: beat ${b.id} is on thread '${t}', which is not in threads.yaml`);
    for (const s of b.from ?? []) if (!campaign.from[s]) errors.push(`${at}: beat ${b.id} has source '${s}'; use one of ${Object.keys(campaign.from).join(", ")}`);
    if (prev && b.on <= prev && b.on.length === 10) notes.push(`${at}: beat ${b.id} is dated on or before the previous reckoning (${prev})`);
    beats.push({ ...b, r: r.date });
  });
  for (const t of r.tellings ?? []) {
    if (seen.has(t.id)) errors.push(`${at}: two things share the id ${t.id}`); seen.add(t.id);
    for (const w of t.who ?? []) if (!cast[w]) errors.push(`${at}: telling ${t.id} names '${w}', who is not in the cast`);
    tellings.push({ ...t, r: r.date });
  }
  const { beats: _b, tellings: _t, ...rest } = r;
  reckonings.push(rest);
  prev = r.date;
}
for (const t of tellings) for (const c of t.covers ?? []) if (!seen.has(c)) errors.push(`telling ${t.id} covers '${c}', which is not a beat`);
beats.sort((a, b) => a.on.localeCompare(b.on) || a.id.localeCompare(b.id));
tellings.sort((a, b) => a.on.localeCompare(b.on) || a.id.localeCompare(b.id));

/* the map of the latest reckoning, if the campaign has drawn one */
let map = null;
const last = reckonings.at(-1);
const mapFile = campaign.map?.realms?.replace("{date}", last.date);
if (mapFile && fs.existsSync(path.join(ROOT, mapFile))) {
  const all = JSON.parse(fs.readFileSync(path.join(ROOT, mapFile), "utf8"));
  const [x, y, w, h] = campaign.map.view;
  const role = (t) => (last.map?.ours ?? []).includes(t) ? "ours" : (last.map?.subjects ?? []).includes(t) ? "subject" : (last.map?.allies ?? []).includes(t) ? "ally" : "other";
  const realms = Object.entries(all).filter(([t, v]) => role(t) !== "other" || (v.c[0] > x - 150 && v.c[0] < x + w + 150 && v.c[1] > y - 150 && v.c[1] < y + h + 150))
    .map(([t, v]) => ({ t, d: v.d, c: v.c, role: role(t) }));
  map = { view: campaign.map.view, labels: campaign.map.labels ?? {}, realms };
}

/* the realm's outline at every reckoning (for the story's map), and the land behind it */
const realmsAt = {};
const outlines = {}, shapes = [""], shapeIndex = new Map([["", 0]]);
const shape = (d) => { if (!shapeIndex.has(d)) { shapeIndex.set(d, shapes.length); shapes.push(d); } return shapeIndex.get(d); };
let land = "";
if (campaign.map?.realms) {
  for (const r of reckonings) {
    const file = path.join(ROOT, campaign.map.realms.replace("{date}", r.date));
    if (!fs.existsSync(file)) continue;
    const all = JSON.parse(fs.readFileSync(file, "utf8"));
    const join = (tags) => tags.map((t) => all[t]?.d ?? "").join("");
    const mine = new Set([...(r.map?.ours ?? []), ...(r.map?.subjects ?? [])]);
    // who answers to whom at this reckoning, where the campaign keeps a list of the powers
    const wfile = campaign.map.world ? path.join(ROOT, campaign.map.world.replace("{date}", r.date)) : null;
    const powers = wfile && fs.existsSync(wfile) ? JSON.parse(fs.readFileSync(wfile, "utf8")).powers ?? {} : {};
    const under = (tags) => tags.flatMap((t) => (powers[t]?.subjects ?? []).map((x) => x[0])).filter((t) => !mine.has(t) && !tags.includes(t));
    realmsAt[r.date] = { all, under, mine };
    // borders change rarely, so each distinct outline is stored once and the reckonings point at it
    const rivals = campaign.map.rivals ?? [];
    // a power is drawn as a rival only while it is not ours, a subject or an ally
    const friend = new Set([...mine, ...(r.map?.allies ?? [])]);
    outlines[r.date] = { o: shape(join(r.map?.ours ?? [])), s: shape(join(r.map?.subjects ?? [])), a: shape(join(r.map?.allies ?? [])), as: shape(join(under(r.map?.allies ?? []))),
      r: rivals.map((v) => shape(join(v.tags.filter((t) => !friend.has(t))))), rs: rivals.map((v) => shape(join(under(v.tags.filter((t) => !friend.has(t) && all[t]))))),
      rn: rivals.map((v) => v.tags.filter((t) => !friend.has(t) && all[t]).map((t) => v.names?.[t] ?? v.name)[0] ?? "") };
    if (r === last) land = Object.values(all).map((v) => v.d).join("");
  }
}

/* each war before and after: both sides on the map at the reckoning before it began and the one after it ended */
const warmaps = {};
if (campaign.map?.names && Object.keys(realmsAt).length) {
  const tagNames = JSON.parse(fs.readFileSync(path.join(ROOT, campaign.map.names), "utf8"));
  const alias = campaign.map.aliases ?? {};
  const strip = (x) => x.normalize("NFD").replace(/[\u0300-\u036f\u02bf\u02be]/g, "").toLowerCase();
  const byName = Object.entries(tagNames).map(([t, v]) => [strip(v.name ?? ""), t]).filter(([n]) => n.length >= 4).sort((a, b) => b[0].length - a[0].length);
  const dates = reckonings.map((r) => r.date);
  const tagsIn = (list, all) => {
    const out = new Set();
    for (const raw of list ?? []) {
      let text = " " + strip(raw) + " ";
      for (const [n, t] of Object.entries(alias)) if (text.includes(strip(n))) { out.add(t); text = text.replace(strip(n), " "); }
      for (const [n, t] of byName) if (all[t] && new RegExp(`[^a-z]${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^a-z]`).test(text)) { out.add(t); text = text.replace(n, " "); }
    }
    return [...out];
  };
  for (const t of threads.filter((x) => x.kind === "war" && x.sides && x.from)) {
    const lists = Object.values(t.sides);
    const mineFirst = t.sides.ours ? 0 : lists.findIndex((l) => l.some((x) => /Andalus|Granada/.test(x)));
    const ours = lists[mineFirst < 0 ? 0 : mineFirst], theirs = lists[mineFirst < 0 ? 1 : 1 - mineFirst];
    const before = dates.filter((d) => d <= t.from).at(-1) ?? dates[0], after = t.to ? dates.find((d) => d >= t.to) ?? dates.at(-1) : dates.at(-1);
    const at = (date) => {
      const R = realmsAt[date]; if (!R) return null;
      const join = (tags) => tags.map((x) => R.all[x]?.d ?? "").join("");
      const f = tagsIn(ours, R.all).filter((x) => !R.mine.has(x)), e = tagsIn(theirs, R.all).filter((x) => !R.mine.has(x));
      return { date, f: shape(join(f)), fs: shape(join(R.under(f).filter((x) => !e.includes(x)))), e: shape(join(e)), es: shape(join(R.under(e).filter((x) => !f.includes(x)))), n: [f.length, e.length] };
    };
    const a = at(before), b = at(after);
    if (a && b && (a.n[1] || b.n[1])) warmaps[t.id] = { before: a, after: b, open: !t.to };
  }
}

/* the atlas: who the neighbours are at each reckoning, and the towns as a mosaic (people, faith, tongue) */
const neighbours = {}, mosaic = { towns: [], frames: {} };
if (campaign.map?.names) {
  const tagNames = JSON.parse(fs.readFileSync(path.join(ROOT, campaign.map.names), "utf8"));
  const [vx, vy, vw, vh] = campaign.map.wide;
  for (const r of reckonings) {
    const file = path.join(ROOT, campaign.map.realms.replace("{date}", r.date));
    if (!fs.existsSync(file)) continue;
    const all = JSON.parse(fs.readFileSync(file, "utf8"));
    const mine = new Set([...(r.map?.ours ?? []), ...(r.map?.subjects ?? [])]);
    neighbours[r.date] = Object.entries(all).filter(([t, v]) => !mine.has(t) && tagNames[t]?.name && v.c[0] > vx + 60 && v.c[0] < vx + vw - 60 && v.c[1] > vy + 40 && v.c[1] < vy + vh - 40)
      .sort((a, b) => b[1].px - a[1].px).slice(0, 16).map(([t, v]) => [campaign.map.labels?.[t] ?? tagNames[t].name, Math.round(v.c[0]), Math.round(v.c[1]), (r.map?.allies ?? []).includes(t) ? 1 : 0]);
  }
}
/* the inset: lands of the crown too far off for the main chart (across the Sea of Darkness), on a chart of their own.
   Its outlines are in that chart's own frame; a reckoning gets an inset only once the crown holds something there. */
let inset = null;
if (campaign.map?.inset) {
  const I = campaign.map.inset;
  const chart = JSON.parse(fs.readFileSync(path.join(ROOT, I.chart), "utf8"));
  const tagNames = campaign.map.names ? JSON.parse(fs.readFileSync(path.join(ROOT, campaign.map.names), "utf8")) : {};
  const labels = { ...(campaign.map.labels ?? {}), ...(I.labels ?? {}) };
  const outs = {};
  for (const r of reckonings) {
    const file = path.join(ROOT, I.realms.replace("{date}", r.date));
    if (!fs.existsSync(file)) continue;
    const all = JSON.parse(fs.readFileSync(file, "utf8"));
    const ours = (r.map?.ours ?? []).filter((t) => all[t]), subs = (r.map?.subjects ?? []).filter((t) => all[t]);
    if (!ours.length && !subs.length) { outs[r.date] = null; continue; }
    const mine = new Set([...ours, ...subs]);
    const join = (tags) => tags.map((t) => all[t]?.d ?? "").join("");
    // crown land under a colonial charter: still the crown's, but being settled for a viceroyalty (or for a new one)
    const cfile = I.charters ? path.join(ROOT, I.charters.replace("{date}", r.date)) : null;
    const ch = cfile && fs.existsSync(cfile) ? JSON.parse(fs.readFileSync(cfile, "utf8")) : {};
    const c = Object.entries(ch).map(([t, v]) => [shape(v.d), t === "NEW" ? "a new viceroyalty" : labels[t] ?? tagNames[t]?.name ?? t, Math.round(v.c[0]), Math.round(v.c[1])]);
    outs[r.date] = { o: shape(join(ours)), s: shape(join(subs)), c,
      n: Object.entries(all).filter(([t, v]) => !ours.includes(t) && v.px >= 400 && (labels[t] || tagNames[t]?.name))
        .map(([t, v]) => [labels[t] ?? tagNames[t].name, Math.round(v.c[0]), Math.round(v.c[1]), subs.includes(t) ? 1 : 0]) };
  }
  if (Object.values(outs).some(Boolean)) inset = { title: I.title, say: I.say ?? "", view: I.view, coast: chart.coast, outlines: outs };
}

/* where the realm stands among the powers, when the campaign keeps a ladder */
if (campaign.map?.world) {
  const tagNames = JSON.parse(fs.readFileSync(path.join(ROOT, campaign.map.names), "utf8"));
  for (const r of reckonings) {
    const file = path.join(ROOT, campaign.map.world.replace("{date}", r.date));
    if (!fs.existsSync(file)) continue;
    const w = JSON.parse(fs.readFileSync(file, "utf8"));
    const me = r.map?.ours?.[0];
    const mine = (w.ladder ?? []).find((l) => l[0] === me);
    if (!w.ladder?.length) continue;
    r.world = { rank: mine?.[1] ?? w.powers?.[me]?.rank, points: mine?.[2] ?? w.powers?.[me]?.points,
      top: w.ladder.slice(0, 6).map((l) => [l[0] === me ? campaign.title : campaign.map.labels?.[l[0]] ?? w.powers?.[l[0]]?.name ?? tagNames[l[0]]?.name ?? l[0], l[2], l[0] === me ? 1 : 0]) };
  }
}
if (campaign.map?.layers) {
  const cen = JSON.parse(fs.readFileSync(path.join(ROOT, campaign.map.centroids), "utf8"));
  const [ox, oy] = campaign.map.origin;
  let keys = null;
  for (const r of reckonings) {
    const file = path.join(ROOT, campaign.map.layers.replace("{date}", r.date));
    if (!fs.existsSync(file)) continue;
    const L = JSON.parse(fs.readFileSync(file, "utf8"));
    const col = (n) => L.cols.indexOf(n);
    if (!keys) { keys = Object.keys(L.rows).filter((k) => cen[k]); mosaic.towns = keys.map((k) => [Math.round(cen[k][0] - ox), Math.round(cen[k][1] - oy)]); }
    mosaic.frames[r.date] = keys.flatMap((k) => { const row = L.rows[k]; return row ? [Math.round(row[col("pop")] / 1000), Math.round(row[col("muslim")]), Math.round(row[col("andalusi")])] : [0, 0, 0]; });
  }
}

if (notes.length) console.log(notes.slice(0, 8).map((n) => "note: " + n).join("\n") + (notes.length > 8 ? `\n… and ${notes.length - 8} more notes` : ""));
if (errors.length) { console.error(errors.map((e) => "error: " + e).join("\n")); process.exit(1); }
fs.writeFileSync(path.join(ROOT, "src", "data.json"), JSON.stringify({ campaign, threads, cast, places, reckonings, beats, tellings, map, outlines, shapes, land, neighbours, mosaic, warmaps, inset }));
console.log(`register: ${reckonings.length} reckonings, ${beats.length} beats, ${tellings.length} tellings, ${Object.keys(cast).length} cast, ${threads.length} threads${map ? `, map of ${last.date} (${map.realms.length} realms)` : ""}`);
