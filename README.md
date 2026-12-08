# lexwebb.co.uk

Personal site for Lex Southin-Webb. Astro + MDX, Swiss-grid design, static output for Cloudflare Pages.

## Stack

- Astro (static) + MDX content collections
- React island for the phone nav / writing filters
- Plain CSS tokens from the design handoff
- Self-hosted Fontsource fonts

## Develop

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```

Output is `dist/`.

### Cloudflare Pages

Build command: `pnpm install && pnpm build`  
Output directory: `dist`  
Project name: `lexwebb-co-uk` (see `wrangler.toml`)

1. `npx wrangler login`
2. `npx wrangler pages project create lexwebb-co-uk`
3. Add GitHub secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` so `.github/workflows/deploy-pages.yml` can deploy
4. In Cloudflare DNS for `lexwebb.co.uk`, point the apex/`www` to the Pages project

## Content

- Home work: `src/data/work.ts`
- Projects: `src/content/projects/*.mdx` → `/projects/[slug]` (GitHub links only when the repo is public)
- Writing posts: `src/content/writing/*.mdx`
- CV: `src/content/cv.md`

### Draft a post from git history

```bash
pnpm draft-post <owner/repo|/local/path> <from>..<to>
pnpm draft-post lexwebb/quartermaster abc123..HEAD --gather-only
```

With `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` set, the script drafts MDX body text. Without a key (or with `--gather-only`) it writes a gather-only draft with `draft: true`.
