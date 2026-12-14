import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="section hero" id="hero">
      <div className="container hero-layout">
        <div className="hero-copy">
          <span className="hero-meta fade-up">
            Branding · Visuals · Web · Strategy
          </span>
          <h1 className="text-display fade-up delay-100">
            Brands and digital experiences built to earn trust
          </h1>
          <p className="hero-subtext fade-up delay-200">
            We partner with ambitious businesses to craft clear brand identities, cohesive visuals, conversion-focused websites, and growth strategy.
          </p>
          <div className="hero-actions fade-up delay-300">
            <a
              href="https://wa.me/message/SSOJGJVNCQ72H1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Start a conversation
            </a>
            <Link href="#services" className="hero-secondary-link">
              <span>Explore services</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Frameless Architectural Orbital Emblem */}
        <div className="hero-emblem fade-up delay-200" aria-hidden="true">
          <svg
            viewBox="0 0 420 420"
            className="hero-emblem-svg"
            fill="none"
          >
            {/* Outer architectural orbit */}
            <circle
              cx="210"
              cy="210"
              r="186"
              stroke="rgba(141, 163, 130, 0.16)"
              strokeWidth="1"
            />
            {/* Dashed meridian ring */}
            <circle
              cx="210"
              cy="210"
              r="142"
              stroke="rgba(141, 163, 130, 0.24)"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
            {/* Inner framing circle */}
            <circle
              cx="210"
              cy="210"
              r="94"
              fill="rgba(94, 115, 84, 0.08)"
              stroke="rgba(242, 241, 236, 0.14)"
              strokeWidth="1"
            />
            {/* Architectural crosshair axes */}
            <line
              x1="210"
              y1="14"
              x2="210"
              y2="78"
              stroke="rgba(141, 163, 130, 0.22)"
              strokeWidth="1"
            />
            <line
              x1="210"
              y1="342"
              x2="210"
              y2="406"
              stroke="rgba(141, 163, 130, 0.22)"
              strokeWidth="1"
            />
            <line
              x1="14"
              y1="210"
              x2="78"
              y2="210"
              stroke="rgba(141, 163, 130, 0.22)"
              strokeWidth="1"
            />
            <line
              x1="342"
              y1="210"
              x2="406"
              y2="210"
              stroke="rgba(141, 163, 130, 0.22)"
              strokeWidth="1"
            />
            {/* Subtle diagonal architectural arc */}
            <path
              d="M 78 78 A 186 186 0 0 1 342 78"
              stroke="rgba(141, 163, 130, 0.45)"
              strokeWidth="1.2"
            />
            {/* 4 discipline coordinate nodes */}
            <circle cx="210" cy="68" r="4" fill="#8DA382" />
            <circle cx="352" cy="210" r="3.5" fill="rgba(242, 241, 236, 0.65)" />
            <circle cx="210" cy="352" r="3.5" fill="rgba(242, 241, 236, 0.65)" />
            <circle cx="68" cy="210" r="3.5" fill="rgba(242, 241, 236, 0.65)" />
          </svg>

          {/* Center Visea Mark */}
          <div className="hero-emblem-center">
            <Image
              src="/assets/logo/logo.webp"
              alt=""
              width={64}
              height={64}
              priority
              className="hero-emblem-logo"
            />
          </div>

          {/* Subtle cardinal discipline labels */}
          <span className="emblem-tag emblem-tag-top">01 Branding</span>
          <span className="emblem-tag emblem-tag-right">02 Visuals</span>
          <span className="emblem-tag emblem-tag-bottom">03 Web</span>
          <span className="emblem-tag emblem-tag-left">04 Strategy</span>
        </div>
      </div>
    </section>
  );
}
