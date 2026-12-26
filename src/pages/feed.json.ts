import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { getPosts, json, postHtml, postUrl } from '../lib/blog';

/** JSON Feed 1.1: https://www.jsonfeed.org/version/1.1/ */
export const GET: APIRoute = async () =>
  json(
    {
      version: 'https://jsonfeed.org/version/1.1',
      title: `${site.name}: blog`,
      home_page_url: new URL('/blog/', site.url).href,
      feed_url: new URL('/feed.json', site.url).href,
      description: 'Posts on Linux, networking, automation and software.',
      language: 'en',
      authors: [{ name: site.name, url: site.url }],
      items: await Promise.all(
        (await getPosts()).map(async (post) => ({
          id: postUrl(post),
          url: postUrl(post),
          external_url: post.data.canonicalUrl,
          title: post.data.title,
          summary: post.data.summary,
          content_html: await postHtml(post),
          date_published: post.data.publishedAt.toISOString(),
          date_modified: post.data.updatedAt?.toISOString(),
          tags: post.data.tags,
        })),
      ),
    },
    'application/feed+json',
  );
