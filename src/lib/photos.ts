import type { ImageMetadata } from 'astro';

export interface Photo {
  name: string;
  image: ImageMetadata;
  alt: string;
  caption?: string;
}

type PhotoInfo = Record<string, { alt?: string; caption?: string }>;

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photography/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);
const infoFiles = import.meta.glob<{ default: PhotoInfo }>('/src/assets/photography/photos.json', {
  eager: true,
});
const info: PhotoInfo = Object.values(infoFiles)[0]?.default ?? {};

/** Every image in src/assets/photography, sorted by file name. */
export const photos: Photo[] = Object.entries(files)
  .map(([path, module]) => {
    const name = path.split('/').pop()!;
    const details = info[name] ?? {};
    return {
      name,
      image: module.default,
      alt: details.alt ?? name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
      caption: details.caption,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));
