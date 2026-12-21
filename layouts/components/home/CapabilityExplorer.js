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
          <p>We build tools that help teams review images and video. Our CCTV system for HSO flags potential safety issues and shows operators the footage behind each alert.</p>
          <Link href="/project/20#demo">Review the detections <span aria-hidden="true"><LinkArrow /></span></Link>
        </div>
      </article>

      <article className="service-row">
        <h3>Software Engineering</h3>
        <div>
          <p>We build mobile apps, websites and dashboards, and connect them to the systems your team already uses.</p>
          {software && <Link href={`/project/${software.id}`}>Explore {software.title} <span aria-hidden="true"><LinkArrow /></span></Link>}
        </div>
      </article>

      <article className="service-row">
        <div>
          <span className="research-label">Research &amp; development</span>
          <h3>IoT &amp; Hardware</h3>
        </div>
        <p>We prototype connected devices and explore how sensors can send equipment readings to a dashboard for remote monitoring.</p>
      </article>

      <article className="service-row">
        <div>
          <span className="research-label">Research &amp; development</span>
          <h3>Cybersecurity</h3>
        </div>
        <p>We explore how teams can manage access to their systems and spot unusual activity in network and application logs.</p>
      </article>

      <article className="service-row">
        <h3>Technology Consulting</h3>
        <div>
          <p>We review your systems and workflows, identify what needs to change and plan the steps for an upgrade or cloud migration.</p>
          <a href="#contact">Discuss your systems <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </article>
    </section>
  );
}
