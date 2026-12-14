import { PageHero, SectionHeading, PhotoContactBand } from '../components/editorial';
export const metadata = {
  title: 'About Us | PHAGECON',
  description:
    'Meet PHAGECON: a Portuguese pharmaceutical consultancy founded in 2006, with more than 50 professionals.',
};
const milestones = [
  ['2006', 'A Portuguese beginning', 'PHAGECON is founded with 100% Portuguese capital.'],
  ['2011', 'Quality, certified', 'NP EN ISO 9001:2008 QMS certification by Bureau Veritas.'],
  [
    '2013',
    'Recognised growth',
    'Gazela Company Award, recognising fast-growing companies in Portugal’s Centro region, for two consecutive years.',
  ],
  [
    '2014',
    'Sharing knowledge',
    'Publication of Pharmaceutical Regulation in PALOP, in collaboration with INFARMED, I.P. and APIFARMA. Turnover reaches €1 million. A daily regulatory newsletter is launched.',
  ],
  ['2016', 'A new chapter in Lisbon', 'A new Lisbon office and a new corporate image.'],
  [
    '2019',
    'The next quality milestone',
    'Transition to NP EN ISO 9001:2015, certified by Bureau Veritas. Turnover reaches €2 million.',
  ],
  ['2020', 'Broader expertise', 'Expansion with a dedicated Medical Devices team.'],
  [
    '2021',
    'Connected knowledge',
    'Creation of a Group of Experts, bringing together professionals from complementary areas.',
  ],
  [
    '2023',
    'New capabilities',
    'Creation of the GMP department, new offices in Coimbra and development of an audit platform.',
  ],
  [
    '2026',
    'Twenty years of PHAGECON',
    'Celebrating 20 years. GMP certification and MIA, supporting importation, certification and EU batch release.',
  ],
];
const team = [
  { initials: 'JV', name: 'Joana Valente', role: 'Head of QMS', photo: 'joana-valente' },
  { initials: 'JP', name: 'João Paulino', role: 'Business Development Department', photo: 'joao-paulino' },
  { initials: 'BB', name: 'Bruna Berardo', role: 'Head of Quality Assurance', photo: 'bruna-berardo' },
  { initials: 'RR', name: 'Rita Ramos', role: 'Head of Pharmacovigilance', photo: 'rita-ramos' },
  { initials: 'GG', name: 'Gualter Gaspar', role: 'Head of Operations', photo: 'gualter-gaspar' },
  { initials: 'JG', name: 'João Gomes', role: 'Head of Information Technology', photo: 'joao-gomes' },
  { initials: 'RA', name: 'Regulatory Affairs', role: '' },
  {
    initials: 'SG',
    name: 'Sónia Garrido',
    role: 'Head of Good Manufacturing Practice',
    photo: 'sonia-garrido',
  },
];
function GrowthChart() {
  const points = [
    [2010, 21],
    [2016, 37],
    [2020, 40],
    [2025, 51],
  ].map(([year, value]) => ({ year, value, x: 28 + (year - 2010) * 18, y: 155 - value * 2.35 }));
  return (
    <figure>
      <figcaption>International revenue (%)</figcaption>
      <svg
        viewBox="0 -6 330 166"
        role="img"
        aria-label={points.map((p) => p.year + ' ' + p.value + '%').join(', ')}
      >
        <polyline
          points={points.map((p) => p.x + ',' + p.y).join(' ')}
          stroke="#80e4ee"
          fill="none"
          strokeWidth="3"
          pathLength="1"
        />
        {points.map(({ x, y, year, value }) => (
          <g key={year} textAnchor="middle" fill="white">
            <circle cx={x} cy={y} r="5" />
            <text x={x} y={y - 13}>
              {value}%
            </text>
            <text x={x} y="148">
              {year}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
export default function About() {
  return (
    <main id="main" className="inner-page about-page">
      <PageHero
        label="About us"
        title="Pharmaceutical expertise built on rigour and trust."
        description="Since 2006, we have helped pharmaceutical companies turn complex challenges into clear paths forward."
        image="ef7ed.png"
      >
        <div className="hero-links">
          <a className="button" href="#team">
            Meet our team ↓
          </a>
          <a className="text-link" href="#journey">
            Our journey ↓
          </a>
        </div>
      </PageHero>
      <nav className="anchor-bar" aria-label="About PHAGECON">
        <a href="#who-we-are">Who we are</a>
        <a href="#journey">Our journey</a>
        <a href="#leadership">Leadership</a>
        <a href="#team">Our team</a>
        <a href="#experience">Why PHAGECON?</a>
      </nav>
      <section className="editorial-split container spacious" id="who-we-are">
        <SectionHeading label="Our mission & culture" title="A strategic partner. A shared ambition." />
        <div className="body-copy">
          <p>
            PHAGECON is a Portuguese company dedicated to the pharmaceutical industry, founded in January 2006
            with Portuguese capital.
          </p>
          <p>
            Driven by the evolving needs of the pharmaceutical industry, we act as a strategic partner,
            combining technical and scientific expertise to support companies in Portugal and internationally.
          </p>
          <p>
            Our vision is to build a strong company with a global presence, recognised for its expertise.
            Through innovative approaches, personalised services and a highly qualified team, we contribute to
            our clients’ success.
          </p>
        </div>
      </section>
      <section className="values container" aria-label="Our values">
        <p>Our work is guided by fundamental principles, embraced and practised by our entire team:</p>
        <div className="values-grid">
          {['Rigour', 'Knowledge', 'Trust', 'Commitment to Excellence'].map((value) => (
            <div key={value}>{value}</div>
          ))}
        </div>
      </section>
      <section className="journey-section spacious" id="journey">
        <div className="container">
          <SectionHeading label="2006 — 2026" title="Twenty years. Always moving forward.">
            A journey shaped by knowledge, growth and a commitment to excellence.
          </SectionHeading>
          <ol className="timeline">
            {milestones.map(([year, title, description]) => (
              <li key={year}>
                <span className="timeline-year">{year}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="reach" id="international-reach">
            <div>
              <h3>Our growth and international reach</h3>
              <p>
                Over the past 20 years, PHAGECON has strengthened its expertise and expanded internationally,
                supporting pharmaceutical companies across four continents. Today, we are a more specialised
                and innovative organisation, ready to respond to our clients’ challenges.
              </p>
            </div>
            <GrowthChart />
            <div className="continents">
              <strong>4</strong> continents
            </div>
          </div>
        </div>
      </section>
      <section className="leadership container spacious" id="leadership">
        <div>
          <p className="section-kicker">A message from our Executive Director</p>
          <blockquote>
            “Our ambition is not simply to respond to challenges, but to stay ahead of them. At PHAGECON, we
            combine expertise, agility, innovation and strong execution to turn complexity into solutions and
            create lasting value for our clients.”
          </blockquote>
          <p className="director-name">
            Catarina Cardoso <span>Executive Director</span>
          </p>
        </div>
      </section>
      <section className="team-section spacious" id="team">
        <div className="container">
          <SectionHeading label="The people behind our expertise" title="Meet your partners in progress.">
            With a team of more than 50 professionals across PHAGECON’s key areas, we bring together expertise
            and collaboration to respond to our clients’ needs.
          </SectionHeading>
          <div className="team-grid">
            {team.map(({ initials, name, role, photo }) => (
              <article className="team-profile" key={name}>
                {photo ? (
                  <div className="team-portrait">
                    <img src={`/assets/people/${photo}.webp`} className={photo} alt="" loading="lazy" />
                  </div>
                ) : (
                  <div className="team-monogram" aria-hidden="true">
                    {initials}
                    <span>PHAGECON</span>
                  </div>
                )}
                <h3>{name}</h3>
                {role && <p>{role}</p>}
              </article>
            ))}
          </div>
          <div className="team-action">
            <a className="button" href="/careers">
              Join our team <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
      <section id="experience" className="container spacious">
        <SectionHeading label="Why PHAGECON?" title="The difference is in how we work." />
        <div className="advantage-list">
          {[
            [
              'Complete & integrated service',
              'One partner across your full scope of services, with fewer handovers and a lower risk of error.',
            ],
            ['Short deadlines', 'An available team that works to meet the timelines you set.'],
            [
              'Flexibility & expertise',
              'A flexible team, with every project handled by people with the right know-how.',
            ],
            [
              'Availability & constant monitoring',
              'Close follow-up aligned with your priorities, with monthly meetings and periodic reports.',
            ],
          ].map(([title, body], i) => (
            <article key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <PhotoContactBand />
    </main>
  );
}
