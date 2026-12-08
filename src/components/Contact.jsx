import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react';
import { profile } from '../data/content';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | copied | failed
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Clipboard API first; fall back to a hidden textarea for older browsers
  // or contexts where the async API is unavailable.
  const writeClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(area);
      return ok;
    }
  };

  const copy = async () => {
    setStatus((await writeClipboard(profile.email)) ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 2500);
  };

  return (
    <section id="contact" className="section border-t border-line" aria-labelledby="contact-title">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[22px] border border-line bg-surface px-6 py-14 sm:px-12 sm:py-20">
          <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-60" />
          <div className="relative max-w-3xl">
            <h2 id="contact-title" className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Let&apos;s build something amazing together.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              I&apos;m always interested in taking on new challenges and learning new technologies.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                <Mail size={18} aria-hidden="true" />
                {profile.email}
              </a>
              <button type="button" onClick={copy} className="btn btn-ghost">
                {status === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                {status === 'copied' ? 'Copied' : 'Copy email'}
              </button>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                GitHub
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>

            <p className="mt-4 min-h-[1.5rem] text-sm text-muted" aria-live="polite">
              {status === 'copied' && 'Email address copied to clipboard.'}
              {status === 'failed' && `Couldn't copy automatically. Email: ${profile.email}`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
