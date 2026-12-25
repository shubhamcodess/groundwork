# Editing the topics

Everything on the site comes from this folder. Change a file, push to `main`, and the site rebuilds.

```
content/
  site.yaml            site name, heading, roles, levels and years rules
  essentials.yaml      the must-study list for each role
  java/                one folder per block
    _block.yaml        block title and order
    07-collections.yaml   one file per section
```

## Add a topic

Copy an existing topic, paste it in the same file, and change the words.

```yaml
  - id: virtual-threads            # short and unique in the section; keep it once published
    title: Virtual threads
    level: advanced                # foundation, core, advanced, expert
    interview: high                # high, medium, low
    job: medium                    # high, medium, low
    needs: [threads]               # topics to learn first (optional)
    tags: [concurrency]            # themes that cut across sections
    items:
      - How they are scheduled
      - Pinning ^                  # ^ marks an item one level deeper than the topic
```

`needs` takes `topic` (same section), `section.topic` (same block) or `block.section.topic`.

Practice problems take a difficulty and a link:

```yaml
    note: "Spot it: the input is sorted."   # a short hint shown with the topic
    items:
      - "Two Sum [easy] | https://leetcode.com/problems/two-sum/"
      - "3Sum [medium]"                      # without a link the site offers a search
```

A section may also have a `note` under `title`, and `_block.yaml` a `short` name for headings.

Optional fields:

| Field | What it does |
|---|---|
| `kind` | `concept` (default), `practice` or `tool` |
| `since` | version label, for example `Java 21` |
| `year` | year it arrived, used for "back from a break" |
| `preview` | `true` if the feature is not final |
| `source` | page that supports the version claim |
| `links` | articles and videos: `[{title: Guide, url: "https://..."}]` |
| `roles` | override the section's role weights, 0 (skip) to 3 (core) |
| `hours` | override the estimate |

Text that contains `: ` or starts with a symbol needs quotes: `"Records: what they generate"`.

## Choose what is must-study

`essentials.yaml` lists topic ids per role. These make up "Must-study only" on the form. Remove an id and
the topic moves under "View optional topics" on the sheet. A role can start from another with `base`, then `add` and `drop`.

## Correct or move a topic

Edit it in place. To move it, cut it from one file and paste it into another. People's saved
progress is matched by block, section and `id`, so moving or renaming an `id` resets that one topic for them.

## Add a section or a block

Add a `NN-name.yaml` file with `section`, `title`, `roles` and `topics`. For a new block, add a folder
with a `_block.yaml` (`title`, `order`) and at least one section.

## Check your change

```
python build.py --serve
```

The build stops and lists every mistake with the file and topic name.
