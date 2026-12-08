import { useMemo, useState } from 'react';

export type FilterPost = {
  id: string;
  href: string;
  title: string;
  summary: string;
  repo?: string;
  tags: string[];
  readingTime: string;
};

type Props = {
  posts: FilterPost[];
  repos: string[];
  tags: string[];
};

export default function WritingFilter({ posts, repos, tags }: Props) {
  const [repo, setRepo] = useState('all');
  const [tag, setTag] = useState('all');

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const repoOk = repo === 'all' || post.repo === repo;
      const tagOk = tag === 'all' || post.tags.includes(tag);
      return repoOk && tagOk;
    });
  }, [posts, repo, tag]);

  return (
    <div className="writing-filter">
      <div className="controls">
        <label className="type-meta">
          Repo
          <select
            className="type-meta"
            value={repo}
            onChange={(event) => setRepo(event.target.value)}
          >
            <option value="all">All</option>
            {repos.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="type-meta">
          Tag
          <select
            className="type-meta"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
          >
            <option value="all">All</option>
            {tags.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="type-body empty">No posts match these filters.</p>
      ) : (
        <div className="grid">
          {filtered.map((post) => (
            <a key={post.id} className="post-card" href={post.href}>
              {post.repo && <p className="type-meta repo">{post.repo}</p>}
              <h3 className="type-h3 link-title">{post.title}</h3>
              <p className="type-body summary">{post.summary}</p>
              <p className="type-meta reading">{post.readingTime}</p>
            </a>
          ))}
        </div>
      )}

      <style>{`
        .writing-filter {
          display: flex;
          flex-direction: column;
          gap: var(--s-5);
        }

        .controls {
          display: flex;
          flex-wrap: wrap;
          gap: var(--s-4);
        }

        label {
          display: flex;
          flex-direction: column;
          gap: var(--s-2);
          color: var(--muted);
        }

        select {
          min-height: 44px;
          border: 1px solid var(--ink);
          background: var(--paper);
          padding: var(--s-2) var(--s-3);
          color: var(--ink);
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--gutter);
        }

        .post-card {
          display: flex;
          flex-direction: column;
          gap: var(--s-3);
          border: 2px solid var(--ink);
          padding: 28px;
          color: inherit;
          text-decoration: none;
          height: 100%;
        }

        .repo,
        .reading,
        .summary {
          color: var(--muted);
          margin: 0;
        }

        .summary {
          flex: 1;
        }

        .empty {
          color: var(--muted);
          margin: 0;
        }

        @media (max-width: 1023px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
