import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per publication. The Markdown body is the abstract.
 * Leave out any optional field you cannot verify; the page omits it.
 */
const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['journal', 'conference', 'book-chapter', 'preprint']),
    authors: z.array(z.string()).min(1),
    venue: z.string(),
    year: z.number().int(),
    /** Used only to order entries within a year. */
    date: z.coerce.date(),
    location: z.string().optional(),
    series: z.string().optional(),
    volume: z.string().optional(),
    issue: z.string().optional(),
    pages: z.string().optional(),
    publisher: z.string().optional(),
    bibtex: z.string().optional(),
    links: z
      .object({
        doi: z.url().optional(),
        /** Full URL, or a root-relative path such as /papers/name.pdf */
        pdf: z.string().optional(),
        code: z.url().optional(),
        slides: z.string().optional(),
      })
      .default({}),
  }),
});

const researchAreas = defineCollection({
  loader: file('./src/content/research-areas.yaml'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    problem: z.string(),
    summary: z.string(),
    publications: z.array(reference('publications')).default([]),
  }),
});

const projects = defineCollection({
  loader: file('./src/content/projects.yaml'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    /** A range such as 2021–2023, or a single year. */
    years: z.union([z.string(), z.number()]).transform(String),
    release: z.string().optional(),
    /** Shows an "Active" badge. */
    active: z.boolean().default(false),
    /** Shows the project on the home page. */
    featured: z.boolean().default(false),
    repo: z.url().optional(),
    privateRepo: z.boolean().default(false),
    site: z.url().optional(),
  }),
});

/** YAML reads an unquoted date as a Date and a quoted one as a string. */
const postDate = z.union([z.date(), z.iso.date().transform((value) => new Date(value))]);

/**
 * One MDX file per post; the file name is the URL slug.
 * Unknown fields fail the build, so a misspelled `draft` cannot publish a post.
 */
const blog = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      /** Shown on cards, in feeds and embeds, and as the meta description. */
      summary: z.string(),
      publishedAt: postDate,
      updatedAt: postDate.optional(),
      tags: z.array(z.string()).default([]),
      category: z.string().optional(),
      /** Drafts show up in `npm run dev` only. */
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      /** Set when the original was published elsewhere, such as dev.to. */
      canonicalUrl: z.url().optional(),
      /** Image path relative to the post file. */
      heroImage: image().optional(),
    }),
});

export const collections = { publications, researchAreas, projects, blog };
