/**
 * Service descriptions used on the homepage, service pages, and structured data.
 */
export interface Service {
  slug: string;
  name: string;
  href: string;
  summary: string;
  cta: string;
}

export const services: Service[] = [
  {
    slug: 'roof-rejuvenation',
    name: 'Roof Rejuvenation',
    href: '/roof-rejuvenation',
    summary:
      'Give your existing roof the attention it deserves. Roof rejuvenation is designed to help suitable aging asphalt shingles retain flexibility and extend their useful service life.',
    cta: 'Explore Roof Rejuvenation',
  },
  {
    slug: 'roof-replacement',
    name: 'Roof Replacement',
    href: '/roof-replacement',
    summary:
      'When restoration is no longer a practical option, we help homeowners navigate replacement solutions and coordinate the next steps.',
    cta: 'Explore Roof Replacement',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Assess',
    description:
      'Evaluate the condition of the existing roof and identify potential concerns.',
  },
  {
    number: '02',
    title: 'Recommend',
    description:
      'Explain whether rejuvenation, repair, or replacement is the most appropriate option.',
  },
  {
    number: '03',
    title: 'Execute',
    description: 'Provide or coordinate the recommended solution.',
  },
] as const;
