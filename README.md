# Groundwork

Study what matters for your next role. Answer a few questions and get a study sheet matched to your role,
experience and time, for developer interviews and job switches. No account. Progress stays in your browser.

**Open the site: https://shubhamcodess.github.io/groundwork**

![The form: pick a role, years, areas, levels and time](docs/screenshots/form.png)

## How to use it

1. **Answer the form:** role, years of experience, areas, levels and hours a week.
2. **Press Build my sheet:** you get the must-study topics for your role, or those plus optional ones.
3. **Study and tick:** arrange the sheet by area, week or study order, and open a topic for its sub-points.
4. **Take it with you:** download a PDF, web page or Markdown list.

![A study sheet with progress, arranged by area](docs/screenshots/sheet.png)

## What is covered

Java, Spring and Spring Boot, databases, data structures and algorithms with practice problems, code design,
system design, APIs, messaging and security, Git, CI/CD, Docker and Kubernetes, cloud, production engineering,
AI engineering (Python, PyTorch, model training, fine-tuning, inference, retrieval and agents), forward deployed
engineering, computer foundations, frontend (from HTML and CSS to frontend system design and machine coding)
and interview skills.

Roles: Java backend, Java full stack, frontend, software development engineer, AI engineer, forward deployed
engineer, backend lead, DevOps and cloud, and first job. [All topics as one list](TOPICS.md).

Levels, "asked often" marks, problem difficulty and hours are estimates.

## Change the content

Topics are plain text files in [`content/`](content/README.md). The must-study list for each role is
[`content/essentials.yaml`](content/essentials.yaml). Edit a file, push to `main`, and the site rebuilds.
Corrections and suggestions are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Run it on your machine

```
pip install -r requirements.txt
python build.py --serve
```

Then open http://localhost:8000.

## How it builds

`build.py` checks the content files and writes the whole static site to `dist/`. There is no framework and no
package install beyond PyYAML. [The workflow](.github/workflows/pages.yml) runs it on every push to `main`
and publishes `dist/` to GitHub Pages; pull requests are built but not published. See
[the guide](docs/GUIDE.md) for editing, hosting elsewhere and troubleshooting.

| Path | What is in it |
|---|---|
| `content/` | topics and site settings |
| `src/` | the page: HTML, CSS, one script, fonts, the PDF library |
| `build.py` | checks the content and writes `dist/` and `TOPICS.md` |
| `docs/` | the guide, design rules and screenshots |

## Credits

Fonts: Geist, Geist Mono and Bricolage Grotesque (SIL Open Font License, see `src/fonts/`).
PDF export: jsPDF (MIT, see `src/vendor/`).

Practice problems link to LeetCode. The problem lists were checked for coverage against the MIT-licensed
Tech Interview Handbook and coding-interview-patterns.
