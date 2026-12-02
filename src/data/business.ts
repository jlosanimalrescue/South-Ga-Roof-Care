/**
 * Central business information for South Georgia Roof Care.
 * Only verified facts belong in this file — it feeds the header, footer,
 * contact page, and LocalBusiness structured data.
 */
export const business = {
  name: 'South Georgia Roof Care',
  owner: 'Tommy Alberson',
  tagline: 'Repair. Rejuvenate. Protect.',
  region: 'Southwest Georgia',
  phone: {
    display: '(229) 376-9220',
    href: 'tel:+12293769220',
    e164: '+12293769220',
  },
  /**
   * NOTE: Do not add a physical address or email address until the business
   * confirms the details that should be published.
   */
  description:
    'South Georgia Roof Care helps Southwest Georgia homeowners understand the condition of their roof and choose between roof rejuvenation and replacement — repair, rejuvenate, protect.',
  positioning:
    'A roof preservation and solutions specialist — not a conventional roofing contractor.',
} as const;

export const cta = {
  primary: {
    label: 'Request a Free Roof Assessment',
    shortLabel: 'Request a Free Assessment',
    href: '/contact',
  },
  call: {
    label: `Call ${business.phone.display}`,
    href: business.phone.href,
  },
} as const;
