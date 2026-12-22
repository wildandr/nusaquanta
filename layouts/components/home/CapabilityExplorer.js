import LinkArrow from '@components/LinkArrow';
import Image from 'next/image';
import Link from 'next/link';

export default function CapabilityExplorer({ cards }) {
  const averta = cards.find((card) => card.id === 20);
  const software = cards.find((card) => card.id === 17);

  return (
    <section className="studio-services" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Services</h2>
      <article className="service-ai">
        {averta?.imageUrl && (
          <div className="service-art">
            <Image src={averta.imageUrl} fill sizes="(min-width: 840px) 50vw, 90vw"
              alt="Safety dashboard with alert trends and detections across four cameras" />
          </div>
        )}
        <div>
          <h3>AI &amp; Computer Vision</h3>
          <p>We train models to flag images and video that need a closer look. For HSO, we built a CCTV system that shows operators the exact footage behind a safety alert.</p>
          <Link href="/project/20#demo">Try the CCTV demo <span aria-hidden="true"><LinkArrow /></span></Link>
        </div>
      </article>

      <article className="service-row">
        <h3>Software Engineering</h3>
        <div>
          <p>We build web platforms and mobile apps that connect to your existing systems. For a travel agency, that meant bringing bookings and customer records into one dashboard.</p>
          {software && <Link href={`/project/${software.id}`}>Explore {software.title} <span aria-hidden="true"><LinkArrow /></span></Link>}
        </div>
      </article>

      <article className="service-row">
        <div>
          <span className="research-label">Research &amp; development</span>
          <h3>IoT &amp; Hardware</h3>
        </div>
        <p>We prototype connected devices so operators can monitor equipment remotely using sensor readings on a dashboard.</p>
      </article>

      <article className="service-row">
        <div>
          <span className="research-label">Research &amp; development</span>
          <h3>Cybersecurity</h3>
        </div>
        <p>Our research focuses on who can access a system and how to spot unusual activity in network and application logs.</p>
      </article>

      <article className="service-row">
        <h3>Technology Consulting</h3>
        <div>
          <p>Planning an upgrade or a move to the cloud? We map how your systems depend on one another and help you decide what to change first.</p>
          <a href="#contact">Discuss an upgrade <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </article>
    </section>
  );
}
