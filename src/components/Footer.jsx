import { ArrowUp } from 'lucide-react';
import { navItems, profile } from '../data/content';

export default function Footer() {
  return (
    <footer className="border-t border-line pb-10 pt-14">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-2xl font-semibold tracking-tight">{profile.name}</p>
            <p className="mt-2 max-w-xs text-muted">{profile.role}, based in {profile.location}.</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-sm text-muted">Navigate</p>
            <ul className="mt-3 space-y-2">
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:text-signal">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-sm text-muted">Elsewhere</p>
            <ul className="mt-3 space-y-2">
              <li><a href={`mailto:${profile.email}`} className="hover:text-signal">Email</a></li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
                  GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.</p>
          <a href="#home" className="inline-flex items-center gap-2 hover:text-signal">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
