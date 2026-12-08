#!/usr/bin/env node
/**
 * Gather commit history for a repo range and draft an MDX writing post.
 *
 * Usage:
 *   pnpm draft-post <repo> <from>..<to>
 *   pnpm draft-post lexwebb/quartermaster abc123..HEAD
 *   pnpm draft-post /path/to/local/repo v1.0.0..HEAD --gather-only
 *
 * Env:
 *   OPENAI_API_KEY or ANTHROPIC_API_KEY: enables LLM draft step
 *   DRAFT_POST_MODEL: optional model override
 *   GH_TOKEN / GITHUB_TOKEN: optional for GitHub API enrichment
 */

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

type Commit = {
  sha: string;
  message: string;
  url?: string;
  stats?: string;
};

type Bundle = {
  repo: string;
  range: string;
  gatheredAt: string;
  commits: Commit[];
  prs: Array<{ number: number; title: string; body: string; url: string }>;
};

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const writingDir = join(root, 'src/content/writing');

function usage(): never {
  console.error(`Usage: pnpm draft-post <repo> <from>..<to> [--gather-only]

Examples:
  pnpm draft-post lexwebb/quartermaster abc1234..HEAD
  pnpm draft-post ~/src/quartermaster v0.6.0..HEAD --gather-only
`);
  process.exit(1);
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 72);
}

function run(cmd: string, args: string[], cwd?: string): string {
  return execFileSync(cmd, args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function resolveRepoPath(repoArg: string): { localPath: string; repoSlug: string } {
  if (existsSync(repoArg)) {
    const localPath = resolve(repoArg);
    let repoSlug = localPath.split('/').filter(Boolean).at(-1) ?? 'repo';
    try {
      const remote = run('git', ['remote', 'get-url', 'origin'], localPath);
      const match = remote.match(/github\.com[:/](.+?)(?:\.git)?$/);
      if (match?.[1]) repoSlug = match[1];
    } catch {
      // keep folder name
    }
    return { localPath, repoSlug };
  }

  if (!repoArg.includes('/')) {
    console.error(`Repo must be owner/name or a local path. Got: ${repoArg}`);
    process.exit(1);
  }

  const candidates = [
    join(process.env.HOME ?? '', 'src', repoArg.split('/')[1]!),
    join(process.env.HOME ?? '', 'src', repoArg.replace('/', '-')),
  ];
  const localPath = candidates.find((path) => existsSync(join(path, '.git')));
  if (!localPath) {
    console.error(
      `Could not find a local clone for ${repoArg}. Pass a local path, or clone it under ~/src.`,
    );
    process.exit(1);
  }
  return { localPath, repoSlug: repoArg };
}

function gatherCommits(localPath: string, range: string, repoSlug: string): Commit[] {
  const log = run(
    'git',
    ['log', '--format=%H%x09%s', '--stat', range],
    localPath,
  );
  if (!log) return [];

  const commits: Commit[] = [];
  let current: Commit | null = null;
  const statLines: string[] = [];

  const flush = () => {
    if (!current) return;
    current.stats = statLines.join('\n').trim() || undefined;
    commits.push(current);
    current = null;
    statLines.length = 0;
  };

  for (const line of log.split('\n')) {
    if (/^[0-9a-f]{40}\t/.test(line)) {
      flush();
      const [sha, ...rest] = line.split('\t');
      current = {
        sha: sha!,
        message: rest.join('\t'),
        url: `https://github.com/${repoSlug}/commit/${sha}`,
      };
      continue;
    }
    if (current) statLines.push(line);
  }
  flush();
  return commits;
}

async function gatherPullRequests(
  repoSlug: string,
  commits: Commit[],
): Promise<Bundle['prs']> {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (!token || commits.length === 0) return [];

  const shas = commits.map((c) => c.sha).slice(0, 20);
  const prs: Bundle['prs'] = [];
  for (const sha of shas) {
    const res = await fetch(
      `https://api.github.com/repos/${repoSlug}/commits/${sha}/pulls`,
      {
        headers: {
          Accept: 'application/vnd.github.groot-preview+json',
          Authorization: `Bearer ${token}`,
          'User-Agent': 'lexwebb-draft-post',
        },
      },
    );
    if (!res.ok) continue;
    const data = (await res.json()) as Array<{
      number: number;
      title: string;
      body: string | null;
      html_url: string;
    }>;
    for (const pr of data) {
      if (prs.some((existing) => existing.number === pr.number)) continue;
      prs.push({
        number: pr.number,
        title: pr.title,
        body: pr.body ?? '',
        url: pr.html_url,
      });
    }
  }
  return prs;
}

function frontmatterYaml(bundle: Bundle, title: string, summary: string): string {
  const lines = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `summary: ${JSON.stringify(summary)}`,
    `date: ${new Date().toISOString().slice(0, 10)}`,
    `repo: ${bundle.repo}`,
    'tags: []',
    'featured: false',
    'commits:',
    ...bundle.commits.slice(0, 12).map(
      (c) =>
        `  - sha: ${c.sha.slice(0, 7)}\n    message: ${JSON.stringify(c.message)}\n    url: ${c.url}`,
    ),
    'work: false',
    'draft: true',
    '---',
    '',
  ];
  return lines.join('\n');
}

function gatherOnlyMarkdown(bundle: Bundle): string {
  const title = `[Draft] ${bundle.repo} ${bundle.range}`;
  const summary = `Auto-gathered draft from ${bundle.commits.length} commits in ${bundle.range}.`;
  const body = [
    `<!-- Gather-only draft. Re-run without --gather-only (with an API key) or rewrite by hand. -->`,
    '',
    '## Commits',
    '',
    ...bundle.commits.map(
      (c) =>
        `- \`${c.sha.slice(0, 7)}\` ${c.message}${c.stats ? `\n\n\`\`\`\n${c.stats}\n\`\`\`` : ''}`,
    ),
    '',
    ...(bundle.prs.length
      ? [
          '## Pull requests',
          '',
          ...bundle.prs.map(
            (pr) => `### #${pr.number} ${pr.title}\n\n${pr.body}\n\n${pr.url}`,
          ),
        ]
      : []),
  ].join('\n');

  return `${frontmatterYaml(bundle, title, summary)}${body}\n`;
}

async function draftWithLlm(bundle: Bundle): Promise<string | null> {
  const openai = process.env.OPENAI_API_KEY;
  const anthropic = process.env.ANTHROPIC_API_KEY;
  if (!openai && !anthropic) return null;

  const prompt = `You are drafting a personal engineering blog post in MDX for lexwebb.co.uk.
Write in a direct first-person voice. No hype. Explain what changed and why.
Return ONLY the MDX body (no frontmatter). Use ## headings. Include one short pull quote as a markdown blockquote if it fits.
Include a fenced code block only if it clarifies a command or config.

Repo: ${bundle.repo}
Range: ${bundle.range}
Commits JSON:
${JSON.stringify(bundle.commits.slice(0, 30), null, 2)}
PRs JSON:
${JSON.stringify(bundle.prs.slice(0, 10), null, 2)}
`;

  if (anthropic) {
    const model = process.env.DRAFT_POST_MODEL || 'claude-sonnet-4-5-20250929';
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': anthropic,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        max_tokens: 2500,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    if (!res.ok) {
      console.error('Anthropic draft failed:', await res.text());
      return null;
    }
    const data = (await res.json()) as {
      content: Array<{ type: string; text?: string }>;
    };
    return data.content.map((part) => part.text ?? '').join('\n').trim();
  }

  const model = process.env.DRAFT_POST_MODEL || 'gpt-4.1';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      Authorization: `Bearer ${openai}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
    }),
  });
  if (!res.ok) {
    console.error('OpenAI draft failed:', await res.text());
    return null;
  }
  const data = (await res.json()) as {
    choices: Array<{ message: { content: string } }>;
  };
  return data.choices[0]?.message.content?.trim() ?? null;
}

async function main() {
  const args = process.argv.slice(2).filter((arg) => arg !== '--');
  const gatherOnly = args.includes('--gather-only');
  const positional = args.filter((arg) => !arg.startsWith('--'));
  if (positional.length < 2) usage();

  const [repoArg, range] = positional;
  if (!repoArg || !range || !range.includes('..')) usage();

  const { localPath, repoSlug } = resolveRepoPath(repoArg);
  const commits = gatherCommits(localPath, range, repoSlug);
  if (commits.length === 0) {
    console.error(`No commits found for range ${range} in ${localPath}`);
    process.exit(1);
  }

  const prs = await gatherPullRequests(repoSlug, commits);
  const bundle: Bundle = {
    repo: repoSlug,
    range,
    gatheredAt: new Date().toISOString(),
    commits,
    prs,
  };

  mkdirSync(writingDir, { recursive: true });
  const slugBase = slugify(`${repoSlug.split('/').at(-1)}-${range.replace(/\./g, '-')}`);
  const slug = slugBase || `draft-${Date.now()}`;
  const outPath = join(writingDir, `${slug}.mdx`);

  let markdown: string;
  if (gatherOnly) {
    markdown = gatherOnlyMarkdown(bundle);
  } else {
    const body = await draftWithLlm(bundle);
    if (!body) {
      console.warn('No API key / LLM draft unavailable; writing gather-only MDX.');
      markdown = gatherOnlyMarkdown(bundle);
    } else {
      const titleMatch = body.match(/^#\s+(.+)$/m);
      const title = titleMatch?.[1]?.trim() || `Notes from ${repoSlug}`;
      const summary =
        body
          .replace(/^#\s+.+$/m, '')
          .replace(/```[\s\S]*?```/g, '')
          .split('\n')
          .map((line) => line.trim())
          .find((line) => line.length > 40)?.slice(0, 180) ||
        `Drafted from ${commits.length} commits in ${range}.`;
      const cleanedBody = body.replace(/^#\s+.+$/m, '').trim();
      markdown = `${frontmatterYaml(bundle, title, summary)}${cleanedBody}\n`;
    }
  }

  writeFileSync(outPath, markdown, 'utf8');
  console.log(`Wrote ${outPath}`);
  console.log(`Commits: ${commits.length}; PRs: ${prs.length}; draft: true`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
