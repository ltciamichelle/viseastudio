const steps = [
  {
    num: '01',
    title: 'Discover',
    description:
      'We study your brand, audience, and competitive landscape to establish a clear strategic foundation.',
    delay: 'delay-100',
  },
  {
    num: '02',
    title: 'Design',
    description:
      'We craft cohesive visual systems and interfaces aligned directly with your commercial objectives.',
    delay: 'delay-200',
  },
  {
    num: '03',
    title: 'Build',
    description:
      'We engineer your digital presence with clean, maintainable code and dependable performance.',
    delay: 'delay-300',
  },
  {
    num: '04',
    title: 'Launch',
    description:
      'We test across devices, finalize every detail, and hand over a production-ready product.',
    delay: 'delay-400',
  },
];

export default function Process() {
  return (
    <section className="section bg-paper" id="process">
      <div className="container">
        <div className="process-header fade-up">
          <div>
            <span className="text-eyebrow">Methodology</span>
            <h2 className="text-h2" style={{ marginTop: '16px' }}>
              How we work
            </h2>
          </div>
          <p className="process-header-note">
            A calm, structured four-stage cadence designed to keep decisions sharp from brief to launch.
          </p>
        </div>

        <div className="process-list">
          {steps.map((step) => (
            <div
              key={step.num}
              className={`process-row fade-up ${step.delay}`}
            >
              <span className="process-index">{step.num}</span>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
