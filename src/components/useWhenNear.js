import { useEffect, useState } from 'react';

// Becomes true once the visitor starts using the page (scrolls, taps, clicks, presses a key) or the element comes
// within `margin` pixels of the screen, whichever happens first. Used for the Google Maps: they start loading
// early enough to be ready by the time the visitor reaches them, but not during the first load of the page,
// so Google's scripts and cookies don't slow down the first screen.
export default function useWhenNear(ref, margin = 1200) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (near) return undefined;
    const go = () => setNear(true);
    const events = ['scroll', 'pointerdown', 'touchstart', 'keydown', 'wheel'];
    events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    let io;
    if (ref.current && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) go(); }, { rootMargin: `${margin}px 0px` });
      io.observe(ref.current);
    } else go();
    return () => { events.forEach((e) => window.removeEventListener(e, go)); io?.disconnect(); };
  }, [near, ref, margin]);
  return near;
}
