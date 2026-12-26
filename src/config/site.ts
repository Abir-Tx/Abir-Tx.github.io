export interface NavItem {
  label: string;
  href: string;
  /** Marks a section that only has a placeholder page so far. */
  comingSoon?: boolean;
}

export interface ProfileLink {
  label: string;
  href: string;
}

export const site = {
  /** Change this one value when moving to a custom domain or server. */
  url: 'https://abir-tx.github.io',
  name: 'Mushfiqur Rahman Abir',
  description:
    'Research and work of Mushfiqur Rahman Abir: federated learning, privacy-preserving machine learning, computer vision and applied systems.',
  location: 'Ishwardi, Pabna, Bangladesh',
  email: 'abirtx@yandex.com',
  /** Root-relative path such as '/cv/file.pdf'. Undefined: offered by email instead. */
  cv: undefined as string | undefined,
};

/** Every spelling of the site owner to highlight in author lists. */
export const ownerNames = ['Mushfiqur Rahman Abir'];

export const nav: NavItem[] = [
  { label: 'Research', href: '/research/' },
  { label: 'Projects', href: '/projects/', comingSoon: true },
  { label: 'Systems', href: '/systems/', comingSoon: true },
  { label: 'Photography', href: '/photography/', comingSoon: true },
];

export const academicLinks: ProfileLink[] = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=BgBU4iIAAAAJ' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0002-7654-8008' },
  { label: 'GitHub', href: 'https://github.com/Abir-Tx' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mushfiqur-rahman-abir/' },
];
