import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts, json, postHtml, postMeta, type Post } from '../../../lib/blog';

export const getStaticPaths = (async () =>
  (await getPosts()).map((post) => ({
    params: { slug: post.id },
    props: { post },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: Post }> = async ({ props }) =>
  json({ ...postMeta(props.post), html: await postHtml(props.post) });
