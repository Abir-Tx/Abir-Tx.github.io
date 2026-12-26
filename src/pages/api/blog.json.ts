import type { APIRoute } from 'astro';
import { getPosts, json, postMeta } from '../../lib/blog';

export const GET: APIRoute = async () => json((await getPosts()).map(postMeta));
