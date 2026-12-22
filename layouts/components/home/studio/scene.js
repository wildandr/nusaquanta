import { MathUtils, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { makeGlass } from './glass';
import { createSheets } from './sheets';

const { clamp, lerp, smoothstep } = MathUtils;

function reveal(node, opacity) {
  node.style.opacity = opacity;
  node.style.visibility = opacity > 0 ? 'visible' : 'hidden';
  node.inert = opacity < .8;
}

export function mountShow(root, clearPreview) {
  const stage = root.querySelector('.studio-stage');
  const intro = root.querySelector('.studio-intro');
  const art = root.querySelector('.studio-art');
  const header = document.querySelector('.studio-nav');
  const dock = header.querySelector('.studio-brand img');
  const flight = root.querySelector('.studio-flight');
  const gallery = root.querySelector('.studio-gallery');
  const finale = root.querySelector('.studio-finale');
  const headline = finale.querySelector('h2');
  const blinds = root.querySelector('.studio-blinds').children;
  const canvas = root.querySelector('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return null;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(53.130102, 1, .01, 10);
  camera.position.z = 1;
  const sheets = createSheets([...gallery.querySelectorAll('.studio-grid a')], scene);
  const abort = new AbortController();
  const { signal } = abort;
  const pointer = { x: 0, y: 0 };
  let logo, width, height, travel, start, end, frame, last, elapsed = 0;
  let active = null, progress = -1, visible = true, split = 0, previousPointerTime = 0;
  let lastInteraction = 0;

  function measure() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    travel = root.offsetHeight - height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 800 ? 1.25 : 1.6));
    renderer.setSize(width, height, false);
    camera.aspect = width/height;
    camera.updateProjectionMatrix();
    function anchor(node, parent) {
      const rect = node.getBoundingClientRect();
      return {
        x: (rect.left + rect.width/2 - width/2) / height,
        y: .5 - (rect.top - parent + rect.height/2)/height,
        size: rect.width/height,
      };
    }
    start = anchor(art, intro.getBoundingClientRect().top);
    end = anchor(dock, 0);
    sheets.resize(stage);
    progress = -1;
  }

  function transition(p) {
    const departure = smoothstep(p, 0, .098);
    reveal(intro, 1 - smoothstep(p,.005,.073));
    intro.style.transform = `translateY(${-departure*26}%)`;
    header.style.setProperty('--docked', smoothstep(p,.073,.093));
    const approach = smoothstep(p, .025, .125);
    const exit = smoothstep(p, .342, .485);
    reveal(flight, approach * (1-exit));
    flight.children[0].style.transform = `translateX(${(approach-1+exit)*100}vw)`;
    flight.children[1].style.transform = `translateX(${(1-approach-exit)*100}vw)`;
    reveal(gallery, smoothstep(p,.52,.59) * (1-smoothstep(p,.735,.8)));
    if (gallery.inert && active !== null) {
      active = null;
      clearPreview(null);
    }
    for (let i=0; i<blinds.length; i++) {
      const delay = i * .0026;
      const closed = smoothstep(p-delay,.727,.777) - smoothstep(p-delay,.821,.871);
      blinds[i].style.transformOrigin = p < .81 ? 'top' : 'bottom';
      blinds[i].style.transform = `scaleY(${closed})`;
    }
    stage.toggleAttribute('data-finale', p >= .81);
    reveal(finale, smoothstep(p,.81,.91));
    progress = p;
  }

  function render(now) {
    frame = 0;
    if (!visible || document.hidden || signal.aborted) return;
    const p = clamp(-root.getBoundingClientRect().top/travel,0,1);
    if (progress !== p) lastInteraction = now;
    // Keep the wind, float and globe moving at 30 fps while the viewer is idle.
    if (now - lastInteraction > 650 && now - last < 32) {
      schedule();
      return;
    }
    const dt = clamp((now - (last ?? now-16))/1000, .001, .05);
    last = now;
    elapsed += dt;
    if (progress !== p) transition(p);

    const t = smoothstep(p,0,.098);
    logo.visible = t < 1;
    if (logo.visible) {
      const float = Math.sin(elapsed*1.3)*.012;
      logo.position.set(lerp(start.x,end.x,t), lerp(start.y+float,end.y,t)+.05*Math.sin(t*Math.PI), 0);
      logo.scale.setScalar(lerp(start.size,end.size,t));
      logo.rotation.set(
        (.14+Math.sin(elapsed*.72)*.1-pointer.y*.21)*(1-t),
        (-.35+Math.sin(elapsed*.54)*.2+pointer.x*.31)*(1-t) + Math.sin(t*Math.PI)*1.18,
        -.22*(1-t)+Math.sin(t*Math.PI)*.58,
      );
    }
    sheets.draw(p,elapsed,dt,active,pointer);
    if (split !== 0) {
      split = MathUtils.damp(split,0,10,dt);
      if (Math.abs(split)<.1 || p<.81) split = 0;
      headline.style.textShadow = split ? `${split}px 0 #ff1745, ${-split}px 0 #235bff` : '';
    }
    renderer.render(scene,camera);
    schedule();
  }

  function schedule() {
    if (!frame && visible && !document.hidden && !signal.aborted) frame = requestAnimationFrame(render);
  }

  const bounds = new ResizeObserver(measure);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  function dispose() {
    if (signal.aborted) return;
    abort.abort();
    bounds.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
    sheets.dispose();
    logo?.geometry.dispose();
    logo?.material.dispose();
    renderer.dispose();
    delete root.dataset.motion;
    root.setAttribute('data-static', '');
    delete stage.dataset.finale;
    header.style.removeProperty('--docked');
    for (const element of [stage, intro, flight, gallery, finale, headline]) {
      element.removeAttribute('style');
      element.inert = false;
    }
  }

  canvas.addEventListener('webglcontextlost', dispose, { signal });
  makeGlass(signal).then((mesh) => {
    if (signal.aborted) {
      mesh.material.dispose();
      mesh.geometry.dispose();
      return;
    }
    logo = mesh;
    scene.add(mesh);
    root.dataset.motion = 'on';
    measure();
    render(performance.now());
    bounds.observe(stage);
    bounds.observe(gallery.querySelector('.studio-grid'));
    visibility.observe(root);
    document.addEventListener('visibilitychange', schedule, { signal });
    stage.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      lastInteraction = performance.now();
      const dx = event.clientX - width/2 - pointer.x*height;
      const dy = height/2 - event.clientY - pointer.y*height;
      const duration = event.timeStamp - previousPointerTime;
      if (progress > .81 && duration > 0 && duration < 95) {
        const speed = (Math.abs(dx) > Math.abs(dy) ? dx : dy)/duration;
        if (Math.abs(speed) > 1.1) split = clamp(speed*4, -24, 24);
      }
      previousPointerTime = event.timeStamp;
      pointer.x = (event.clientX-width/2)/height;
      pointer.y = .5 - event.clientY/height;
    }, { signal, passive: true });
  }).catch((error) => {
    if (!signal.aborted) {
      console.warn('Using the static project gallery.', error);
      dispose();
    }
  });

  return { dispose, preview(index) { active = index; } };
}
