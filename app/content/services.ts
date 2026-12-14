export type Service = { slug: string; name: string; color: string; image?: string; summary: string };
export const services: Service[] = [
  {
    slug: 'regulatory-scientific-affairs',
    name: 'Regulatory & Scientific Affairs',
    color: '#81b6ff',
    image: 'dc955.png',
    summary:
      'Full regulatory support, scientific writing and lifecycle solutions for national and international markets.',
  },
  {
    slug: 'pharmacovigilance',
    name: 'Pharmacovigilance',
    color: '#90d8b4',
    image: 'c9a86.png',
    summary:
      'Integrated pharmacovigilance solutions, from EU-compliant systems to day-to-day monitoring and specialist support.',
  },
  {
    slug: 'quality-assurance',
    name: 'Quality Assurance',
    color: '#71dbd4',
    image: '0aeac.png',
    summary: 'Compliance support for medicines, medical devices, cosmetics, food supplements and biocides.',
  },
  {
    slug: 'good-manufacturing-practices',
    name: 'Good Manufacturing Practices',
    color: '#ca6ffa',
    image: '12a2f.png',
    summary:
      'Audits, inspection readiness, documentation and technical expertise to support continuing GMP compliance.',
  },
  {
    slug: 'translations',
    name: 'Translations',
    color: '#a8a9ff',
    image: 'd1e0e.png',
    summary: 'Scientific and technical pharmaceutical translations, supported by PharmD and MD validation.',
  },
  {
    slug: 'training',
    name: 'Training',
    color: '#f39bb6',
    image: 'dc955.png',
    summary:
      'High-quality training at a competitive cost, adapted to professionals and pharmaceutical teams.',
  },
  {
    slug: 'tailored-services',
    name: 'Tailored Services',
    color: '#8bd3cb',
    summary:
      'Integrated pharmaceutical consulting, shaped around your requirements, guidelines and expectations.',
  },
  {
    slug: 'audits',
    name: 'Audits',
    color: '#94e3eb',
    image: '0aeac.png',
    summary: 'Independent audits to assess compliance, identify gaps and prepare for inspections.',
  },
];
export const serviceHref = (slug: string) => `/services/${slug}`;
