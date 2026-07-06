import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * A button that leans toward the cursor within its bounds ("magnetic" feel),
 * carries a warm glow, and spawns a ripple from the exact click point.
 */
export default function MagneticButton({
  children,
  onClick,
  href,
  variant = 'solid',
  className = '',
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState([]);

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setPos({ x: relX * 0.35, y: relY * 0.45 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  function handleClick(e) {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const id = Date.now();
      setRipples((r) => [
        ...r,
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ]);
      setTimeout(() => {
        setRipples((r) => r.filter((rp) => rp.id !== id));
      }, 700);
    }
    onClick?.(e);
  }

  const base =
    variant === 'solid'
      ? 'bg-kerala-yellow text-leaf-dark border border-kerala-yellow'
      : variant === 'ghost'
        ? 'bg-cream/95 text-leaf-dark border border-cream/95'
        : 'bg-transparent text-cream border border-cream/40';

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.4 }}
      className={`relative overflow-hidden isolate px-9 py-4 rounded-full font-body font-medium text-sm tracking-[0.15em] transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(255,213,79,0.45)] ${base} ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ width: 0, height: 0, opacity: 0.5 }}
          animate={{ width: 260, height: 260, opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ left: r.x, top: r.y }}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 pointer-events-none"
        />
      ))}
    </Component>
  );
}
