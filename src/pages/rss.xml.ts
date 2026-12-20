import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts, postPath } from '../lib/posts';
import { SITE, withBase } from '../lib/site';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  const site = new URL(withBase('/'), context.site ?? import.meta.env.SITE);

  return rss({
    title: SITE.name,
    description: SITE.description,
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: postPath(post.id),
    })),
    customData: `<language>${SITE.language}</language>`,
    trailingSlash: true,
  });
}
