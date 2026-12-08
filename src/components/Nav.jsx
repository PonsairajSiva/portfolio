import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/content';

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock page scroll, close on Escape, keep Tab inside the panel.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector('a')?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const focusables = [toggleRef.current, ...panelRef.current.querySelectorAll('a')];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, close]);

  const linkClass = (id) =>
    `relative py-2 text-[0.95rem] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-signal after:transition-transform after:duration-300 ${
      active === id
        ? 'text-ink after:scale-x-100'
        : 'text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || open ? 'border-b border-line bg-bg/85 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Main" className="container-page flex h-16 items-center justify-between">
          <a
            href="#home"
            onClick={() => open && close(false)}
            className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight"
            aria-label={`${profile.name}, back to top`}
          >
            <span className="grid h-8 w-8 place-items-center rounded-md bg-signal text-sm font-bold text-bg transition-transform duration-300 group-hover:-rotate-6">
              PS
            </span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={linkClass(id)}
                  aria-current={active === id ? 'location' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-signal md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-bg px-5 pb-10 pt-6 md:hidden"
      >
        <ul className="flex flex-col">
          {navItems.map(({ id, label }) => (
            <li key={id} className="border-b border-line">
              <a
                href={`#${id}`}
                onClick={() => close(false)}
                aria-current={active === id ? 'location' : undefined}
                className={`flex min-h-[64px] items-center justify-between font-display text-3xl font-semibold tracking-tight ${
                  active === id ? 'text-signal' : 'text-ink'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${profile.email}`} className="btn btn-primary mt-8 w-full">
          Let&apos;s connect
        </a>
      </div>
    </>
  );
}
