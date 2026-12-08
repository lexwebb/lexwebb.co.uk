import { getCollection, type CollectionEntry } from 'astro:content';
import { publicGithubUrl } from './github-repo';

export type ProjectEntry = CollectionEntry<'projects'> & {
  href: string;
  githubUrl?: string;
};

export async function getProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects');
  const enriched = await Promise.all(
    projects.map(async (project) => ({
      ...project,
      href: `/projects/${project.id}`,
      githubUrl: await publicGithubUrl(project.data.repo),
    })),
  );

  return enriched.sort((a, b) => a.data.order - b.data.order);
}

export async function getProject(slug: string): Promise<ProjectEntry | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.id === slug);
}
