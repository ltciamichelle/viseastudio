export default function CTA() {
  return (
    <section className="section bg-paper cta-section" id="contact">
      <div className="container">
        <div className="cta-layout">
          <div className="cta-copy fade-up">
            <span className="text-eyebrow">Start a project</span>
            <h2 className="text-display" style={{ marginTop: '16px' }}>
              Let&apos;s build something worth trusting
            </h2>
          </div>

          <div className="cta-actions fade-up delay-100">
            <a
              href="https://wa.me/message/SSOJGJVNCQ72H1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              Start a conversation
            </a>
            <p className="cta-email">
              Or email us at{' '}
              <a href="mailto:theviseastudio@gmail.com" className="link-underline">
                theviseastudio@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
