import LinkArrow from '@components/LinkArrow';
import ExperienceList from '@components/home/ExperienceList';
import Link from 'next/link';
import StudioShow from '@components/home/StudioShow';
import ServiceSpotlight from '@components/home/ServiceSpotlight';
import CapabilityExplorer from '@components/home/CapabilityExplorer';
import { CrossedRibbons } from '@components/home/IdentityMarquees';
import { getProjectCards } from '@/lib/queries';

const experience = [
  [20, 'Workplace safety', 'AI Safety Monitoring', 'Review hard hat checks, fire and smoke detection in a CCTV demo.'],
  [13, 'Public sector', 'BP2MI', 'Learning resources for Indonesian migrant workers.'],
  [3, 'Education', 'Universitas Gadjah Mada', 'An orientation portal for students to find events and group assignments.'],
  [1, 'Healthcare', 'Senyumin', 'Dental screening and digital patient records for clinical teams.'],
  [17, 'Travel', 'PT Paradiso Mitra Wisata', 'A dashboard for travel packages, customers and reservations.'],
];

const process = [
  ['01', 'Discover', 'Talk to users and map the work they need to do.'],
  ['02', 'Define', 'Agree on the problem, scope, and priorities.'],
  ['03', 'Design', 'Test the flow and interface before development.'],
  ['04', 'Build', 'Develop and test the product with your team.'],
  ['05', 'Improve', 'Use feedback to fix what slows people down.'],
];

export default async function Home() {
  const { cards } = await getProjectCards();
  const selection = [20, 1, 3, 12, 17, 10, 9, 5, 11, 14, 6, 18]
    .map((id) => cards.find((card) => card.id === id))
    .filter((card) => card?.imageUrl);

  return (
    <main className="studio-home min-h-screen w-full overflow-x-clip bg-black font-reddit-sans text-white">
      <StudioShow cards={selection} />

      <CrossedRibbons />

      <section className="studio-profile" aria-labelledby="company-title">
        <div>
          <p className="studio-label">PT Nusa Quanta Indonesia</p>
          <h2 id="company-title">Creative technology<br />from <span>Yogyakarta.</span></h2>
        </div>
        <dl>
          <div>
            <dt>Our vision</dt>
            <dd>We want small teams, large companies and government agencies to have access to technology that fits the way they work.</dd>
          </div>
          <div>
            <dt>Our mission</dt>
            <dd>We work with the people who run a service to find where they lose time. We build software, test AI models and prototype devices to help them handle those tasks.</dd>
          </div>
        </dl>
      </section>

      <ServiceSpotlight>
        <CapabilityExplorer cards={cards} />
      </ServiceSpotlight>

      <section className="studio-experience" aria-labelledby="experience-title">
        <div>
          <h2 id="experience-title">Industry experience</h2>
          <Link href="/project">All projects <span aria-hidden="true"><LinkArrow /></span></Link>
        </div>
        <ExperienceList projects={experience.map(([id, industry, name, description]) => ({
          id, industry, name, description,
          imageUrl: cards.find((card) => card.id === id)?.imageUrl,
        }))} />
      </section>

      <section className="studio-process" aria-labelledby="process-title">
        <div>
          <h2 id="process-title">How we work</h2>
        </div>
        <ol>
          {process.map(([number, title, body]) => (
            <li key={number}>
              <span aria-hidden="true">{number}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
