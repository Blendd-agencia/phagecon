import { PageHero, SectionHeading, ContactBand } from '../components/editorial';
import { EventBrowser } from '../components/opportunities';
export const metadata = {
  title: 'Events & Training | PHAGECON',
  description: 'Connect, exchange knowledge and develop your expertise with PHAGECON events and training.',
};
export default function Events() {
  return (
    <main id="main" className="inner-page">
      <PageHero
        label="Events & training"
        title="Knowledge grows when we share it."
        description="Discover where to meet PHAGECON at upcoming industry events and explore training opportunities for pharmaceutical professionals and teams."
        image="dc955.png"
      >
        <div className="hero-links">
          <a className="button" href="#programme">
            Explore events &amp; training ↓
          </a>
          <a className="text-link" href="/services/training">
            Training for your team ↗
          </a>
        </div>
      </PageHero>
      <section className="container spacious" id="programme">
        <SectionHeading label="Meet. Learn. Exchange." title="Upcoming events & training." />
        <EventBrowser />
      </section>
      <section id="team-training" className="training-banner container">
        <img
          src="/assets/training-session.webp"
          width="1671"
          height="941"
          loading="lazy"
          alt="Illustration of a trainer leading an interactive PHAGECON workshop"
        />
        <div>
          <p className="section-kicker">Designed around your needs</p>
          <h2>Bring the learning to your team.</h2>
          <p>
            Specialist training with the flexibility to match your people, priorities and budget. Tell us the
            topics you would like to explore.
          </p>
          <a className="button dark" href="/quotation?service=training">
            Discuss your training needs ↗
          </a>
        </div>
      </section>
      <ContactBand title="Have a topic in mind?" service="training" />
    </main>
  );
}
