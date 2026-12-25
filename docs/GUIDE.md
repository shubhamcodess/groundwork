# Groundwork: how to edit, run and deploy

Groundwork is a static site. Text files in `content/` hold the topics, `build.py` turns them into a
folder called `dist/`, and `dist/` is the whole website. There is no server and no database.

## 1. What you need

- Python 3.10 or newer
- Git
- Node.js is optional. The GitHub workflow uses it to check `app.js` for syntax errors.

```
pip install -r requirements.txt
```

## 2. Where things are

| Path | What it is | Edit it to |
|---|---|---|
| `content/site.yaml` | name, heading, roles, form defaults, levels, years rules, addresses | rename, add a role, tune the rules |
| `content/essentials.yaml` | must-study list per role | change what is shown first |
| `content/<area>/` | one folder per area, one file per section | add or correct topics |
| `src/index.html` | page structure and the About text | change wording |
| `src/styles.css` | colours, fonts, layout | change the look (see `docs/design.md`) |
| `src/app.js` | everything the page does | change behaviour |
| `src/og.png` | picture shown when the link is shared | replace with your own, 1200 x 630 |
| `build.py` | checks content and writes `dist/` | rarely |
| `.github/workflows/pages.yml` | builds and deploys on GitHub | rarely |

`dist/` and `TOPICS.md` are written by the build. Do not edit them by hand.

## 3. Common edits

The full field list is in [`content/README.md`](../content/README.md).

**Add a topic.** Open the section file, copy a topic, change it:

```yaml
  - id: idempotency-keys
    title: Idempotency keys
    level: core              # foundation, core, advanced, expert
    interview: high          # high, medium, low
    job: high
    tags: [api, distributed]
    items:
      - Why retries duplicate
      - Storing the key and the result
```

**Show it first for a role.** Add its id to `content/essentials.yaml`:

```yaml
backend:
  add:
    apis.http: [http, rest-design, idempotency-keys]
```

**Add a section.** Add `content/<area>/NN-name.yaml` with `section`, `title`, `roles` and `topics`.
`NN` sets the order.

**Add an area.** Add a folder with `_block.yaml` (`title`, `short`, `order`) and at least one section.

**Add a role.** Add it under `roles` in `site.yaml`, give it a list in `essentials.yaml`, and either set
its weight in each section's `roles` or borrow another role's weights:

```yaml
role_weights_from:
  data: {role: backend, except: [java, spring]}
```

**Choose what a role starts with.** `start_with` in `site.yaml` lists the sections that come first
in the study order and the week plan.

**Add links to a topic.**

```yaml
    links:
      - {title: "Official guide", url: "https://example.com/guide"}
```

Keep an `id` once the site is public. Visitors' saved progress is matched to it.

## The pages and what controls them

| Page | What a visitor does | Edit in |
|---|---|---|
| **Build** | answers the form, sees a live count, presses **Build my sheet** | `site.yaml` for roles, hints, first-visit answers and suggested levels |
| **My sheet** | ticks topics, arranges by area, week or study order, opens optional topics | `essentials.yaml` for what counts as must-study |
| **Download or print** | PDF, web page, Markdown or plain text | `src/app.js` |
| **All topics** | searches everything and adds topics to the sheet | the files in `content/` |

The sheet changes only when the visitor presses the button. Changing an answer afterwards shows a note
on the sheet until they press **Update my sheet**.

## 4. Run it on your machine

```
python build.py --serve
```

Open http://localhost:8000. After an edit, stop it with Ctrl+C and run it again.

If the content has a mistake, the build stops and lists each one with the file and topic:

```
Build stopped. 1 problem(s):

  - content/db/04-indexing.yaml, topic 'How an index works': 'level' must be one of foundation, core, advanced, expert
```

## 5. Build the static site

```
python build.py
```

The result is in `dist/`. You can upload that folder to any static host. The build puts the styles inside
the page and adds a short stamp to the script addresses, so visitors get new files after a redeploy.

## 6. Deploy on GitHub Pages

One time:

1. Create a repository on GitHub and push this project to its `main` branch:

```
git init -b main
git add .
git commit -m "Groundwork"
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. In `content/site.yaml`, set both addresses, commit and push:

```yaml
repo: "https://github.com/<you>/<repo>"
url: "https://<you>.github.io/<repo>"
```

`repo` adds the "Edit on GitHub" links. `url` adds the share preview and `sitemap.xml`.

After that, every push to `main` checks the content, builds and deploys. A pull request builds without
deploying, so mistakes show before they are merged. Progress is in the repository's **Actions** tab.

`TOPICS.md` is the readable list of every topic. `build.py` rewrites it, so after editing topics on your
machine, run the build and commit it with your change.

## 7. Deploy somewhere else

Any static host works.

- Build command: `pip install -r requirements.txt && python build.py`
- Output folder: `dist`

For your own domain, follow the host's steps and set `url` to that domain.

## 8. If something is wrong

| What you see | What to do |
|---|---|
| Workflow fails at "python build.py" | Open the log. It names the file and topic. |
| Workflow fails at deploy | Check that Pages **Source** is **GitHub Actions**. |
| Page is blank | Run `python build.py --serve` and check the browser console. |
| An old version still shows | Reload once. Script and style addresses change on each real change. |
| Progress disappeared | It lives in the browser. Use **My sheet > Download backup** before clearing data. |
