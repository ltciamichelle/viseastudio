import GlobalMap from './GlobalMap';
import AnimatedCounter from './AnimatedCounter';

export default function About() {
  return (
    <section className="section bg-paper" id="about">
      <div className="container">
        <div className="about-layout">
          <div className="about-copy">
            <span className="text-eyebrow fade-up">Our Studio</span>
            <h2 className="text-h2 fade-up delay-100" style={{ marginTop: '16px' }}>
              We partner with ambitious leaders to build brands and digital experiences that inspire confidence.
            </h2>
          </div>

          <GlobalMap />
        </div>

        <div className="stats-row fade-up delay-200">
          <div className="stat-item">
            <h3>
              <AnimatedCounter target={10} suffix="+" duration={1300} />
            </h3>
            <p>Clients Worldwide</p>
          </div>
          <div className="stat-item">
            <h3>
              <AnimatedCounter target={4} suffix="+" duration={1000} />
            </h3>
            <p>Years of Excellence</p>
          </div>
          <div className="stat-item">
            <h3>
              <AnimatedCounter target={5} suffix="+" duration={1100} />
            </h3>
            <p>Industries Served</p>
          </div>
        </div>
      </div>
    </section>
  );
}
