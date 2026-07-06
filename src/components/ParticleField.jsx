import { useMemo } from 'react';

/**
 * Purely decorative rising bubbles. Generated once per mount so they don't
 * reshuffle on re-render, and driven entirely by CSS so they cost nothing on
 * the main thread during scroll.
 */
export default function ParticleField({ count = 26, className = '' }) {
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 6,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * -18,
        drift: (Math.random() - 0.5) * 60,
      })),
    [count]
  );

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {bubbles.map((b) => (
        <span
          key={b.id}
          className="absolute rounded-full bg-cream/25 backdrop-blur-[1px]"
          style={{
            left: `${b.left}%`,
            bottom: '-10%',
            width: b.size,
            height: b.size,
            animation: `rise ${b.duration}s linear infinite`,
            animationDelay: `${b.delay}s`,
            '--drift': `${b.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
