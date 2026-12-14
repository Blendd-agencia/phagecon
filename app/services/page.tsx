import { experiences } from '../content/service-experiences';
import { services, serviceHref } from '../content/services';
import { PageHero } from '../components/editorial';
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
        description="Seven complementary areas of expertise. One integrated partner throughout the lifecycle of your company and your health products."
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
      <section id="tailored-support" className="contact-band container" aria-labelledby="tailored-title">
        <div>
          <p className="section-kicker">Tailored support</p>
          <h2 id="tailored-title">Does your project span several areas?</h2>
          <p className="tailored-copy">
            Tell us what you need to achieve, when and within what budget. We’ll bring together the right
            specialists, agree on responsibilities with your team and keep you informed as the work progresses.
          </p>
        </div>
        <a className="button" href="/quotation?service=general">Discuss your project ↗</a>
      </section>
    </main>
  );
}
