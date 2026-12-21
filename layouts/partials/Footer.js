import LinkArrow from '@components/LinkArrow';
import Image from 'next/image';
import Link from 'next/link';
import ContactForm from '@partials/ContactForm';

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-white/15 bg-black px-5 pt-24 font-reddit-sans text-white md:px-10 lg:px-16 lg:pt-32">
      <div className="footer-content">
        <div className="footer-inquiry mx-auto grid max-w-[1480px] gap-14 lg:grid-cols-[1fr_.7fr] lg:gap-20">
          <div>
            <p className="footer-label text-xs font-bold uppercase tracking-[.22em] text-primary">Tell us about your project</p>
            <h2 className="mt-7 max-w-3xl text-5xl font-semibold leading-[.96] tracking-[-.055em] md:text-7xl lg:text-8xl">
              What are you<br /><span className="text-primary">working on?</span>
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/60">Send us the problem you&apos;re trying to solve and where you are in the process.</p>
            <a href="mailto:hello@nusaquanta.tech" className="mt-8 inline-block border-b border-primary pb-2 text-lg font-semibold text-primary hover:text-white focus-visible:outline focus-visible:outline-primary">hello@nusaquanta.tech <LinkArrow /></a>
          </div>
          <div className="footer-form rounded-2xl border border-white/20 bg-[#111510] p-6 md:p-8"><ContactForm /></div>
        </div>
        <div className="footer-info mx-auto mt-24 flex max-w-[1480px] flex-col justify-between gap-7 border-t border-white/20 py-7 text-sm text-white/50 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Image src="/images/home/main_logo.svg" alt="Nusa Quanta logo" width={32} height={34} loading="eager" />
            <span>Nusa Quanta · Yogyakarta, Indonesia</span>
          </div>
          <nav aria-label="Footer navigation" className="flex gap-6">
            <Link href="/" className="hover:text-primary">Home</Link>
            <Link href="/project" className="hover:text-primary">Work</Link>
          </nav>
          <p>© {new Date().getFullYear()} Nusa Quanta</p>
        </div>
        <div className="studio-signature" aria-hidden="true">
          <Image src="/images/home/main_logo.svg" width={195} height={205} alt="" />
          <span>Nusa Quanta</span>
        </div>
      </div>
    </footer>
  );
}
