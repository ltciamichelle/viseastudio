import Image from 'next/image';

const clientLogos = [
  { name: 'AOKLandz', src: '/assets/clients/aoklandz.webp', width: 118, height: 34, variant: 'wide' },
  { name: 'Godoggie', src: '/assets/clients/godoggie.webp', width: 134, height: 30, variant: 'wide' },
  { name: 'Cici Mandarin', src: '/assets/clients/cici-mandarin.webp', width: 84, height: 46, variant: 'tall' },
  { name: 'Bali Resort', src: '/assets/clients/bali-resort.webp', width: 48, height: 46, variant: 'tall' },
  { name: 'D-HUB Sinarmas Land', src: '/assets/clients/abstract-logo.webp', width: 182, height: 24, variant: 'ultra-wide' },
  { name: 'Protec Industri', src: '/assets/clients/gear-logo.webp', width: 44, height: 44, variant: 'tall' },
];

export default function ClientMarquee() {
  return (
    <section className="client-marquee bg-paper-raised fade-up" aria-label="Selected clients">
      <div className="marquee-viewport">
        <div className="marquee-track">
          {/* First sequence */}
          {clientLogos.map((client, index) => (
            <Image
              key={`marquee-1-${index}`}
              src={client.src}
              alt={client.name}
              width={client.width}
              height={client.height}
              loading="eager"
              unoptimized
              className={`client-logo client-logo-${client.variant}`}
              style={{ width: 'auto' }}
            />
          ))}

          {/* Second sequence for seamless infinite loop */}
          {clientLogos.map((client, index) => (
            <Image
              key={`marquee-2-${index}`}
              src={client.src}
              alt={client.name}
              width={client.width}
              height={client.height}
              loading="eager"
              unoptimized
              className={`client-logo client-logo-${client.variant}`}
              style={{ width: 'auto' }}
            />
          ))}

          {/* Third sequence so ultra-wide screens stay completely filled */}
          {clientLogos.map((client, index) => (
            <Image
              key={`marquee-3-${index}`}
              src={client.src}
              alt={client.name}
              width={client.width}
              height={client.height}
              loading="eager"
              unoptimized
              className={`client-logo client-logo-${client.variant}`}
              style={{ width: 'auto' }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
