import Image from 'next/image';
import Link from 'next/link';

function ServiceArt({ src }) {
  return (
    <div className="service-art">
      <Image src={src} alt="" fill sizes="(min-width: 960px) 30vw, 90vw" />
    </div>
  );
}

export default function CapabilityExplorer({ cards }) {
  const software = cards.find((card) => card.id === 17);

  return (
    <section className="studio-services" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Services</h2>
      <div className="service-grid">
        <article className="service-ai">
          <div>
            <h3>AI &amp; Computer Vision</h3>
            <p>We build AI tools for reviewing images and video. Our CCTV monitoring system for HSO uses computer vision to flag events for review.</p>
            <Link href="/project/1">AI in dental screening <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="service-art">
            <Image src="/images/home/traffic-demo.svg" fill alt="Illustration of vehicles marked with detection boxes on a road" />
            <span>Vehicle detection illustration</span>
          </div>
        </article>

        <article className="service-software">
          <div>
            <h3>Software Engineering</h3>
            <p>We build mobile apps, websites and dashboards, and connect them to the systems your team already uses.</p>
            {software && <Link href={`/project/${software.id}`}>Explore {software.title} <span aria-hidden="true">↗</span></Link>}
          </div>
          {software?.imageUrl && <ServiceArt src={software.imageUrl} />}
        </article>

        <article>
          <div>
            <span className="research-label">Research &amp; development</span>
            <h3>IoT &amp; Hardware</h3>
            <p>We prototype connected devices and explore how sensors can send equipment readings to a dashboard for remote monitoring.</p>
          </div>
          <ServiceArt src="/images/home/homeInnovation_IOT.webp" />
        </article>

        <article>
          <div>
            <span className="research-label">Research &amp; development</span>
            <h3>Cybersecurity</h3>
            <p>We explore how teams can manage access to their systems and spot unusual activity in network and application logs.</p>
          </div>
          <ServiceArt src="/images/home/homeInnovation_BLOCKCHAIN.webp" />
        </article>

        <article className="service-advisory">
          <div>
            <h3>Technology Consulting</h3>
            <p>We review your systems and workflows, identify what needs to change and plan the steps for an upgrade or cloud migration.</p>
            <a href="#contact">Discuss your systems <span aria-hidden="true">↗</span></a>
          </div>
          <div aria-hidden="true" className="service-art systems-map">
            <svg viewBox="0 0 400 152" fill="none">
              <path d="M0 22H83Q98 22 108 37L126 61Q136 76 150 76H400M0 130H83Q98 130 108 115L126 91Q136 76 150 76M0 76H154M247 76Q264 76 275 62L294 38Q304 22 320 22H400M247 76Q264 76 275 90L294 114Q304 130 320 130H400" stroke="currentColor" strokeWidth="1.5" />
              {[22,76,130].map((y) => <g key={y}><circle cx="70" cy={y} r="5" fill="currentColor" /><circle cx="330" cy={y} r="5" fill="currentColor" /></g>)}
              <circle cx="200" cy="76" r="51" fill="#141020" stroke="currentColor" />
              <image href="/images/home/main_logo.svg" x="170" y="46" width="60" height="60" />
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}
