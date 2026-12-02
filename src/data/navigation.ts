/**
 * Site navigation structure. The header renders dropdown groups;
 * the footer renders the flat lists.
 */
export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export type NavItem = NavLink | NavGroup;

export function isGroup(item: NavItem): item is NavGroup {
  return 'links' in item;
}

export const headerNav: NavItem[] = [
  {
    label: 'Services',
    links: [
      { label: 'Roof Rejuvenation', href: '/roof-rejuvenation' },
      { label: 'Roof Replacement', href: '/roof-replacement' },
    ],
  },
  {
    label: 'Resources',
    links: [
      { label: 'Our Process', href: '/our-process' },
      { label: 'The Science', href: '/the-science' },
      { label: 'Cost Comparison', href: '/cost-comparison' },
      { label: 'FAQs', href: '/faq' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const footerNav = {
  services: [
    { label: 'Roof Rejuvenation', href: '/roof-rejuvenation' },
    { label: 'Roof Replacement', href: '/roof-replacement' },
    { label: 'Free Roof Assessment', href: '/contact' },
  ],
  company: [
    { label: 'Our Process', href: '/our-process' },
    { label: 'The Science', href: '/the-science' },
    { label: 'Cost Comparison', href: '/cost-comparison' },
    { label: 'About Us', href: '/about' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [{ label: 'Privacy Policy', href: '/privacy' }],
} satisfies Record<string, NavLink[]>;
