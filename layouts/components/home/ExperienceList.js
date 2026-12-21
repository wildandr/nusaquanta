'use client';

import LinkArrow from '@components/LinkArrow';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const desktop = '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export default function ExperienceList({ projects }) {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(null);
  const preview = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(desktop);
    function sync() {
      setEnabled(media.matches);
      setActive(null);
    }
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  function follow(event, id) {
    const layer = preview.current;
    if (!layer || event.pointerType !== 'mouse') return;
    layer.style.setProperty('--pointer-x', `${event.clientX}px`);
    layer.style.setProperty('--pointer-y', `${event.clientY}px`);
    if (active !== id) setActive(id);
  }

  return (
    <>
      <ul onPointerLeave={() => setActive(null)} onPointerCancel={() => setActive(null)}>
        {projects.map(({ id, industry, name, description, imageUrl }) => (
          <li key={id}>
            <Link href={`/project/${id}`} data-preview={active === id}
              onPointerEnter={(event) => follow(event, imageUrl ? id : null)}
              onPointerMove={(event) => follow(event, imageUrl ? id : null)}>
              <span className="studio-label">{industry}</span>
              <h3>{name}</h3>
              <p>{description}</p>
              <span aria-hidden="true"><LinkArrow /></span>
            </Link>
          </li>
        ))}
      </ul>
      {enabled && (
        <div ref={preview} className="experience-preview" aria-hidden="true" data-visible={active !== null}>
          {projects.map(({ id, imageUrl }) => imageUrl && (
            <Image key={id} src={imageUrl} alt="" fill unoptimized loading="eager"
              data-active={active === id} onLoad={(event) => event.currentTarget.setAttribute('data-ready', '')} />
          ))}
        </div>
      )}
    </>
  );
}
