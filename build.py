#!/usr/bin/env python3
"""Build the site from content/ into dist/, and refresh TOPICS.md.

    pip install -r requirements.txt
    python build.py            # build
    python build.py --serve    # build, then serve dist/ on http://localhost:8000
    python build.py --plain    # build without the ?v= cache stamps

The build stops with a list of problems if a content file has a mistake.
"""
import functools, glob, hashlib, http.server, json, os, re, shutil, sys

import yaml

ROOT = os.path.dirname(os.path.abspath(__file__))
CONTENT, SRC, DIST = (os.path.join(ROOT, d) for d in ("content", "src", "dist"))
LEVELS = ["foundation", "core", "advanced", "expert"]
PRIORITY = ["high", "medium", "low"]
KINDS = ["concept", "practice", "tool"]
ACTIONS = ["Learn", "Revise", "Skim", "Later"]
HOURS_PER_ITEM = {"foundation": 0.25, "core": 0.5, "advanced": 0.75, "expert": 0.75}
DIFFICULTY = {"easy": ("foundation", 0.33), "medium": ("core", 0.75), "hard": ("advanced", 1.25)}
# one item line:  Name [easy|medium|hard] ^ | https://link      (everything after the name is optional)
ITEM = re.compile(r"^(?P<name>.*?)(?:\s+\[(?P<diff>easy|medium|hard)\])?(?P<deeper>\s*\^)?(?:\s+\|\s+(?P<url>\S+))?$")
TOPIC_FIELDS = {"id", "title", "level", "interview", "job", "kind", "since", "year", "source",
                "preview", "needs", "roles", "tags", "items", "links", "hours", "note"}

problems = []


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def load(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return yaml.safe_load(fh) or {}
    except yaml.YAMLError as err:
        problems.append(f"{os.path.relpath(path, ROOT)}: not valid YAML\n    {err}")
        return {}


def check_roles(roles, where, known):
    if not isinstance(roles, dict):
        problems.append(f"{where}: 'roles' must look like {{backend: 3, lead: 1}}")
        return {}
    for key, weight in roles.items():
        if key not in known:
            problems.append(f"{where}: unknown role '{key}'. Roles are listed in content/site.yaml")
        if weight not in (0, 1, 2, 3):
            problems.append(f"{where}: role weight for '{key}' must be 0, 1, 2 or 3")
    return roles


def add_essentials(topics, roles):
    """Mark each topic with the roles that must study it, from content/essentials.yaml."""
    lists = load(os.path.join(CONTENT, "essentials.yaml"))
    done = {}

    def resolve(role, seen):
        if role in done:
            return done[role]
        spec = lists.get(role) or {}
        where = f"content/essentials.yaml, {role}"
        base = spec.get("base")
        chosen = set()
        if base:
            if base not in lists or base in seen:
                problems.append(f"{where}: 'base: {base}' must name another role, without loops")
            else:
                chosen = set(resolve(base, seen + [role]))
        for action in ("drop", "add"):
            for sid, names in (spec.get(action) or {}).items():
                for name in names:
                    tid = f"{sid}.{name}"
                    if tid not in topics:
                        problems.append(f"{where}: '{tid}' does not exist")
                    elif action == "add":
                        chosen.add(tid)
                    else:
                        chosen.discard(tid)
        done[role] = chosen
        return chosen

    for topic in topics.values():
        topic["e"] = []
    for role in lists:
        if role not in roles:
            problems.append(f"content/essentials.yaml: unknown role '{role}'")
            continue
        for tid in resolve(role, []):
            topics[tid]["e"].append(role)


def read_content():
    site = load(os.path.join(CONTENT, "site.yaml"))
    for row in site.get("experience", []):
        for level in LEVELS:
            if row.get(level) not in ACTIONS:
                problems.append(f"content/site.yaml: experience row below {row.get('below')}: "
                                f"'{level}' must be one of {', '.join(ACTIONS)}")
    roles = site.get("roles", {})

    blocks = []
    for folder in sorted(glob.glob(os.path.join(CONTENT, "*", ""))):
        meta = load(os.path.join(folder, "_block.yaml"))
        bid = os.path.basename(os.path.normpath(folder))
        blocks.append((meta.get("order", 999), bid, meta, folder))
    blocks.sort(key=lambda b: (b[0], b[1]))

    data = {"site": site, "blocks": [], "sections": [], "topics": []}
    topics = {}
    for _, bid, meta, folder in blocks:
        data["blocks"].append({"id": bid, "title": meta.get("title", bid), "short": meta.get("short") or meta.get("title", bid)})
        for path in sorted(glob.glob(os.path.join(folder, "[!_]*.yaml"))):
            rel = os.path.relpath(path, ROOT).replace(os.sep, "/")
            sec = load(path)
            if not sec:
                continue
            if "section" not in sec or "title" not in sec:
                problems.append(f"{rel}: needs 'section' and 'title' at the top")
                continue
            sid = f"{bid}.{sec['section']}"
            data["sections"].append({"id": sid, "b": bid, "title": sec["title"], "file": rel, "note": str(sec.get("note", ""))})
            base_roles = check_roles(sec.get("roles", {}), rel, roles)
            for number, raw in enumerate(sec.get("topics") or [], 1):
                if not isinstance(raw, dict) or not raw.get("title"):
                    problems.append(f"{rel}: topic number {number} needs a 'title'")
                    continue
                tid = f"{sid}.{raw.get('id') or slug(raw['title'])}"
                where = f"{rel}, topic '{raw['title']}'"
                for field in set(raw) - TOPIC_FIELDS:
                    problems.append(f"{where}: unknown field '{field}'")
                if tid in topics:
                    problems.append(f"{where}: id '{tid}' is used twice")
                level = raw.get("level")
                if level not in LEVELS:
                    problems.append(f"{where}: 'level' must be one of {', '.join(LEVELS)}")
                    level = "core"
                for field in ("interview", "job"):
                    if raw.get(field, "medium") not in PRIORITY:
                        problems.append(f"{where}: '{field}' must be high, medium or low")
                kind = raw.get("kind", "concept")
                if kind not in KINDS:
                    problems.append(f"{where}: 'kind' must be one of {', '.join(KINDS)}")
                items, item_hours = [], 0.0
                for entry in raw.get("items") or []:
                    if not isinstance(entry, str):
                        problems.append(f'{where}: item {entry!r} must be plain text. Put quotes around it')
                        continue
                    part = ITEM.match(entry.strip())
                    name, diff, url = part["name"].strip(), part["diff"] or "", part["url"] or ""
                    if url and not url.startswith("https://"):
                        problems.append(f"{where}: the link after '|' for '{name}' must start with https://")
                    if diff:
                        item_level, spent = DIFFICULTY[diff]
                    else:
                        item_level = LEVELS[min(LEVELS.index(level) + 1, 3)] if part["deeper"] else level
                        spent = HOURS_PER_ITEM[level]
                    item_hours += spent
                    if any(slug(name) == i[0] for i in items):
                        problems.append(f"{where}: item '{name}' is listed twice")
                    items.append([slug(name), name, item_level, diff, url])
                if not items:
                    problems.append(f"{where}: add at least one line under 'items'")
                links = raw.get("links") or []
                for link in links:
                    if not (isinstance(link, dict) and link.get("title")
                            and str(link.get("url", "")).startswith("https://")):
                        problems.append(f"{where}: each link needs 'title' and an https 'url'")
                hours = raw.get("hours") or max(1.0, round(
                    (item_hours + (1 if kind == "practice" else 0)) * 2) / 2)
                needs = []
                for need in raw.get("needs") or []:
                    dots = str(need).count(".")
                    needs.append(need if dots == 2 else f"{bid}.{need}" if dots == 1 else f"{sid}.{need}")
                weights = check_roles(raw.get("roles", base_roles), where, roles)
                topics[tid] = {
                    "id": tid, "s": sid, "b": bid, "t": str(raw["title"]), "l": level,
                    "i": raw.get("interview", "medium"), "j": raw.get("job", "medium"),
                    "v": str(raw.get("since", "")), "p": bool(raw.get("preview")), "y": raw.get("year"),
                    "n": needs, "r": weights, "g": [str(t) for t in raw.get("tags") or []], "k": kind,
                    "h": hours, "u": items, "note": str(raw.get("note", "")), "li": [[l.get("title"), l.get("url")] for l in links
                                                   if isinstance(l, dict)],
                    "_where": where,
                }

    for topic in topics.values():
        for need in topic["n"]:
            if need not in topics:
                problems.append(f"{topic['_where']}: 'needs' points to '{need}', which does not exist")
    state = {}

    def walk(tid, trail):
        if state.get(tid) == 1:
            problems.append("topics need each other in a loop: " + " -> ".join(trail[trail.index(tid):] + [tid]))
            return
        if state.get(tid) == 2 or tid not in topics:
            return
        state[tid] = 1
        for need in topics[tid]["n"]:
            walk(need, trail + [tid])
        state[tid] = 2

    for tid in topics:
        walk(tid, [])
    borrow = site.get("role_weights_from") or {}
    for role, rule in borrow.items():
        if role not in roles or rule.get("role") not in roles:
            problems.append(f"content/site.yaml: role_weights_from '{role}' must name roles listed under 'roles'")
            continue
        for topic in topics.values():
            if role not in topic["r"]:
                topic["r"] = {**topic["r"], role: 0 if topic["b"] in rule.get("except", [])
                              else topic["r"].get(rule["role"], 0)}
    sections = {t["s"] for t in topics.values()}
    for role, first in (site.get("start_with") or {}).items():
        unknown = [s for s in first if s not in sections]
        if role not in roles or unknown:
            problems.append(f"content/site.yaml: start_with '{role}' must name a role and existing sections {unknown}")
    add_essentials(topics, roles)
    for topic in topics.values():
        topic.pop("_where")
        data["topics"].append(topic)
    return data


def write_topics_md(data):
    site = data["site"]
    out = [f"# {site['name']}: every topic", "",
           "This file is written by `build.py`. Edit the files in `content/` instead.", "",
           "★ marks topics often asked in interviews.", ""]
    for block in data["blocks"]:
        out += [f"## {block['title']}", ""]
        for section in (s for s in data["sections"] if s["b"] == block["id"]):
            out += [f"### {section['title']}", ""]
            if section["note"]:
                out += [section["note"], ""]
            for topic in (t for t in data["topics"] if t["s"] == section["id"]):
                parts = [(f"[{u[1]}]({u[4]})" if u[4] else u[1]) + (f" ({u[3]})" if u[3] else "") for u in topic["u"]]
                note = f" *{topic['note']}*" if topic["note"] else ""
                out.append(f"- **{topic['t']}**{' ★' if topic['i'] == 'high' else ''} "
                           f"({topic['l']}): " + ", ".join(parts) + "." + note)
            out.append("")
    with open(os.path.join(ROOT, "TOPICS.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(out))


def write_dist(name, text):
    with open(os.path.join(DIST, name), "w", encoding="utf-8") as fh:
        fh.write(text)


def main():
    data = read_content()
    if problems:
        print(f"Build stopped. {len(problems)} problem(s):\n")
        print("\n".join(f"  - {p}" for p in problems))
        sys.exit(1)
    shutil.copytree(SRC, DIST, dirs_exist_ok=True)
    payload = json.dumps(data, separators=(",", ":"), ensure_ascii=False).replace("</", "<\\/")
    with open(os.path.join(DIST, "data.js"), "w", encoding="utf-8") as fh:
        fh.write("window.ROADMAP=" + payload + ";\n")
    index = os.path.join(DIST, "index.html")
    with open(index, encoding="utf-8") as fh:
        html = fh.read()
    name, heading, summary = (data["site"][k].replace("&", "&amp;").replace("<", "&lt;").replace('"', "&quot;")
                              for k in ("name", "heading", "summary"))
    url = str(data["site"].get("url") or "").rstrip("/")
    head = ""
    if url.startswith("https://"):
        safe = url.replace("&", "&amp;").replace('"', "&quot;")
        head = (f'\n<link rel="canonical" href="{safe}/">\n<meta property="og:url" content="{safe}/">'
                f'\n<meta property="og:image" content="{safe}/og.png">\n<meta name="twitter:card" content="summary_large_image">')
        write_dist("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n'
                   f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{safe}/</loc></url></urlset>\n')
        write_dist("robots.txt", f"User-agent: *\nAllow: /\nSitemap: {url}/sitemap.xml\n")
    html = (html.replace("{{name}}", name).replace("{{heading}}", heading).replace("{{summary}}", summary)
            .replace("{{head}}", head))
    # The styles go inside the page, so it can never show up unstyled.
    with open(os.path.join(SRC, "styles.css"), encoding="utf-8") as fh:
        html = html.replace('<link rel="stylesheet" href="styles.css">', "<style>\n" + fh.read() + "</style>")
    if "--plain" not in sys.argv:
        # A changed file gets a new address, so returning visitors never see a stale copy after a redeploy.
        for asset in ("data.js", "app.js"):
            with open(os.path.join(DIST, asset), "rb") as fh:
                stamp = hashlib.sha256(fh.read()).hexdigest()[:8]
            html = html.replace(f'"{asset}"', f'"{asset}?v={stamp}"')
    write_dist("index.html", html)
    write_dist("404.html", html)
    write_topics_md(data)
    print(f"Built {len(data['topics'])} topics, {sum(len(t['u']) for t in data['topics'])} items, "
          f"{len(data['sections'])} sections into dist/")
    if "--serve" in sys.argv:
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=DIST)
        print("Serving http://localhost:8000  (Ctrl+C to stop)")
        http.server.ThreadingHTTPServer(("127.0.0.1", 8000), handler).serve_forever()


if __name__ == "__main__":
    main()
