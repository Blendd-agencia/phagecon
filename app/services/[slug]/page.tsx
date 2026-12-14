import { AmbientLight } from '../../components/ambient-light';
import { PageMarquee } from '../../components/editorial';
import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { services, serviceHref } from '../../content/services';

import { experiences, science, type Capability } from '../../content/service-experiences';
import { ServiceExplorer } from '../../components/service-explorer';
import './service-experience.css';

const origin = 'https://phagecon-k21q.vercel.app';
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: 'Service not found | PHAGECON', robots: { index: false, follow: false } };
  const url = origin + serviceHref(service.slug);
  return {
    title: `${service.name} Consulting | PHAGECON`,
    description: service.summary,
    alternates: { canonical: url },
    robots: { index: false, follow: false },
    openGraph: {
      title: `${service.name} | PHAGECON`,
      description: service.summary,
      url,
      type: 'website',
      images: [{ url: `${origin}/assets/${service.image ?? 'ef7ed.png'}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.name} | PHAGECON`,
      description: service.summary,
    },
  };
}

function CapabilityCard({ card, feature = false }: { card: Capability; feature?: boolean }) {
  const Heading = feature ? 'h3' : 'h4';
  return (
    <article className="activity-card">
      <Heading>{card.title}</Heading>
      {card.teaser && <p>{card.teaser}</p>}
      {card.items.length > 0 && (
        <ul>
          {card.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const experience = experiences[slug];
  const { audit } = experience;
  const regulatory = slug === 'regulatory-scientific-affairs';
  const training = slug === 'training';
  const discuss = training ? 'Discuss your training needs' : 'Discuss your project';
  const enquiry = `/quotation?service=${service.slug}`;
  const url = origin + serviceHref(service.slug);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': origin + '/#organization',
        name: 'PHAGECON',
        url: origin + '/',
        logo: origin + '/assets/04cfe.png',
      },
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: `${service.name} | PHAGECON`,
        description: service.summary,
        inLanguage: 'en-GB',
        mainEntity: { '@id': url + '#service' },
        breadcrumb: { '@id': url + '#breadcrumb' },
      },
      {
        '@type': 'Service',
        '@id': url + '#service',
        name: service.name,
        serviceType: service.name,
        description: service.summary,
        url,
        provider: { '@id': origin + '/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Services', item: origin + '/services' },
          { '@type': 'ListItem', position: 2, name: service.name, item: url },
        ],
      },
    ],
  };
  return (
    <main
      id="main"
      className="service-experience"
      style={{ '--service-image': `url('/assets/${service.image ?? 'ef7ed.png'}')` } as CSSProperties}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <section className="hero">
        <AmbientLight />
        <div className="hero-copy wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <a href="/services">Services</a>
            <span aria-hidden="true"> / </span>
            <span>{service.name}</span>
          </nav>
          <h1 className="eyebrow service-title">{service.name}</h1>
          <p className="hero-headline">
            {experience.headline[0]}
            <br />
            <em>{experience.headline[1]}</em>
          </p>
          <p className="intro">{experience.intro}</p>
          <div className="hero-actions">
            <a className="button" href="#journey">
              {experience.action} ↓
            </a>
            <a className="subtle-link" href={enquiry}>
              {discuss} ↗
            </a>
          </div>
        </div>
      </section>
      <PageMarquee text={service.name.toUpperCase()} />
      <section className="journey" id="journey">
        <div className="wrap">
          <div className="journey-heading">
            <div>
              <p className="eyebrow">
                {regulatory ? 'Your product. Every stage.' : 'Your needs. Our expertise.'}
              </p>
              <h2>{experience.journeyTitle}</h2>
            </div>
            {regulatory && <p className="aside-copy">Explore our regulatory affairs activities.</p>}
          </div>
          <ServiceExplorer stages={experience.stages.map(({ id, name, hint }) => ({ id, name, hint }))}>
            {experience.stages.map((stage) => (
              <div className="phase-content" key={stage.id}>
                <div className="phase-story">
                  <p className="eyebrow">{stage.hint}</p>
                  <h3 id={`phase-heading-${stage.id}`}>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
                <div className="activity-list">
                  {stage.cards.map((card) => (
                    <CapabilityCard card={card} key={card.title} />
                  ))}
                  {training && (
                    <a
                      className="subtle-link"
                      href={stage.id === 'programmes' ? '/events?filter=training#programme' : enquiry}
                    >
                      {stage.id === 'programmes' ? 'View training calendar' : discuss} ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </ServiceExplorer>
        </div>
      </section>
      {regulatory && (
        <section className="science">
          <div className="wrap science-grid">
            <div>
              <h2>{science.title}</h2>
              <p className="science-intro">{science.description}</p>
            </div>
            <div className="activity-list">
              {science.cards.map((card) => (
                <CapabilityCard key={card.title} card={card} feature />
              ))}
            </div>
          </div>
        </section>
      )}
      {audit && (
        <section className="audit-link">
          <div className="wrap">
            <div>
              <p className="eyebrow">Related service</p>
              <h2>Looking for {audit.question} audit?</h2>
            </div>
            <a href={`/services/audits#phase-${audit.anchor}`}>Explore our {audit.label} audit services&nbsp;↗</a>
          </div>
        </section>
      )}
      <section className="end wrap">
        <div className="end-grid">
          <div>
            <p className="eyebrow">The next step is a conversation</p>
            <h2>{experience.cta}</h2>
          </div>
          <div className="end-side">
            <p>
              {slug === 'audits'
                ? 'Tell us what you need to assess and which requirements apply to your organisation.'
                : training
                  ? 'Share your topics, participants and preferred schedule. We can discuss the options with you.'
                  : 'One specific challenge or an entire project. We bring together the expertise you need.'}
            </p>
            <a className="button" href={enquiry}>
              {discuss} ↗
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
