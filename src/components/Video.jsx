import { useEffect, useRef, useState } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Visitors who asked to save data, or are on a very slow connection, keep the still image only.
const saveData = () => { const c = navigator.connection; return !!(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))); };

// Silent, looping background video (hero). The poster photo is a normal image in the page, loaded first with
// high priority, so the first screen appears quickly. The video only starts downloading once the page has
// finished loading, then fades in over the photo. Reduced motion or save-data: the photo stays.
export function BgVideo({ src, poster, className = '' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || reducedMotion() || saveData()) return undefined;
    let t;
    const start = () => { t = window.setTimeout(() => { v.src = src; v.play().then(() => setOn(true)).catch(() => { /* autoplay blocked: photo stays */ }); }, 300); };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
    return () => { window.removeEventListener('load', start); window.clearTimeout(t); };
  }, [src]);
  return (
    <>
      <img className={`bg-video bg-poster ${className}`} src={poster} alt="" fetchpriority="high" decoding="async" aria-hidden="true" />
      <video ref={ref} className={`bg-video ${on ? 'is-on' : ''} ${className}`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
    </>
  );
}

// Muted video that plays on a loop while it is on screen. It only starts downloading when scrolled into view,
// and pauses when scrolled away, so it never slows the page down.
export function LoopVideo({ src, poster, title }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || reducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = src;
        v.play().catch(() => { /* autoplay blocked: poster stays */ });
      } else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <div className="play-video">
      <video ref={ref} poster={poster} muted loop playsInline preload="none" title={title} aria-label={title} />
    </div>
  );
}
