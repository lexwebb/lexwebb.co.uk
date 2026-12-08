import { getCollection, type CollectionEntry } from 'astro:content';
import { formatReadingTime, readingTimeFromText } from './reading-time';

export type WritingPost = CollectionEntry<'writing'> & {
  readingTime: string;
  readingMinutes: number;
};

export async function getPublishedPosts(): Promise<WritingPost[]> {
  const posts = await getCollection('writing', ({ data }) => !data.draft);
  return posts
    .map((post) => {
      const minutes = readingTimeFromText(post.body ?? '');
      return {
        ...post,
        readingMinutes: minutes,
        readingTime: formatReadingTime(minutes),
      };
    })
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function getFeaturedPost(posts: WritingPost[]): WritingPost | undefined {
  return posts.find((post) => post.data.featured) ?? posts[0];
}

export { githubRepoUrl as repoUrl } from './github-repo';
