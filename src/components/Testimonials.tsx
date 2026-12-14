interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
  delay: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Terrence',
    role: 'Marketing Lead, Bali Resort Tangerang',
    quote:
      'Visea translated our property positioning into campaign visuals that felt refined and consistent across every channel. Inquiries picked up within the first month of launch.',
    rating: 5,
    delay: 'delay-100',
  },
  {
    name: 'Alex',
    role: 'Director, PT Protec Industri Indonesia',
    quote:
      'Our corporate identity used to feel dated next to international competitors. The new brand system and guidelines gave our sales team materials they are genuinely proud to present.',
    rating: 5,
    delay: 'delay-200',
  },
  {
    name: 'Alghi',
    role: 'Founder, AOKLandz Advisory',
    quote:
      'Clear communication from discovery to launch. They rebuilt our website around how clients actually evaluate accounting partners, and the difference in lead quality was immediate.',
    rating: 5,
    delay: 'delay-300',
  },
  {
    name: 'Claire Mitchell',
    role: 'Marketing Specialist',
    quote:
      'Working across time zones was effortless. Their competitor research and creative direction helped us sharpen our messaging before entering a crowded market.',
    rating: 5,
    delay: 'delay-400',
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="testimonial-stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <svg
          key={idx}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.5L14.9 8.38L21.4 9.33L16.7 13.91L17.81 20.38L12 17.32L6.19 20.38L7.3 13.91L2.6 9.33L9.1 8.38L12 2.5Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section bg-visea-green" id="testimonials">
      <div className="container">
        <div className="testimonials-header fade-up">
          <div>
            <span className="text-eyebrow testimonials-eyebrow">Client stories</span>
            <h2 className="text-h2" style={{ marginTop: '16px' }}>
              What they say
            </h2>
          </div>
          <p className="testimonials-header-note">
            Feedback from founders and marketing leads we have partnered with across brand, web, and strategy engagements.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className={`testimonial-card fade-up ${item.delay}`}
            >
              <StarRow count={item.rating} />
              <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="testimonial-author">
                <strong className="testimonial-name">{item.name}</strong>
                <span className="testimonial-role">{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
