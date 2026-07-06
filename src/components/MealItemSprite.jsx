import { motion, useTransform } from 'framer-motion';

/**
 * Each sprite owns its own useTransform calls (rather than the parent
 * looping useTransform over an array), which keeps every hook call at the
 * top level of a real component instance — the correct way to animate a
 * fixed-length list item-by-item with Framer Motion.
 *
 * The item drops in from a slight height and settles with a soft overshoot
 * "bounce" — built from three scroll-driven keyframes (drop → slight
 * overshoot past rest → settle) rather than a time-based spring, so it stays
 * perfectly in sync with scroll position. A brief particle "sprinkle" fires
 * right as the item lands.
 *
 * `start` is where in the overall scroll progress (0–1) this item begins
 * landing; `duration` is how much scroll it takes to fully settle.
 */
export default function MealItemSprite({
  progress,
  start,
  duration = 0.045,
  top,
  left,
  width,
  image,
  name,
  big = false,
}) {
  const overshootAt = start + duration * 0.68;
  const end = start + duration;

  const riseFrom = big ? '-30%' : '-20%';
  const scaleFrom = big ? 0.65 : 0.6;
  const rotateFrom = ((start * 173) % 16) - 8; // varied, deterministic tilt per item

  const opacity = useTransform(progress, [start, start + duration * 0.3, end], [0, 1, 1]);
  const y = useTransform(progress, [start, overshootAt, end], [riseFrom, '4%', '0%']);
  const scale = useTransform(progress, [start, overshootAt, end], [scaleFrom, big ? 1.05 : 1.08, 1]);
  const rotate = useTransform(progress, [start, end], [rotateFrom, 0]);

  // A quick sprinkle of spice/steam flecks right as the item touches down.
  const sprinkleOpacity = useTransform(
    progress,
    [start + duration * 0.5, overshootAt, end],
    [0, 0.9, 0]
  );

  return (
    <motion.div
      style={{ top, left, width, x: '-50%', y, scale, rotate, opacity }}
      className="absolute will-change-transform"
    >
      <img
        src={image}
        alt={name}
        loading={big ? 'eager' : 'lazy'}
        className={`w-full h-auto rounded-2xl ${
          big
            ? 'drop-shadow-[0_25px_45px_rgba(0,0,0,0.55)]'
            : 'drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]'
        }`}
      />

      {/* landing sprinkle */}
      <motion.div style={{ opacity: sprinkleOpacity }} className="absolute inset-0 pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-kerala-yellow"
            style={{
              top: `${20 + i * 15}%`,
              left: `${15 + i * 22}%`,
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
