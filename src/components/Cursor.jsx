import { useEffect, useRef } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';

// A trailing ring that sits alongside the native cursor (never replaces it).
// Only mounts for fine pointers that can hover, and respects reduced motion.
export default function Cursor() {
  const ring = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (!fine || reduced || !ring.current) return undefined;

    const el = ring.current;
    let x = -100, y = -100, rx = -100, ry = -100, frame = 0, visible = false;

    const tick = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      el.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      frame = Math.abs(x - rx) > 0.2 || Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        el.style.opacity = '1';
      }
      const interactive = e.target.closest?.('a, button, [role="button"], summary');
      el.dataset.active = interactive ? 'true' : 'false';
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
      cancelAnimationFrame(frame);
      frame = 0;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      onLeave();
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced]);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      data-active="false"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-9 w-9 rounded-full border border-signal opacity-0 transition-[opacity,scale,background-color] duration-200 data-[active=true]:scale-[1.6] data-[active=true]:bg-signal/10 [@media(hover:hover)_and_(pointer:fine)]:block"
    />
  );
}
