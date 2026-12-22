'use client';

import { useRef, useState } from 'react';
import { FiAlertTriangle, FiCheckCircle, FiVideo } from 'react-icons/fi';

import { clips, fps } from './avertaClips';

function CameraReplay({ camera }) {
  const video = useRef(null);
  const [frame, setFrame] = useState(0);
  const [failed, setFailed] = useState(false);
  const current = camera.events.findLast(event => event.frame <= frame);

  function sync(event) {
    setFrame(Math.floor(event.currentTarget.currentTime * fps));
  }

  function inspect(event) {
    video.current.pause();
    video.current.currentTime = (event.frame + 0.25) / fps;
  }

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex items-center bg-black">
        {failed ? (
          <div role="alert" className="flex aspect-video w-full flex-col items-center justify-center gap-4 text-white">
            <p>This recording couldn’t load.</p>
            <button className="text-primary underline" onClick={() => setFailed(false)}>Try again</button>
          </div>
        ) : (
          <video ref={video} className="aspect-video w-full" controls muted playsInline preload="metadata"
            src={`/demo/averta/${camera.id}.mp4`} aria-label={`${camera.name} test recording with detection boxes`}
            onTimeUpdate={sync} onSeeked={sync} onError={() => setFailed(true)} />
        )}
      </div>
      <div className="flex flex-col gap-5 p-5 md:p-6">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{camera.rule}</h3>
          <dl className="mt-4 grid grid-cols-2 border-y border-line/15 py-3">
            <div>
              <dt className="text-sm text-muted">{current.people == null ? 'Test type' : 'People in view'}</dt>
              <dd className="text-3xl font-semibold tabular-nums">{current.people ?? camera.name}</dd>
            </div>
            <div className="border-l border-line/15 pl-5">
              <dt className="text-sm text-muted">Active alerts</dt>
              <dd className="text-3xl font-semibold tabular-nums">{current.alert ? 1 : 0}</dd>
            </div>
          </dl>
        </div>
        <p role="status" className="flex items-center gap-2 text-sm font-semibold">
          {current.alert
            ? <FiAlertTriangle aria-hidden="true" className="shrink-0 text-lg text-orange-500" />
            : <FiCheckCircle aria-hidden="true" className="shrink-0 text-lg text-accent" />}
          {current.alert || 'No active alerts'}
        </p>
        <div>
          <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted">Review events</h4>
          {camera.events.map(event => (
            <button key={event.frame} type="button" disabled={failed} onClick={() => inspect(event)}
              aria-current={current === event ? 'step' : undefined}
              className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-line/10 aria-[current=step]:bg-primary aria-[current=step]:text-black">
              <span className="font-mono text-xs">{(event.frame / fps).toFixed(2)}s</span>
              <span className="font-semibold">{event.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AvertaDemo() {
  const [camera, setCamera] = useState(clips[0]);

  return (
    <section id="demo" aria-labelledby="demo-title" className="mx-auto max-w-[1480px] scroll-mt-28 px-5 md:px-10 lg:px-16">
      <div className="overflow-hidden rounded-2xl border border-line/20 bg-[var(--panel)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line/15 p-4 md:px-6">
          <h2 id="demo-title" className="flex items-center gap-3 font-semibold">
            <FiVideo className="text-xl text-accent" aria-hidden="true" /> CCTV replay
          </h2>
          <div role="group" aria-label="Choose a recording" className="flex flex-wrap rounded-full border border-line/20 p-1">
            {clips.map(item => (
              <button type="button" key={item.id} aria-pressed={camera === item} onClick={() => setCamera(item)}
                className="min-h-10 rounded-full px-3 text-sm font-semibold hover:bg-line/10 aria-pressed:bg-primary aria-pressed:text-black">
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <CameraReplay key={camera.id} camera={camera} />
      </div>
      <p className="mt-4 text-sm text-muted">These test clips show recorded detections. Select an event to pause the video at that point.</p>
    </section>
  );
}
