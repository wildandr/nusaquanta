import LinkArrow from '@components/LinkArrow';
import ExperienceList from '@components/home/ExperienceList';
import Link from 'next/link';
import StudioShow from '@components/home/StudioShow';
import ServiceSpotlight from '@components/home/ServiceSpotlight';
import CapabilityExplorer from '@components/home/CapabilityExplorer';
import { CrossedRibbons } from '@components/home/IdentityMarquees';
import { getProjectCards } from '@/lib/queries';

const experience = [
  [20, 'Workplace safety', 'AI Safety Monitoring', 'Review CCTV alerts for missing hard hats, fire and smoke.'],
  [13, 'Public sector', 'BP2MI', 'Indonesian workers can find training and support before moving abroad.'],
  [15, 'Event', 'Lustrum KMTSL', 'Students and alumni can explore the anniversary program and plan which events to attend.'],
  [1, 'Healthcare', 'Senyumin', 'Dentists can record findings during school screenings.'],
  [17, 'Travel', 'PT Paradiso Mitra Wisata', 'Travel agents can check a reservation and see who booked it.'],
];

const process = [
  ['01', 'Discover', 'We walk through a typical day with the people who will use the system.'],
  ['02', 'Define', 'Together we choose the first problem to solve and agree on how to measure progress.'],
  ['03', 'Design', 'Your team tries a prototype using a familiar task. We revise the parts that slow them down.'],
  ['04', 'Build', 'We build the software and test how it works with your existing tools.'],
  ['05', 'Improve', 'After launch, we review feedback with your team and decide what to fix next.'],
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
          <h2 id="company-title">Based in<br /><span>Yogyakarta.</span></h2>
        </div>
        <dl>
          <div>
            <dt>Our vision</dt>
            <dd>People who use software every day should help shape it. That goes for teams in small businesses, large companies and public agencies alike.</dd>
          </div>
          <div>
            <dt>Our mission</dt>
            <dd>We build tools that cut down on routine work, from entering patient records during a school dental screening to finding a safety incident in hours of CCTV footage.</dd>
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
