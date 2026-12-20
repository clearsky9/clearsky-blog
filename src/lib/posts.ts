import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './site';

export type Post = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => data.draft !== true);

  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function postPath(id: string): string {
  return withBase(`posts/${id}/`);
}

export interface CategorySummary {
  name: string;
  count: number;
}

export function getCategorySummaries(posts: Post[]): CategorySummary[] {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const category of post.data.categories) {
      counts.set(category, (counts.get(category) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function postsInCategory(posts: Post[], category: string): Post[] {
  return posts.filter((post) => post.data.categories.includes(category));
}

export function categoryPath(name: string): string {
  return withBase(`categories/${encodeURIComponent(name)}/`);
}

export interface PostYearGroup {
  year: number;
  posts: Post[];
}

export function groupPostsByYear(posts: Post[]): PostYearGroup[] {
  const groups = new Map<number, Post[]>();

  for (const post of posts) {
    const year = post.data.pubDate.getUTCFullYear();
    const group = groups.get(year) ?? [];
    group.push(post);
    groups.set(year, group);
  }

  return [...groups.entries()]
    .map(([year, group]) => ({ year, posts: group }))
    .sort((a, b) => b.year - a.year);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateCompact(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

export function readingMinutes(body?: string): number {
  const count = (body ?? '').replace(/\s/g, '').length;
  return Math.max(1, Math.ceil(count / 300));
}
