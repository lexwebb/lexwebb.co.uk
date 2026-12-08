/**
 * Normalize `owner/repo` or a github.com URL into `owner/repo`.
 */
export function parseGithubRepo(input?: string): string | null {
  if (!input) return null;
  const trimmed = input.trim().replace(/\.git$/, '');
  if (/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/github\.com[/:]([^/]+\/[^/]+)/i);
  return match?.[1]?.replace(/\.git$/, '') ?? null;
}

export function githubRepoUrl(repo?: string): string | undefined {
  const slug = parseGithubRepo(repo);
  return slug ? `https://github.com/${slug}` : undefined;
}

/**
 * Resolve whether a GitHub `owner/repo` (or github.com URL) is private.
 * Fails closed (treat as private) when the API can't confirm public.
 */
export async function isGithubRepoPrivate(repo?: string): Promise<boolean> {
  const slug = parseGithubRepo(repo);
  if (!slug) return true;

  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'lexwebb.co.uk',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(`https://api.github.com/repos/${slug}`, { headers });
    if (res.status === 404) return true;
    if (!res.ok) return true;
    const data = (await res.json()) as { private?: boolean };
    return Boolean(data.private);
  } catch {
    return true;
  }
}

/** Public outbound GitHub link, or undefined when the repo is private/unknown. */
export async function publicGithubUrl(repo?: string): Promise<string | undefined> {
  const url = githubRepoUrl(repo);
  if (!url) return undefined;
  if (await isGithubRepoPrivate(repo)) return undefined;
  return url;
}
