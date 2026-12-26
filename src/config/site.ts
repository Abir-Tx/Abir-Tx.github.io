export interface NavItem {
  label: string;
  href: string;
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
  role: 'Lead System Engineer',
  employer: 'Ideal Communications Network',
  location: 'Ishwardi, Pabna, Bangladesh',
  email: 'abirtx@yandex.com',
  /** Root-relative path such as '/cv/file.pdf'. Undefined: offered by email instead. */
  cv: undefined as string | undefined,
};

/** Every spelling of the site owner to highlight in author lists. */
export const ownerNames = ['Mushfiqur Rahman Abir'];

export const nav: NavItem[] = [
  { label: 'Research', href: '/research/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Systems', href: '/systems/' },
  { label: 'Photography', href: '/photography/' },
];

export const academicLinks: ProfileLink[] = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=BgBU4iIAAAAJ' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0002-7654-8008' },
  { label: 'GitHub', href: 'https://github.com/Abir-Tx' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mushfiqur-rahman-abir/' },
];

/** Links used outside /research. */
export const otherLinks = {
  photography: 'https://www.facebook.com/MRAImagery',
  forgejo: 'https://git.xtrex.duckdns.org',
  nixos: 'https://github.com/Abir-Tx/nixos-infra',
};
