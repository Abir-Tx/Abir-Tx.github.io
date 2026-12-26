import type { CollectionEntry } from 'astro:content';

type PublicationType = CollectionEntry<'publications'>['data']['type'];

/** Labels for each publication type, in filter order. */
export const publicationTypes: Record<PublicationType, { singular: string; plural: string }> = {
  journal: { singular: 'Journal article', plural: 'Journal articles' },
  conference: { singular: 'Conference paper', plural: 'Conference papers' },
  'book-chapter': { singular: 'Book chapter', plural: 'Book chapters' },
  preprint: { singular: 'Preprint', plural: 'Preprints' },
};
