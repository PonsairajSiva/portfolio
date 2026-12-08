import { about } from '../data/content';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section border-t border-line" aria-labelledby="about-title">
      <div className="container-page">
        <Reveal className="about-panel grid gap-6 rounded-[1.75rem] border border-line p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <h2 id="about-title" className="text-sm font-medium text-signal">About</h2>
            <p className="mt-4 max-w-md font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{about.lead}</p>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-muted">{about.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
