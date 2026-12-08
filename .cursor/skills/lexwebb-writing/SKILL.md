---
name: lexwebb-writing
description: >-
  Drafts and revises lexwebb.co.uk writing posts in Lex's plain, exploratory
  voice. Use when writing or rewriting blog posts, MDX under src/content/writing,
  or when the user asks for a site essay, learnings piece, or post draft.
---

# lexwebb.co.uk writing

Write personal essays about building things: grounded, useful, a bit longer than a blurb. Not tech specs, not LinkedIn wisdom.

**Gold example (voice + length):** [src/content/writing/homelab-without-a-paas.mdx](../../../src/content/writing/homelab-without-a-paas.mdx)

For anti-patterns and frontmatter details, see [reference.md](reference.md).

## Hard gate

Do **not** draft the post until discovery is done (or the user pasted answers / said skip).

1. Ask the discovery questions (below).
2. Optionally pull light context from git/README. Do not dump it into the draft.
3. Outline in one short bullet list; get a nod if the topic is big or sensitive.
4. Write the MDX file under `src/content/writing/`.
5. Rebuild if a local preview is expected.

## Discovery

Ask these up front. Prefer one short message with all of them (numbered). Do not interrogate forever. If answers are thin, ask one follow-up, then draft.

1. **What** do you want to write about? (project, incident, decision, stretch of work)
2. **Why this, why now?** What sparked it?
3. **Cool / key bits** worth lingering on? (moments, constraints, outcomes; not a component list)
4. **What went wrong**, annoyed you, or surprised you?
5. **What changed** in how you work or think? Plain language.
6. **Audience assumption:** stranger on the internet, not a teammate who knows the repo.
7. **Work or personal?** Anything that must stay non-proprietary / vague?
8. **Repo** (`owner/name` if any)? Public Built-from commits, or private (no commit sidebar)?
9. **Length:** ~homelab (longer essay) unless they ask shorter.
10. **Must include / must avoid** (names, vendors, numbers, screenshots, links)?

If they already answered some in-thread, do not re-ask. Mark known and only ask the gaps.

## Voice rules

- **Down to earth.** First person, short sentences mixed with normal ones. Sound like Lex explaining to a friend, not keynoting.
- **Exploration / learnings.** Why it mattered, what grated, what you tried, what you’d repeat. Story over inventory.
- **Concrete but light on jargon.** Name a tool when it helps the story. Do not tour the architecture.
- **Longer than a summary.** Several sections with room to breathe (homelab-length is the default target).
- **No self-important tone.** Avoid manifesto energy, fake profundity, and “the real lesson was my courage.”
- **No pull-quote morals** unless a short line earns it in context. Default off.
- **No hero framing.** Prefer “I got fed up” / “this annoyed me” / “so far” over “I embarked on a journey.”
- **No em dashes (—).** Ever. Use commas, periods, colons, parentheses, or a plain hyphen in compound words. Rewrite the clause instead of faking a dash with `--`.

### Ban list (rewrite if you draft these)

- Em dashes (`—`), including in titles, summaries, and commit message display copy
- One-off tags (project names, specific libs). Use the shared set in `src/data/writing-tags.ts` only, max 2
- Stack inventories, mermaid/ASCII architecture for their own sake
- ADRs, epic numbers, ticket IDs in the body (commits belong in frontmatter only)
- “Ownership,” “control plane,” “blast radius,” “ritual,” “north star” used as flex words
- LinkedIn cadences: “The honest question was…”, “That shifted how I thought…”, “What I learned:” as a sermon header
- Ending on a tidy moral instead of an open “so far”

## Structure

Typical shape (adapt freely):

1. Cold open: situation + irritation or curiosity  
2. What wasn’t working / what you wanted  
3. What you actually did (selective detail)  
4. Messy middle or tradeoffs  
5. So far: provisional, not triumphant  

Headings should sound human (`Make it repeatable`, not `Implementation`).

## Shipping the file

- Path: `src/content/writing/<slug>.mdx`
- Frontmatter: see [reference.md](reference.md)
- Only one `featured: true` post site-wide unless the user says otherwise
- Private repos: set `repo`, leave `commits: []` (Built from is hidden when private)
- Public repos: optional real commits with `sha` / `message` / `url` for Built from
- After write: `pnpm build` when they care about preview; don’t commit unless asked
