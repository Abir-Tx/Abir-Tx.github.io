import { getContainerRenderer } from '@astrojs/mdx/container-renderer';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getCollection, render, type CollectionEntry } from 'astro:content';
import Callout from '../components/Callout.astro';
import { site } from '../config/site';

export type Post = CollectionEntry<'blog'>;

/** Components every post can use without importing them. */
export const mdxComponents = { Callout };

/** Newest first. Drafts are included only by the dev server. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort(
    (a, b) =>
      b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf() || a.id.localeCompare(b.id),
  );
}

export const postPath = (post: Post) => `/blog/${post.id}/`;
export const postUrl = (post: Post) => new URL(postPath(post), site.url).href;

/** At 200 words a minute, rounded up. */
export function readingTimeMinutes(post: Post): number {
  const words = (post.body ?? '').replace(/<[^>]+>/g, ' ').match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu);
  return Math.max(1, Math.ceil((words?.length ?? 0) / 200));
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
export const formatDate = (date: Date) => dateFormat.format(date);

/** Metadata shared by both JSON endpoints. Fields a post leaves out are null. */
export function postMeta(post: Post) {
  const { data } = post;
  return {
    slug: post.id,
    title: data.title,
    summary: data.summary,
    url: postUrl(post),
    publishedAt: data.publishedAt.toISOString(),
    updatedAt: data.updatedAt?.toISOString() ?? null,
    tags: data.tags,
    category: data.category ?? null,
    featured: data.featured,
    canonicalUrl: data.canonicalUrl ?? null,
    readingTimeMinutes: readingTimeMinutes(post),
  };
}

let container: Promise<AstroContainer> | undefined;

/**
 * The rendered post body for use off-site: links are absolute, and styling that
 * depends on this site's CSS is removed. Code blocks keep only their language.
 */
export async function postHtml(post: Post): Promise<string> {
  container ??= loadRenderers([getContainerRenderer()]).then((renderers) =>
    AstroContainer.create({ renderers }),
  );
  const { Content } = await render(post);
  const html = await (await container).renderToString(Content, {
    props: { components: mdxComponents },
  });
  return html
    .replace(/^<!DOCTYPE html>/i, '')
    .replace(/(<[^>]+\s(?:href|src)=")(\/(?!\/)[^"]*)/g, (_, tag, path) => tag + new URL(path, site.url).href)
    .replace(
      /<pre class="astro-code[^>]*data-language="([^"]*)"[^>]*><code>([\s\S]*?)<\/code><\/pre>/g,
      (_, language, code) =>
        `<pre><code data-language="${language}">${code.replace(/<\/?span[^>]*>/g, '')}</code></pre>`,
    )
    .replace(/(<[^>]+?) class="[^"]*"/g, '$1')
    .trim();
}

export const json = (data: unknown, type = 'application/json') =>
  new Response(JSON.stringify(data, null, 2), {
    headers: { 'Content-Type': `${type}; charset=utf-8` },
  });
