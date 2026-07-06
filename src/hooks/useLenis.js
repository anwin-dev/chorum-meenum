import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

/**
 * Boots a single Lenis instance for the whole app and drives it from
 * requestAnimationFrame. Framer Motion's useScroll listens to the native
 * scroll event, which Lenis dispatches on every tick, so the two stay in sync
 * without extra wiring.
 */
export default function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return lenisRef;
}
