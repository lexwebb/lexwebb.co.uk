# lexwebb writing reference

## Frontmatter

```yaml
---
title: "Plain title"
summary: "One grounded sentence: what happened / why bother reading."
date: YYYY-MM-DD
repo: owner/name          # optional
tags: [ai, tooling]       # from shared set only; max 2
featured: false
commits: []               # or list of { sha, message, url? }
work: false               # true = day-job, keep non-proprietary
draft: false
---
```

- `summary`: conversational, not a SEO keyword string
- `work: true`: strip employer internals; describe outcomes in public language
- Commit URLs only for **public** repos (private → empty `commits`)
- Never use em dashes (`—`) in any field or body copy
- `tags`: only values from `src/data/writing-tags.ts` (`ai`, `tooling`, `homelab`, `hardware`, `gaming`, `linux`). Max 2. Prefer tags other posts already use; do not invent project-name tags.

## Gold-example traits (homelab post)

- Opens with annoyance and a practical test (“back the same day”)
- Explains cost as money *and* feeling, without drama
- Sections are activities/outcomes, not system components
- Lists appear only when they clarify “what sits where”
- Ends with “so far” and an imperfect acceptance test
- Length: enough to walk through the story once, not a series bible

## Bad → better

| Bad | Better |
|---|---|
| “Own the process that owns the weights.” | “I got tired of not knowing which binary was running.” |
| “The honest question was whether I trusted myself…” | “Could I make the desk box reliable instead of ‘hope it boots’?” |
| “Two engines is a tax on the control plane.” | “I was implementing everything twice and calling it pragmatism.” |
| Long PipeWire/trait architecture tour | “The dongle said the headset was on. It wasn’t. That lie wasted hours.” |

## Optional research

Before drafting, light context only:

- README first paragraphs
- A handful of recent commits for *story*, not citation spam
- Existing project page under `src/content/projects/` if one exists

Do not paste ADRs or ticket trails into the essay.
