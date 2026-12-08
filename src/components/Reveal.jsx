import { useRef } from 'react';
import useInView from '../hooks/useInView';

// Fades content in once as it scrolls into view. Styling is gated by the
// `js-reveal` class (set in App only when motion is allowed), so content is
// always visible without JS or with reduced motion.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={`${className} ${seen ? 'is-in' : ''}`}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
