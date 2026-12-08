import { useEffect, useState } from 'react';

export default function useActiveSection(ids) {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = ['home', ...ids].map((id) => document.getElementById(id)).filter(Boolean);
    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = window.innerHeight * 0.4;
      const atBottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const section = atBottom ? sections[sections.length - 1] :
        sections.reduce((current, item) => item.getBoundingClientRect().top <= readingLine ? item : current, sections[0]);
      setActive(section?.id ?? 'home');
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}
