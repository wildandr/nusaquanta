'use client';

import LinkArrow from '@components/LinkArrow';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { clips } from '../project/avertaClips';

function ease(value) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

export default function ServiceSpotlight({ children }) {
  const track = useRef(null);
  const preview = useRef(null);
  const [clip, setClip] = useState(clips[0]);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const root = track.current;
    const stage = root.querySelector('.service-stage');
    const overlay = preview.current;
    const services = root.querySelector('.studio-services');
    const target = services.querySelector('.service-ai .service-art');
    const screen = overlay.querySelector('.spotlight-screen');
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 520px)');
    if (!target) return;

    let frame;
    let visible = false;
    let finished = false;
    let travel, dx, dy, scale;
    function update() {
      frame = null;
      if (!motion.matches || !travel) return;
      const top = root.getBoundingClientRect().top;
      const progress = -top / travel;
      if (finished && progress >= 1) return;
      finished = progress >= 1;
      const shrink = ease((progress - .36) / .45);
      const intro = ease(1 - top / (innerHeight * .65));
      const zoom = (.83 + .17 * intro) * (1 - shrink) + scale * shrink;
      screen.style.transform = `translate3d(${dx * shrink}px,${dy * shrink}px,0) scale(${zoom})`;
      const dissolve = ease((progress - .77) / .2);
      overlay.style.opacity = 1 - dissolve;
      overlay.style.setProperty('--caption', 1 - ease((progress - .33) / .24));
      services.style.opacity = ease((progress - .58) / .32);
      services.style.setProperty('--description', ease((progress - .74) / .21));
      target.style.opacity = dissolve;
      services.inert = progress < .83;
      overlay.inert = progress >= .55;
      setPlaying(visible && top < innerHeight * .6 && progress < .91);
    }

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      if (!motion.matches) {
        root.removeAttribute('data-animated');
        services.inert = false;
        services.style.removeProperty('opacity');
        services.style.removeProperty('--description');
        target.style.removeProperty('opacity');
        setPlaying(false);
        return;
      }
      finished = false;
      root.setAttribute('data-animated', '');
      travel = root.offsetHeight - stage.offsetHeight;
      const end = target.getBoundingClientRect();
      const start = overlay.querySelector('.spotlight-frame').getBoundingClientRect();
      dx = end.left + end.width / 2 - start.left - start.width / 2;
      dy = end.top + end.height / 2 - start.top - start.height / 2;
      scale = end.width / start.width;
      update();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) measure();
      else setPlaying(false);
    });
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    resize.observe(target);
    observer.observe(root);
    motion.addEventListener('change', measure);
    window.addEventListener('scroll', schedule, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      motion.removeEventListener('change', measure);
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  useEffect(() => {
    const player = preview.current.querySelector('video');
    if (!playing) return;
    player.play().catch(() => { /* Native controls allow manual playback. */ });
    return () => player.pause();
  }, [playing, clip]);

  return (
    <div className="service-track" ref={track}>
      <div className="service-stage">
        <div className="spotlight" ref={preview}>
          <div className="spotlight-heading">
            <h2>AI Safety<span> Monitoring</span></h2>
            <Link href="/project/20#demo">Review alerts <LinkArrow /></Link>
          </div>
          <div className="spotlight-frame">
            <div className="spotlight-screen">
              <video key={clip.id} muted playsInline controls loop preload="none"
                aria-label={`Averta test recording: ${clip.rule}`}
                src={`/demo/averta/${clip.id}.mp4`} />
            </div>
          </div>
          <div className="spotlight-options" role="group" aria-label="Choose detection demo">
            {clips.map(item => (
              <button key={item.id} type="button" aria-pressed={clip === item}
                onClick={() => setClip(item)}>{item.rule}</button>
            ))}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
