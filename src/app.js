/* Roadmap: everything runs in the browser. Data comes from data.js, written by build.py.
   The flow is: answer the form, press the button, get a sheet. The sheet only changes when you press it again. */
"use strict";

if (!window.ROADMAP) {
  document.getElementById("main").textContent = "The topic list did not load. Reload the page to try again.";
  throw new Error("data.js did not load");
}
const D = window.ROADMAP, SITE = D.site, KEY = "roadmap-v1";
const LEVELS = { foundation: "Foundation", core: "Core", advanced: "Advanced", expert: "Expert" };
const LV = Object.keys(LEVELS);
const ACT = { Learn: 1, Revise: 0.6, Skim: 0.25, Later: 0.1 };
const COST = { Learn: 1, Revise: 0.4, Skim: 0.15, Later: 1 };
const RANK = { high: 3, medium: 2, low: 1 };
const ARRANGE = [["area", "Area"], ["week", "Week"], ["order", "Study order"]];
const MODES = [["must", "Must-study only", "The short list for this role. Start here."], ["all", "Add optional topics", "Everything that fits the role, for going deeper."]];

const byId = Object.fromEntries(D.topics.map((t) => [t.id, t]));
const order0 = new Map(D.topics.map((t, i) => [t.id, i]));
const section = Object.fromEntries(D.sections.map((s) => [s.id, s]));
const blockOf = Object.fromEntries(D.blocks.map((b) => [b.id, b]));
const secFull = (id) => blockOf[section[id].b].short + ": " + section[id].title;
const unlocks = {};
D.topics.forEach((t) => t.n.forEach((n) => { unlocks[n] = (unlocks[n] || 0) + 1; }));
const $ = (id) => document.getElementById(id);
const num = (n) => Math.round(n).toLocaleString("en-US");
const plural = (n, word) => num(n) + " " + word + (n === 1 ? "" : "s");
const hoursText = (h) => (h <= 0 ? "no hours left" : h < 1 ? "under an hour" : "about " + plural(Math.round(h), "hour"));
const clamp = (v, lo, hi) => Math.min(Math.max(Math.round(+v || 0), lo), hi);

/* ---------- saved state ---------- */
// p is what the form shows. sheet is a copy of p taken when the button was pressed.
const DEFP = () => Object.assign({ role: Object.keys(SITE.roles)[0], from: 3, to: 5, areas: null, levels: null, mode: "must", asked: false, hw: 8, wk: 0, last: "" }, SITE.defaults);
const DEF = () => ({ v: 2, p: DEFP(), sheet: null, added: {}, hidden: {}, status: {}, ticks: {}, open: {}, arrange: "area", area: "", x: { items: true, boxes: false }, theme: "" });
const isObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);
function answers(o) {
  const d = DEFP();
  if (!isObj(o)) return d;
  if (SITE.roles[o.role]) d.role = o.role;
  d.from = clamp(o.from === undefined ? d.from : o.from, 0, 40);
  d.to = clamp(o.to === undefined ? d.to : o.to, d.from, 40);
  if (Array.isArray(o.areas)) d.areas = o.areas.filter((a) => blockOf[a]);
  if (Array.isArray(o.levels)) d.levels = o.levels.filter((l) => LEVELS[l]);
  if (o.mode === "all") d.mode = "all";
  d.asked = !!o.asked;
  d.hw = clamp(o.hw || d.hw, 1, 80);
  d.wk = clamp(o.wk, 0, 104);
  d.last = /^\d{4}$/.test(o.last) ? String(o.last) : "";
  return d;
}
function merge(o) {
  const d = DEF();
  if (!isObj(o)) return d;
  for (const k of ["added", "hidden", "status", "ticks", "open"]) if (isObj(o[k])) Object.assign(d[k], o[k]);
  d.p = answers(o.p);
  if (o.sheet) d.sheet = answers(o.sheet);
  if (ARRANGE.some((a) => a[0] === o.arrange)) d.arrange = o.arrange;
  if (blockOf[o.area]) d.area = o.area;
  if (isObj(o.x)) { d.x.items = o.x.items !== false; d.x.boxes = !!o.x.boxes; }
  if (o.theme === "light" || o.theme === "dark") d.theme = o.theme;
  // Saves from the earlier design: topics that were tracked stay on the sheet.
  if (o.v !== 2) { d.open = {}; if (isObj(o.pick)) for (const id in o.pick) if (byId[id]) d.added[id] = true; }
  return d;
}
let S = DEF();
try { S = merge(JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* private mode or first visit */ }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } }

/* ---------- recommendation rules ---------- */
let P = S.p; // the answers being worked out: the form's, or the built sheet's
function actionFor(level) {
  const a = Math.min(+P.from || 0, +P.to || 0), b = Math.max(+P.from || 0, +P.to || 0);
  let best = "Later", low = 0;
  for (const row of SITE.experience) {
    if (low <= b && row.below > a && ACT[row[level]] > ACT[best]) best = row[level];
    low = row.below;
  }
  return best;
}
const isNew = (t) => P.last !== "" && t.y && t.y > +P.last;
// Sections a role begins with: new ground whatever your years, and first in line.
const leads = (t) => ((SITE.start_with || {})[P.role] || []).includes(t.s);
const act = (t) => (isNew(t) || leads(t) ? "Learn" : actionFor(t.l));
const finished = (id) => S.status[id] === "done" || S.status[id] === "known";
const isMust = (t) => t.e.includes(P.role);
function score(t) {
  const g = RANK[t.i] + RANK[t.j];
  const w = t.r[P.role] || 0.5;
  const start = Math.max(+P.from || 0, +P.to || 0) < 3 ? [1, 0.7, 0.4, 0.2][LV.indexOf(t.l)] : 1;
  return (w * g * ACT[act(t)] + Math.min(unlocks[t.id] || 0, 5) * 0.4 + (isNew(t) ? 2 + g * 0.5 : 0)) * start + (isMust(t) ? 8 : 0) + (leads(t) ? 20 : 0);
}
const assumed = (n) => finished(n) || (actionFor(byId[n].l) === "Skim" && !isNew(byId[n]));
function studyOrder(list) {
  const inSet = new Set(list.map((t) => t.id)), placed = new Set(), out = [];
  // A prerequisite that is not in this list still passes its own prerequisites on.
  const memo = {};
  const deps = (id) => memo[id] || (memo[id] = [], memo[id] = byId[id].n.flatMap((n) => (inSet.has(n) ? [n] : assumed(n) ? [] : deps(n))));
  const left = list.map((t) => [score(t), t]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  while (left.length) {
    let i = left.findIndex((t) => deps(t.id).every((n) => placed.has(n) || assumed(n)));
    if (i < 0) i = 0;
    const [t] = left.splice(i, 1);
    placed.add(t.id);
    out.push(t);
  }
  return out;
}
function why(t) {
  const r = [];
  if (isNew(t)) r.push("new since your break");
  if (t.i === "high") r.push("often asked in interviews");
  if (t.j === "high") r.push("used a lot at work");
  if (t.r[P.role] === 3) r.push("core for your role");
  if (unlocks[t.id]) r.push("needed by " + plural(unlocks[t.id], "other topic"));
  if (!r.length) r.push({ Learn: "new ground at your years", Revise: "worth revising at your years", Skim: "a quick skim at your years", Later: "can wait at your years" }[act(t)]);
  const s = r.join(", ");
  return s[0].toUpperCase() + s.slice(1) + ".";
}

/* ---------- matching ---------- */
const inFileOrder = (ts) => ts.slice().sort((a, b) => order0.get(a.id) - order0.get(b.id));
// Levels follow the role and the years until the person picks their own.
function suggestedLevels(a) {
  const key = a.role === "lead" ? "lead" : a.role === "firstjob" || a.to < 1 ? "junior" : a.to < 6 ? "mid" : "senior";
  return SITE.targets[key].levels;
}
const levelsOf = (a) => a.levels || suggestedLevels(a);
const usualAreas = (a) => D.blocks.filter((b) => D.topics.some((t) => t.b === b.id && t.e.includes(a.role))).map((b) => b.id);
const areasOf = (a) => a.areas || usualAreas(a);
const fitsRole = (t, a) => !!t.r[a.role] || t.e.includes(a.role);
const fitsLevel = (t, a) => levelsOf(a).includes(t.l) || (a.last !== "" && t.y && t.y > +a.last);
// Everything the answers ask for, before looking at areas.
const pool = (a) => D.topics.filter((t) => fitsLevel(t, a) && (a.mode === "must" ? t.e.includes(a.role) : fitsRole(t, a)) && (!a.asked || t.i === "high"));
const matched = (a) => { const areas = new Set(areasOf(a)); return pool(a).filter((t) => areas.has(t.b)); };
// The built sheet: what matched, minus what was removed, plus what was added by hand.
function sheetList() {
  if (!S.sheet) return [];
  const have = new Set(matched(S.sheet).map((t) => t.id));
  Object.keys(S.added).forEach((id) => { if (byId[id]) have.add(id); });
  return inFileOrder([...have].filter((id) => !S.hidden[id]).map((id) => byId[id]));
}
const costOf = (t) => t.h * COST[act(t)];
const hoursOf = (ts) => ts.filter((t) => !finished(t.id)).reduce((a, t) => a + costOf(t), 0);
// Lay the hours end to end in study order. A topic sits in the week it starts in, so long ones run over.
function weeks(list, cap) {
  const out = [];
  let used = 0;
  for (const t of studyOrder(list)) {
    const week = Math.floor(used / cap + 1e-9) + 1;
    if (!out.length || out[out.length - 1].from !== week) out.push({ from: week, topics: [] });
    out[out.length - 1].topics.push(t);
    used += costOf(t);
  }
  const total = Math.ceil(used / cap - 1e-9);
  out.forEach((g, i) => { g.to = i + 1 < out.length ? out[i + 1].from - 1 : Math.max(total, g.from); });
  return out;
}
const weekTotal = (list) => (list.length ? weeks(list, P.hw).slice(-1)[0].to : 0);
const weekName = (w) => (w.from === w.to ? "Week " + w.from : "Weeks " + w.from + " to " + w.to);
// The sheet cut into headed groups, the way it is arranged right now.
function groupsOf(list) {
  if (!list.length) return [];
  if (S.arrange === "week") return weeks(list, P.hw).map((w) => ({ key: "w" + w.from, name: weekName(w), topics: w.topics, to: w.to }));
  if (S.arrange === "order") return [{ key: "order", name: "In study order", topics: studyOrder(list), flat: true }];
  // The areas a role begins with come first.
  const first = ((SITE.start_with || {})[P.role] || []).map((id) => section[id].b);
  return [...D.blocks].sort((x, y) => first.includes(y.id) - first.includes(x.id))
    .map((b) => ({ key: b.id, name: b.title, topics: list.filter((t) => t.b === b.id), area: b.id })).filter((g) => g.topics.length);
}

/* ---------- progress ---------- */
const itemDone = (t, u) => finished(t.id) || !!S.ticks[t.id + "." + u[0]];
const doneCount = (ts) => ts.filter((t) => finished(t.id)).length;
const percent = (ts) => (ts.length ? Math.floor((doneCount(ts) * 100) / ts.length) : 0);
function setStatus(t, value) {
  if (!value) {
    delete S.status[t.id];
    t.u.forEach((u) => delete S.ticks[t.id + "." + u[0]]);
  } else S.status[t.id] = value;
}
function tickItem(t, u, on) {
  if (on) {
    S.ticks[t.id + "." + u[0]] = true;
    if (itemsShown(t).every((x) => S.ticks[t.id + "." + x[0]])) S.status[t.id] = "done";
    else if (!S.status[t.id]) S.status[t.id] = "learning";
  } else {
    if (finished(t.id)) {
      t.u.forEach((x) => { S.ticks[t.id + "." + x[0]] = true; });
      S.status[t.id] = "learning";
    }
    delete S.ticks[t.id + "." + u[0]];
  }
}
// Practice problems above the chosen levels are left out.
const itemsShown = (t) => t.u.filter((u) => !(u[3] && !levelsOf(P).includes(u[2])));

/* ---------- DOM helpers ---------- */
function el(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs || {}) {
    const v = attrs[k];
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith("on")) e[k] = v;
    else if (k === "class") e.className = v;
    else if (k === "checked" || k === "value") e[k] = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  kids.flat(Infinity).forEach((c) => { if (c !== null && c !== undefined && c !== false) e.append(c); });
  return e;
}
const then = (fn) => (ev) => { fn(ev); render(); };
// A real radio or checkbox, hidden behind its own drawn label, so keyboards and screen readers still work.
function choice(type, name, value, on, body, fn, cls) {
  return el("label", { class: "choice " + (cls || "") },
    el("input", { type, name, value, "data-k": name + ":" + value, checked: on, onchange: then((e) => fn(e.target.checked)) }),
    el("span", { class: "face" }, body));
}
function check(key, label, on, fn) {
  return el("label", { class: "check" }, el("input", { type: "checkbox", "data-k": key, checked: !!on, onchange: then((e) => fn(e.target.checked)) }), el("span", null, label));
}
function button(key, label, fn, cls) {
  return el("button", { type: "button", class: cls || "link", "data-k": key, onclick: then(fn) }, label);
}
function bar(pct, label) {
  return el("span", { class: "bar", role: "progressbar", "aria-label": label, "aria-valuenow": pct, "aria-valuemin": 0, "aria-valuemax": 100 },
    el("span", { style: "transform:scaleX(" + pct / 100 + ")" }));
}
function repoLink(path, label) {
  const repo = String(SITE.repo || "").replace(/\/$/, "");
  return repo.startsWith("https://") ? el("a", { href: repo + path, target: "_blank", rel: "noopener" }, label) : null;
}

// A practice problem shows its difficulty and a link. Without a stored address it searches for the name.
function problemLink(u) {
  if (!u[3] && !u[4]) return null;
  const href = u[4] || "https://www.google.com/search?q=" + encodeURIComponent("leetcode " + u[1]);
  return el("span", { class: "prob" }, u[3] ? el("span", { class: "diff " + u[3] }, u[3]) : null,
    el("a", { href, target: "_blank", rel: "noopener", "aria-label": (u[4] ? "Open " : "Search for ") + u[1] }, u[4] ? "solve" : "search"));
}
function metaLine(t) {
  const a = act(t);
  return el("span", { class: "meta" },
    el("span", { class: "do " + a.toLowerCase() }, a), " · " + LEVELS[t.l] + " · " + t.h + " h",
    t.i === "high" ? " · asked often" : "",
    isNew(t) ? el("span", { class: "newer" }, " · new to you") : null,
    t.v ? " · " + t.v + (t.p ? " preview" : "") : null);
}
function extra(t) {
  return el("div", { class: "extra" },
    t.note ? el("p", { class: "note" }, t.note) : null,
    el("p", null, why(t)),
    t.n.length ? el("p", null, "Learn first: " + t.n.map((n) => byId[n].t).join(", ") + ".") : null,
    t.li.length ? el("ul", { class: "links" }, t.li.map(([title, url]) => el("li", null, el("a", { href: url, target: "_blank", rel: "noopener" }, title)))) : null);
}
function add(t) { delete S.hidden[t.id]; if (!matched(S.sheet).includes(t)) S.added[t.id] = true; }
function remove(t) { delete S.added[t.id]; if (matched(S.sheet).includes(t)) S.hidden[t.id] = true; }
// One topic. "tick" rows are on the sheet. "offer" rows can be added to it. "browse" rows are on All topics.
function row(t, kind, where) {
  const key = "row:" + t.id, open = !!S.open[key], done = finished(t.id);
  const items = itemsShown(t), ticked = items.filter((u) => itemDone(t, u)).length;
  const onSheet = kind === "browse" && S.sheet && sheetList().includes(t);
  return el("li", { class: "row " + kind + (done ? " done" : "") },
    el("div", { class: "line" },
      kind === "tick" ? el("input", { type: "checkbox", "data-k": "done:" + t.id, checked: done, "aria-label": "Done: " + t.t, onchange: then((e) => setStatus(t, e.target.checked ? "done" : "")) }) : null,
      el("div", { class: "main" },
        el("button", { type: "button", class: "title", "data-k": key, "aria-expanded": String(open), onclick: then(() => { open ? delete S.open[key] : (S.open[key] = true); }) },
          el("span", { class: "chev", "aria-hidden": "true" }), el("span", null, t.t)),
        metaLine(t),
        !done && ticked ? el("span", { class: "part num" }, ticked + " of " + items.length) : null,
        S.status[t.id] === "known" ? el("span", { class: "part" }, "knew it") : null,
        where ? el("span", { class: "where" }, where) : null),
      kind !== "tick" && S.sheet ? button("add:" + t.id, onSheet ? "Remove" : "Add", () => (onSheet ? remove(t) : add(t)), "btn small" + (onSheet ? " on" : "")) : null),
    open ? el("div", { class: "detail" },
      el("ul", { class: "items" }, items.map((u) => el("li", null, check("item:" + t.id + u[0], u[1], itemDone(t, u), (v) => tickItem(t, u, v)), problemLink(u)))),
      extra(t),
      el("p", { class: "rowlinks" },
        S.status[t.id] === "known" ? button("unknow:" + t.id, "I do not know this yet", () => setStatus(t, "")) : button("know:" + t.id, "I already know this", () => setStatus(t, "known")),
        kind === "tick" ? button("remove:" + t.id, "Remove from sheet", () => remove(t)) : null,
        repoLink("/edit/main/" + section[t.s].file, "Edit on GitHub"))) : null);
}
// A heading that opens and closes its rows.
function group(key, name, count, side, body, openByDefault) {
  const open = S.open["g:" + key] === undefined ? openByDefault : S.open["g:" + key];
  return el("section", { class: "grp" },
    el("h2", null, el("button", { type: "button", "data-k": "grp:" + key, "data-grp": key, "aria-expanded": String(open), onclick: then(() => { S.open["g:" + key] = !open; }) },
      el("span", { class: "chev", "aria-hidden": "true" }), el("span", { class: "gname" }, name), side, el("span", { class: "gcount num" }, count))),
    open ? body() : null);
}

/* ---------- build view: the form ---------- */
const yearsNow = new Date().getFullYear();
function setRole(k) { S.p.role = k; S.p.areas = null; S.p.levels = null; }
function toggled(list, v, on) { const s = new Set(list); on ? s.add(v) : s.delete(v); return [...s]; }
function renderBuild() {
  P = S.p;
  const p = S.p, hints = SITE.role_hints || {};
  $("f-role").replaceChildren(...Object.entries(SITE.roles).map(([k, l]) =>
    choice("radio", "role", k, p.role === k, [el("strong", null, l), hints[k] ? el("small", null, hints[k]) : null], () => setRole(k))));
  const inPool = pool(p), areas = areasOf(p);
  $("f-areas").replaceChildren(...D.blocks.map((b) => {
    const n = inPool.filter((t) => t.b === b.id).length;
    return choice("checkbox", "area", b.id, areas.includes(b.id), [b.title, el("span", { class: "num" }, num(n))],
      (on) => { S.p.areas = toggled(areasOf(S.p), b.id, on); }, "chip" + (n ? "" : " none"));
  }));
  $("f-mode").replaceChildren(...MODES.map(([k, l, hint]) => {
    const n = matched(Object.assign({}, p, { mode: k })).length;
    return choice("radio", "mode", k, p.mode === k, [el("strong", null, l, el("span", { class: "num" }, plural(n, "topic"))), el("small", null, hint)], () => { S.p.mode = k; });
  }));
  $("f-levels").replaceChildren(...LV.map((l) => choice("checkbox", "level", l, levelsOf(p).includes(l), LEVELS[l],
    (on) => { S.p.levels = LV.filter((x) => toggled(levelsOf(S.p), l, on).includes(x)); }, "chip")));
  $("f-asked").replaceChildren(check("asked", "Only topics that are often asked in interviews", p.asked, (v) => { S.p.asked = v; }));
  const years = Array.from({ length: 4 }, (_, i) => String(yearsNow - i - 1));
  $("f-last").replaceChildren(...[["", "No break"], ...years.map((y, i) => [y, "Last coded in " + y + (i === 3 ? " or before" : "")])]
    .map(([v, l]) => choice("radio", "last", v, p.last === v, l, () => { S.p.last = v; }, "chip")));
  document.querySelectorAll(".stepper").forEach((s) => {
    const k = s.dataset.num, input = s.querySelector("input");
    if (document.activeElement !== input) input.value = p[k];
  });
  const open = !!S.open.more;
  $("more-btn").setAttribute("aria-expanded", String(open));
  $("more-panel").hidden = !open;

  const list = matched(p), h = hoursOf(list), w = weekTotal(list);
  $("live").replaceChildren(...(list.length ? [
    el("strong", null, plural(list.length, "topic") + " match", el("span", { class: "sep" }, ".")), " " + hoursText(h).replace(/^./, (c) => c.toUpperCase()) + ". ",
    "At " + p.hw + " hours a week that is " + plural(w, "week") + ".",
    p.wk && w > p.wk ? el("span", { class: "over" }, " More than your " + plural(p.wk, "week") + ".") : ""
  ] : [el("strong", null, "Nothing matches."), " Pick at least one area with topics and one level."]));
  $("build").disabled = !list.length;
  $("build").textContent = S.sheet ? "Update my sheet" : "Build my sheet";
  $("have").hidden = !S.sheet;
  if (S.sheet) $("have").replaceChildren("You already have a sheet. ", el("a", { href: "#sheet" }, "Open it"));
}
function buildSheet() {
  if (S.sheet && S.sheet.role !== S.p.role) { S.added = {}; S.hidden = {}; }
  S.sheet = answers(S.p);
  Object.keys(S.open).forEach((k) => { if (k !== "more") delete S.open[k]; });
  save();
  location.hash = "sheet";
}
const MINMAX = { from: [0, 40], to: [0, 40], hw: [1, 80], wk: [0, 104] };
function setNum(k, v) {
  S.p[k] = clamp(v, MINMAX[k][0], MINMAX[k][1]);
  if (k === "from" && S.p.to < S.p.from) S.p.to = S.p.from;
  if (k === "to" && S.p.from > S.p.to) S.p.from = S.p.to;
}
function makeSteppers() {
  document.querySelectorAll(".stepper").forEach((s) => {
    const k = s.dataset.num, label = s.dataset.label, stepBy = (d) => then(() => setNum(k, S.p[k] + d));
    s.append(
      el("button", { type: "button", "data-k": "less:" + k, "aria-label": "Less: " + label, onclick: stepBy(-1) }, "−"),
      el("input", { type: "text", inputmode: "numeric", "data-k": "num:" + k, "aria-label": label, autocomplete: "off", maxlength: 3,
        oninput: (e) => { if (/^\d+$/.test(e.target.value)) { setNum(k, e.target.value); render(); } },
        onblur: (e) => { e.target.value = S.p[k]; } }),
      el("button", { type: "button", "data-k": "plus:" + k, "aria-label": "More: " + label, onclick: stepBy(1) }, "+"));
  });
}

/* ---------- sheet view ---------- */
function renderArrange() {
  document.querySelectorAll("[data-arrange]").forEach((box, i) => {
    box.replaceChildren(...ARRANGE.map(([k, l]) => choice("radio", "arrange" + i, k, S.arrange === k, l, () => { S.arrange = k; })));
  });
}
function describe(a) {
  const areas = areasOf(a);
  return [a.from === a.to ? plural(a.from, "year") : a.from + " to " + a.to + " years",
    a.mode === "must" ? "Must-study only" : "With optional topics",
    levelsOf(a).map((l) => LEVELS[l]).join(", "),
    areas.length === D.blocks.length ? "All areas" : areas.length + " of " + D.blocks.length + " areas",
    a.asked ? "Often asked only" : null, a.last ? "Back after " + a.last : null].filter(Boolean);
}
const groupKeys = [];
function renderSheet() {
  $("sheet-empty").hidden = !!S.sheet;
  $("sheet-body").hidden = !S.sheet;
  if (!S.sheet) return;
  P = S.sheet;
  const list = sheetList(), left = hoursOf(list), done = doneCount(list);
  $("sheet-title").textContent = SITE.roles[P.role] + " sheet";
  $("answers").replaceChildren(...describe(P).map((x) => el("span", null, x)));
  $("changed").hidden = JSON.stringify(answers(S.p)) === JSON.stringify(answers(P));
  const all = weekTotal(list);
  $("stats").replaceChildren(...(list.length ? [el("strong", null, plural(list.length, "topic")), ", " + hoursText(left) + " left. At " + P.hw + " hours a week the whole sheet is " + plural(all, "week") + ".",
    P.wk ? el("span", { class: all > P.wk ? "over" : "" }, all > P.wk ? " You have " + plural(P.wk, "week") + ", so the Week view marks what falls outside." : " That fits in your " + plural(P.wk, "week") + ".") : ""] : []));
  $("progress").replaceChildren(el("span", { class: "num" }, done + " of " + list.length + " done"), bar(percent(list), "Progress"));
  renderArrange();

  const groups = groupsOf(list), out = [];
  let marked = false;
  groupKeys.length = 0;
  groups.forEach((g, i) => {
    if (S.arrange === "week" && P.wk && !marked && g.to > P.wk) {
      marked = true;
      out.push(el("p", { class: "cutoff" }, "Your " + plural(P.wk, "week") + " end here. What follows does not fit."));
    }
    if (g.flat) { out.push(el("ul", { class: "rows" }, g.topics.map((t) => row(t, "tick", secFull(t.s))))); return; }
    const key = S.arrange + ":" + g.key;
    groupKeys.push(key);
    out.push(group(key, g.name, doneCount(g.topics) + " of " + g.topics.length + " done", bar(percent(g.topics), g.name), () => {
      const rows = g.topics.map((t) => row(t, "tick", S.arrange === "week" ? secFull(t.s) : section[t.s].title));
      return el("div", null, el("ul", { class: "rows" }, rows), g.area && P.mode === "must" ? optional(g.area, list) : null);
    }, i === 0));
  });
  if (!list.length) out.push(el("p", { class: "empty" }, "Your sheet is empty. Change your answers, or add topics from All topics."));
  $("rows").replaceChildren(...out);
  const anyClosed = groupKeys.some((k, i) => !(S.open["g:" + k] === undefined ? i === 0 : S.open["g:" + k]));
  $("expand").hidden = groupKeys.length < 2;
  $("expand").textContent = anyClosed ? "Open all" : "Close all";
  $("expand").onclick = then(() => groupKeys.forEach((k) => { S.open["g:" + k] = anyClosed; }));
  const gone = Object.keys(S.hidden).length;
  $("removed").replaceChildren(gone ? button("restore", "Put back " + plural(gone, "removed topic"), () => { S.hidden = {}; }) : "");
}
// Must-study first; the rest of an area stays one press away.
function optional(area, list) {
  const on = new Set(list.map((t) => t.id));
  const rest = D.topics.filter((t) => t.b === area && !on.has(t.id) && !S.hidden[t.id] && fitsRole(t, P) && fitsLevel(t, P) && (!P.asked || t.i === "high"));
  if (!rest.length) return null;
  const open = !!S.open["more:" + area];
  return el("div", { class: "optional" },
    el("button", { type: "button", class: "viewmore", "data-k": "more:" + area, "aria-expanded": String(open), onclick: then(() => { open ? delete S.open["more:" + area] : (S.open["more:" + area] = true); }) },
      open ? "Hide optional topics" : "View " + plural(rest.length, "optional topic")),
    open ? el("ul", { class: "rows" }, rest.map((t) => row(t, "offer", section[t.s].title))) : null);
}

/* ---------- all topics ---------- */
let query = "", picking = false;
const found = (t) => {
  const hay = (t.t + " " + t.u.map((u) => u[1]).join(" ") + " " + t.g.join(" ") + " " + secFull(t.s)).toLowerCase();
  return query.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
};
function renderTopics() {
  P = S.sheet || S.p;
  const asked = location.hash.slice(1).replace(/^topics-?/, "");
  if (blockOf[asked]) S.area = asked;
  const area = blockOf[S.area] ? S.area : D.blocks[0].id;
  $("area-nav").replaceChildren(...D.blocks.map((b) => el("a", { class: "chiplink", href: "#topics-" + b.id, "aria-current": !query && area === b.id ? "true" : false }, b.title)));
  $("q-clear").hidden = !query;
  $("area-now").textContent = "Area: " + (query ? "all, while searching" : blockOf[area].title);
  $("area-pick").setAttribute("aria-expanded", String(picking));
  $("area-nav").classList.toggle("open", picking);
  // Search looks everywhere and ignores levels, so nothing is hidden from it.
  const everything = Object.assign({}, P, { levels: LV });
  const saved = P;
  P = everything;
  let hits = D.topics.filter((t) => (query ? found(t) : t.b === area));
  const note = query ? plural(hits.length, "topic") + " found in all areas." + (hits.length > 60 ? " Showing the first 60." : "") : plural(hits.length, "topic") + " in " + blockOf[area].title + ".";
  $("all-note").textContent = note + (S.sheet ? "" : " Build your sheet to add topics to it.");
  let out;
  if (query) out = hits.length ? [el("ul", { class: "rows" }, hits.slice(0, 60).map((t) => row(t, "browse", secFull(t.s))))] : [el("p", { class: "empty" }, "No topic matches. Try a shorter word.")];
  else out = D.sections.filter((s) => s.b === area).map((s, i) => {
    const ts = hits.filter((t) => t.s === s.id);
    return group("all:" + s.id, s.title, plural(ts.length, "topic"), null, () => el("div", null,
      s.note ? el("p", { class: "secnote" }, s.note) : null, el("ul", { class: "rows" }, ts.map((t) => row(t, "browse")))), i === 0);
  });
  $("all").replaceChildren(...out);
  P = saved;
}

/* ---------- download view ---------- */
const exportTitle = () => SITE.roles[(S.sheet || S.p).role] + " roadmap";
function model() {
  if (!S.sheet) return [];
  P = S.sheet;
  return groupsOf(sheetList()).map((g) => ({
    h: g.name,
    topics: g.topics.map((t) => ({
      name: t.t, done: finished(t.id),
      items: S.x.items ? itemsShown(t).map((u) => ({ name: u[1], diff: u[3], url: u[4], done: itemDone(t, u) })) : []
    }))
  }));
}
const mark = (done) => (S.x.boxes ? (done ? "[x] " : "[ ] ") : "");
const tail = (i) => (i.diff ? " (" + i.diff + ")" : "");
const toMd = (m) => "# " + exportTitle() + "\n" + m.map((g) => "\n## " + g.h + "\n\n" + g.topics.map((t) =>
  "- " + mark(t.done) + t.name + t.items.map((i) => "\n  - " + mark(i.done) + (i.url ? "[" + i.name + "](" + i.url + ")" : i.name) + tail(i)).join("")).join("\n") + "\n").join("");
const esc = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const toHtml = (m) => '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + esc(exportTitle()) +
  "</title><style>body{font:16px/1.55 system-ui,sans-serif;max-width:46rem;margin:0 auto;padding:2rem 1rem;color:#17212b;background:#fff}h2{font-size:1.15rem;border-bottom:1px solid #cfd6da;padding-bottom:.25rem;margin-top:2rem}li{break-inside:avoid}</style></head><body><h1>" + esc(exportTitle()) + "</h1>" +
  m.map((g) => "<h2>" + esc(g.h) + "</h2><ul>" + g.topics.map((t) => "<li>" + esc(mark(t.done) + t.name) + (t.items.length ? "<ul>" + t.items.map((i) => "<li>" + esc(mark(i.done)) + (i.url ? '<a href="' + esc(i.url) + '">' + esc(i.name) + "</a>" : esc(i.name)) + esc(tail(i)) + "</li>").join("") + "</ul>" : "") + "</li>").join("") + "</ul>").join("") + "</body></html>\n";

function loadScript(src) {
  return new Promise((ok, no) => {
    if (window.jspdf) return ok();
    document.head.append(el("script", { src, onload: ok, onerror: no }));
  });
}
async function fontData(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(url);
  const bytes = new Uint8Array(await res.arrayBuffer());
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
async function makePdf(m) {
  await loadScript("vendor/jspdf.umd.min.js");
  const doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4", compress: true });
  let font = "helvetica", strong = "bold";
  try {
    const [r, b] = await Promise.all([fontData("fonts/pdf/Geist-Regular.ttf"), fontData("fonts/pdf/Geist-SemiBold.ttf")]);
    doc.addFileToVFS("r.ttf", r); doc.addFont("r.ttf", "Geist", "normal");
    doc.addFileToVFS("b.ttf", b); doc.addFont("b.ttf", "Geist", "bold");
    font = "Geist"; strong = "bold";
  } catch (e) { /* keep the built-in font */ }
  const W = 210, H = 297, M = 18, bottom = H - 18;
  let y = M + 4;
  const room = (need) => { if (y + need > bottom) { doc.addPage(); y = M; } };
  const write = (text, x, size, weight, lead, box, url) => {
    doc.setFont(font, weight); doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, W - M - x - (box === undefined ? 0 : 5));
    lines.forEach((line, i) => {
      room(lead);
      if (box !== undefined && i === 0) {
        doc.setDrawColor(90); doc.setLineWidth(0.2); doc.rect(x, y - 2.6, 2.8, 2.8);
        if (box) { doc.line(x + 0.5, y - 1.2, x + 1.2, y - 0.5); doc.line(x + 1.2, y - 0.5, x + 2.3, y - 2); }
      }
      doc.text(line, x + (box === undefined ? 0 : 5), y);
      if (url) doc.link(x + (box === undefined ? 0 : 5), y - lead + 1.2, doc.getTextWidth(line), lead, { url });
      y += lead;
    });
  };
  doc.setTextColor(23, 33, 43);
  write(exportTitle(), M, 20, strong, 9);
  y += 2;
  for (const g of m) {
    room(22);
    y += 4;
    write(g.h, M, 12.5, strong, 6);
    doc.setDrawColor(190); doc.setLineWidth(0.25); doc.line(M, y - 3.5, W - M, y - 3.5);
    y += 2;
    for (const t of g.topics) {
      room(t.items.length ? 11 : 5);
      if (!S.x.boxes) { doc.setFillColor(23, 33, 43); doc.circle(M + 1, y - 1.2, 0.55, "F"); }
      write(t.name, S.x.boxes ? M : M + 4, 10.5, t.items.length ? strong : "normal", 4.8, S.x.boxes ? t.done : undefined);
      for (const i of t.items) write((S.x.boxes ? "" : "– ") + i.name + tail(i), M + (S.x.boxes ? 5 : 7), 9.5, "normal", 4.3, S.x.boxes ? i.done : undefined, i.url);
      if (t.items.length) y += 1.2;
    }
  }
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p += 1) {
    doc.setPage(p); doc.setFont(font, "normal"); doc.setFontSize(8); doc.setTextColor(110);
    doc.text(SITE.name, M, H - 10);
    doc.text(p + " / " + pages, W - M, H - 10, { align: "right" });
  }
  return doc.output("blob");
}

/* ---------- saving files (also works inside a sandboxed preview) ---------- */
const host = window.claude && window.claude.use ? window.claude.use("downloads").catch(() => null) : null;
function say(id, text) { $(id).textContent = text; }
async function saveFile(filename, data, type, msg) {
  try {
    if (host) {
      const dl = await host;
      if (!dl) { say(msg, "Downloads are not available in this view. Copy as text still works."); return; }
      await dl.save({ filename, data });
    } else {
      const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type }));
      const a = el("a", { href: url, download: filename });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
    say(msg, "Saved " + filename + ".");
  } catch (e) {
    say(msg, e && e.code === "declined" ? "Not saved." : "The file could not be saved. Try again.");
  }
}
const fileBase = () => exportTitle().toLowerCase().replace(/[^a-z0-9]+/g, "-");

function renderExport() {
  renderArrange();
  $("x-inc").replaceChildren(check("x:items", "Include sub-points", S.x.items, (v) => { S.x.items = v; }), check("x:boxes", "Add tick boxes", S.x.boxes, (v) => { S.x.boxes = v; }));
  const m = model();
  const line = (x) => [S.x.boxes ? el("span", { class: "box" + (x.done ? " full" : ""), role: "img", "aria-label": x.done ? "done" : "not done" }) : null,
    x.url ? el("a", { href: x.url, target: "_blank", rel: "noopener" }, x.name) : x.name, x.diff ? tail(x) : null];
  $("x-controls").hidden = !S.sheet;
  $("paper").className = "paper" + (S.x.boxes ? " boxes" : "");
  $("paper").replaceChildren(el("h1", null, S.sheet ? exportTitle() : "No sheet yet"), ...(m.length ? m.flatMap((g) => [el("h2", null, g.h),
    el("ul", null, g.topics.map((t) => el("li", null, line(t), t.items.length ? el("ul", null, t.items.map((i) => el("li", null, line(i)))) : null)))])
    : [el("p", null, "Build your sheet first, then download it here.")]));
  ["dl-pdf", "dl-html", "dl-md", "copy"].forEach((id) => { $(id).disabled = !m.length; });
}

/* ---------- page ---------- */
function route() {
  const h = location.hash.slice(1);
  if (h === "sheet" || h === "tracker") return "sheet";
  if (h === "export" || h === "about") return h;
  if (h.startsWith("topics")) return "topics";
  return "build";
}
function render() {
  const key = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : null;
  const v = route();
  ["build", "sheet", "topics", "export", "about"].forEach((n) => { $("view-" + n).hidden = n !== v; });
  document.querySelectorAll("#nav a").forEach((a) => { a.dataset.view === (v === "export" ? "sheet" : v) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  if (v === "build") renderBuild(); else if (v === "sheet") renderSheet(); else if (v === "topics") renderTopics(); else if (v === "export") renderExport();
  P = S.sheet || S.p;
  const list = sheetList();
  $("navcount").textContent = doneCount(list) ? (percent(list) || "<1") + "%" : "";
  if (key) {
    const again = document.querySelector('[data-k="' + CSS.escape(key) + '"]');
    if (again && again !== document.activeElement) again.focus({ preventScroll: true });
  }
  save();
}
function systemDark() { return matchMedia("(prefers-color-scheme: dark)").matches; }
function themeLabel() {
  const now = document.documentElement.getAttribute("data-theme") || (systemDark() ? "dark" : "light");
  $("theme").textContent = now === "dark" ? "Light mode" : "Dark mode";
  return now;
}

function start() {
  makeSteppers();
  themeLabel();
  $("theme").onclick = () => {
    S.theme = themeLabel() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", S.theme);
    themeLabel(); save();
  };
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", themeLabel);
  $("form").onsubmit = (e) => e.preventDefault();
  $("build").onclick = () => { if (matched(S.p).length) buildSheet(); };
  $("form").onkeydown = (e) => { if (e.key === "Enter" && e.target.tagName === "INPUT") e.preventDefault(); };
  $("areas-all").onclick = then(() => { S.p.areas = D.blocks.map((b) => b.id); });
  $("areas-usual").onclick = then(() => { S.p.areas = null; });
  $("more-btn").onclick = then(() => { S.open.more = !S.open.more; });
  $("q").oninput = (e) => { query = e.target.value.trim(); render(); };
  $("q-clear").onclick = () => { query = ""; $("q").value = ""; render(); $("q").focus(); };
  $("area-nav").onclick = (e) => { if (e.target.closest("a")) { query = ""; picking = false; $("q").value = ""; setTimeout(render); } };
  $("area-pick").onclick = () => { picking = !picking; render(); };
  $("skip").onclick = (e) => { e.preventDefault(); $("main").setAttribute("tabindex", "-1"); $("main").focus(); };
  $("dl-md").onclick = () => saveFile(fileBase() + ".md", toMd(model()), "text/markdown", "x-msg");
  $("dl-html").onclick = () => saveFile(fileBase() + ".html", toHtml(model()), "text/html", "x-msg");
  $("dl-pdf").onclick = async () => {
    const b = $("dl-pdf");
    b.disabled = true; b.textContent = "Making the PDF";
    try { await saveFile(fileBase() + ".pdf", await makePdf(model()), "application/pdf", "x-msg"); }
    catch (e) { say("x-msg", "The PDF could not be made. Download the web page and print it instead."); }
    b.disabled = false; b.textContent = "Download PDF";
  };
  $("copy").onclick = () => {
    const text = toMd(model()), box = $("x-raw");
    const manual = () => { box.hidden = false; box.value = text; box.focus(); box.select(); say("x-msg", "Select all and copy."); };
    try { navigator.clipboard.writeText(text).then(() => say("x-msg", "Copied."), manual); } catch (e) { manual(); }
  };
  $("backup-save").onclick = () => saveFile("roadmap-backup.json", JSON.stringify({ app: "roadmap", v: 2, state: S }), "application/json", "backup-msg");
  $("backup-file").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const o = JSON.parse(await file.text());
      if (o.app !== "roadmap" || !o.state) throw new Error("not a backup");
      S = merge(o.state);
      render();
      say("backup-msg", "Loaded your backup.");
    } catch (err) { say("backup-msg", "That file is not a backup from this site."); }
    e.target.value = "";
  };
  const links = [repoLink("/blob/main/TOPICS.md", "All topics as one list"), repoLink("/issues", "Suggest a topic or report a mistake")].filter(Boolean);
  $("footlinks").replaceChildren(...links.flatMap((a, i) => (i ? [" · ", a] : [a])));
  const about = [repoLink("/issues", "Suggest a change on GitHub"), repoLink("/tree/main/content", "Read the content files")].filter(Boolean);
  $("about-links").replaceChildren(...about.flatMap((a, i) => (i ? [" · ", a] : [a])));
  let last = route();
  addEventListener("hashchange", () => {
    const now = route();
    render();
    if (now !== last) scrollTo(0, 0);
    last = now;
  });
  render();
}
start();
