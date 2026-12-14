import type { ReactNode } from 'react';

interface ServiceItem {
  num: string;
  tone: string;
  title: string;
  description: string;
  delay: string;
  icon: ReactNode;
}

const services: ServiceItem[] = [
  {
    num: '01',
    tone: 'service-tone-sage',
    title: 'Branding',
    description:
      'Identity systems, custom logo design, and comprehensive brand guidelines that position you with authority.',
    delay: 'delay-100',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" />
        <path d="M12 22V12" />
        <path d="M20 7L12 12L4 7" />
      </svg>
    ),
  },
  {
    num: '02',
    tone: 'service-tone-umber',
    title: 'Visuals',
    description:
      'Editorial content design, campaign art direction, and cohesive social assets tailored to your audience.',
    delay: 'delay-200',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="9" cy="9" r="2" />
        <path d="M21 15L16 10L5 21" />
      </svg>
    ),
  },
  {
    num: '03',
    tone: 'service-tone-slate',
    title: 'Website & Landing Pages',
    description:
      'Conversion-focused design and dependable front-end development built to load fast on every device.',
    delay: 'delay-300',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="2.5" />
        <path d="M2 9H22" />
        <path d="M9 14L7 16L9 18" />
        <path d="M15 14L17 16L15 18" />
        <path d="M13 13.5L11 18.5" />
      </svg>
    ),
  },
  {
    num: '04',
    tone: 'service-tone-plum',
    title: 'Strategy',
    description:
      'Competitor intelligence, market research, and growth systems tailored to turn insights into measurable business results.',
    delay: 'delay-400',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="section bg-charcoal" id="services">
      <div className="container">
        <div className="services-layout">
          <div className="services-intro fade-up">
            <span className="text-eyebrow">Expertise</span>
            <h2 className="text-h2" style={{ marginTop: '16px' }}>
              What we do
            </h2>
            <p className="services-intro-copy">
              Four focused disciplines working as one system, from initial market insight to the identity and website your customers meet first.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article
                key={service.num}
                className={`service-card ${service.tone} fade-up ${service.delay}`}
              >
                <div className="service-card-top">
                  <div className="service-icon">{service.icon}</div>
                  <span className="service-num">{service.num}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
