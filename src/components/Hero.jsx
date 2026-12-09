import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin, Play } from 'lucide-react';
import useInView from '../hooks/useInView';
import useReducedMotion from '../hooks/useReducedMotion';
import { profile } from '../data/content';

export default function Hero() {
  const reduced = useReducedMotion();
  const sceneRef = useRef(null);
  const sceneVisible = useInView(sceneRef, { threshold: 0.2 });
  const [sceneReplay, setSceneReplay] = useState(0);

  function moveScene(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    const panel = event.currentTarget;
    const { left, top, width, height } = panel.getBoundingClientRect();
    panel.style.setProperty('--scene-x', ((event.clientX - left) / width - 0.5) * 42 + 'px');
    panel.style.setProperty('--scene-y', ((event.clientY - top) / height - 0.5) * 42 + 'px');
  }

  function resetScene(event) {
    event.currentTarget.style.removeProperty('--scene-x');
    event.currentTarget.style.removeProperty('--scene-y');
  }

  return (
    <section id="home" className="hero-shell relative isolate flex items-center overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-28 lg:min-h-[90svh]">
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
        <div className="min-w-0">
          <p className="hero-rise flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <span className="font-semibold text-ink">{profile.name}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-signal" />
            {profile.role}
          </p>
          <h1 className="hero-rise mt-7 max-w-3xl text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.06em]" style={{ '--delay': '100ms' }}>
            {profile.headline}{' '}<span className="hero-accent">{profile.headlineAccent}</span>
          </h1>
          <p className="hero-rise mt-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg" style={{ '--delay': '200ms' }}>
            {profile.intro}
          </p>
          <div className="hero-rise mt-7 flex flex-wrap gap-3" style={{ '--delay': '300ms' }}>
            <a href="#projects" className="btn btn-primary">View work <ArrowDown size={18} aria-hidden="true" /></a>
            <a href="#contact" className="btn btn-ghost">Contact <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <p className="hero-rise mt-6 flex items-center gap-2 text-sm text-muted" style={{ '--delay': '400ms' }}>
            <MapPin size={16} aria-hidden="true" /> {profile.location}
          </p>
        </div>

        <div ref={sceneRef} className="hero-rise hero-proof relative isolate grid min-h-[210px] place-items-center overflow-hidden rounded-[2rem] border border-line text-center sm:min-h-[300px] lg:aspect-square" style={{ '--delay': '250ms' }} onPointerMove={moveScene} onPointerLeave={resetScene}>
          <div
            key={sceneReplay}
            className="hero-motion"
            data-playing={sceneVisible || sceneReplay > 0 ? '' : undefined}
            data-preview={sceneReplay > 0 ? '' : undefined}
            aria-hidden="true"
          >
            <div className="hero-wave" />
            <div className="hero-track hero-track-one"><span /></div>
            <div className="hero-track hero-track-two"><span /></div>
            <div className="hero-track hero-track-three"><span /></div>
          </div>
          <div className="relative px-6">
            <p className="proof-number font-display text-[clamp(5rem,14vw,10rem)] font-semibold leading-[0.85] tracking-[-0.09em] text-signal">{profile.projectCount}</p>
            <p className="mt-4 text-sm font-medium text-ink sm:text-base">Projects worked on</p>
            <button
              type="button"
              onClick={() => setSceneReplay((count) => count + 1)}
              className="btn btn-ghost mt-4 !min-h-[44px] !px-3 !text-xs"
            >
              <Play size={14} aria-hidden="true" />
              {reduced ? 'Play animation preview' : 'Replay animation'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
