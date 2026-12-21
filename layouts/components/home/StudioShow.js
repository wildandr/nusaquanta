'use client';

import LinkArrow from '@components/LinkArrow';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroRibbon } from './IdentityMarquees';

const captions = {
  20: 'Try the CCTV demo for hard hat checks, fire and smoke detection.',
  1: 'Dental screening and patient records for clinical teams.',
  3: 'New UGM students can find their orientation groups and events.',
  12: 'Guests can explore cabins and make a reservation.',
  17: 'A dashboard for managing travel packages, bookings, and customers.',
  10: 'A mobile app for managing finances and learning about money.',
  9: 'Live updates from the UGM sports festival.',
  5: 'A guide to traditional medicine with consultation booking.',
  11: 'An Android app for property developers to manage projects and units.',
  14: 'A guide to orientation activities for new students at UGM.',
  6: 'A mobile app for tracking industrial carbon emissions.',
  18: 'A website introducing UGM’s student technology community.',
  8: 'A guide to the UGM student executive board and its activities.',
};

export default function StudioShow({ cards }) {
  const root = useRef(null);
  const controller = useRef(null);
  const [active, setActive] = useState(null);
  const current = cards[active];

  useEffect(() => {
    const element = root.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let request = 0;
    async function start() {
      const version = ++request;
      controller.current?.dispose();
      controller.current = null;
      const canAnimate = !preference.matches && !!window.WebGL2RenderingContext && cards.length === 12;
      element.toggleAttribute('data-static', !canAnimate);
      if (!canAnimate) return;
      try {
        const { mountShow } = await import('./studio/scene');
        if (request === version) {
          controller.current = mountShow(element, setActive);
          if (!controller.current) element.setAttribute('data-static', '');
        }
      } catch (error) {
        if (request !== version) return;
        element.setAttribute('data-static', '');
        console.warn('Using the static project gallery.', error);
      }
    }
    start();
    preference.addEventListener('change', start);
    return () => {
      request++;
      preference.removeEventListener('change', start);
      controller.current?.dispose();
      controller.current = null;
    };
  }, [cards]);

  function preview(index) {
    setActive(index);
    controller.current?.preview(index);
  }

  return (
    <section ref={root} className="studio-show" aria-label="Nusa Quanta portfolio">
      <div className="studio-stage">
        <div className="studio-intro">
          <div className="studio-art" aria-hidden="true">
            <div className="studio-orbit"><i /><i /></div>
            <div className="studio-orbit"><i /></div>
            <Image className="studio-placeholder" src="/images/home/main_logo.svg" alt="" width={450} height={450} loading="eager" />
          </div>
          <div className="studio-copy">
            <p className="studio-label">Technology &amp; Engineering Partner</p>
            <h1>Nusa<br /><span>Quanta</span></h1>
            <p>We turn complex challenges into practical solutions with AI, Software, and Hardware.</p>
            <div className="studio-actions">
              <a className="studio-cta" href="#selected-work">Selected work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <HeroRibbon />
        </div>

        <div className="studio-flight" aria-hidden="true"><span>We design</span><span>and build.</span></div>
        <canvas aria-hidden="true" />
        <div className="studio-gallery">
          <div className="studio-caption">
            <div aria-live="polite">
              <h2>{current?.title || 'Selected work'}</h2>
              {current
                ? <p>{captions[current.id] || current.summary}</p>
                : <p className="studio-touch-hint">Tap to preview. Tap again to open.</p>}
            </div>
            <Link href="/project">All work <LinkArrow /></Link>
          </div>
          <div className="studio-grid" onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') preview(null);
          }} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) preview(null);
          }}>
            {cards.map((card, index) => (
              <Link key={card.id} href={`/project/${card.id}`} aria-label={`View ${card.title}`}
                prefetch={false}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') preview(index);
                }}
                onFocus={(event) => {
                  if (event.target.matches(':focus-visible')) preview(index);
                }}
                onClick={(event) => {
                  if (event.detail && window.matchMedia('(hover: none)').matches && active !== index) {
                    event.preventDefault();
                    preview(index);
                  }
                }}>
                <Image unoptimized src={card.imageUrl} alt="" width={837} height={518} />
                <span>{card.title} <LinkArrow /></span>
              </Link>
            ))}
          </div>
        </div>
        <div className="studio-finale">
          <h2>Let’s build<br /><span>together.</span></h2>
          <Link className="studio-cta" href="/#contact">Start a conversation <LinkArrow /></Link>
        </div>
        <div className="studio-blinds" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
        </div>
      </div>
      <div id="selected-work" />
    </section>
  );
}
