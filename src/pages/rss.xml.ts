import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { getPosts, postHtml, postUrl } from '../lib/blog';

export const GET: APIRoute = async () =>
  rss({
    title: `${site.name}: blog`,
    description: 'Posts on Linux, networking, automation and software.',
    site: site.url,
    customData: '<language>en</language>',
    items: await Promise.all(
      (await getPosts()).map(async (post) => ({
        title: post.data.title,
        description: post.data.summary,
        link: postUrl(post),
        pubDate: post.data.publishedAt,
        categories: post.data.tags,
        content: await postHtml(post),
      })),
    ),
  });
