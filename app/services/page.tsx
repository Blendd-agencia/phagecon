import { experiences } from '../content/service-experiences';
import { services, serviceHref } from '../content/services';
import { PageHero, ContactBand } from '../components/editorial';
export const metadata = {
  title: 'Our Services | PHAGECON',
  description: 'Explore complementary areas of pharmaceutical consulting expertise.',
};
export default function ServicesPage() {
  return (
    <main id="main" className="inner-page">
      <PageHero
        label="Our services"
        title="Expertise for your next challenge."
        description="Complementary areas of expertise. One integrated partner throughout the lifecycle of your company and your health products."
      />
      <section className="expertise-grid container" aria-label="Our expertise">
        {services.map((s, i) => (
          <a
            className="expertise-card"
            href={serviceHref(s.slug)}
            key={s.slug}
            style={{ '--accent': s.color } as React.CSSProperties}
          >
            <span className="directory-number">0{i + 1}</span>
            <div>
              <h2>{s.name}</h2>
              <p>{s.summary}</p>
              <ul>
                {experiences[s.slug].stages.slice(0, 3).map((stage) => (
                  <li key={stage.id}>{stage.name}</li>
                ))}
              </ul>
            </div>
            <span className="directory-arrow">↗</span>
          </a>
        ))}
      </section>
      <ContactBand title="Not sure where to start?" />
    </main>
  );
}
