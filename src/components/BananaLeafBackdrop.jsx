import { motion } from 'framer-motion';
import ParticleField from './ParticleField';

/**
 * The hero's backdrop is deliberately NOT banana-leaf green — the brief
 * calls for a warm, moody, neutral-dark cinematic ambience (like a dimly
 * lit dining hall) so the green leaf and the food sitting on it pop instead
 * of blending into the surroundings. Warm golden light beams, soft smoke,
 * and drifting spice particles carry the atmosphere. `zoom` and `blur` are
 * scroll-driven motion values so the whole scene can quietly recede once
 * the spread is complete.
 */
export default function BananaLeafBackdrop({ zoom, blur }) {
  return (
    <motion.div style={{ scale: zoom, filter: blur }} className="absolute inset-0 will-change-transform">
      {/* warm, moody neutral-dark base — charcoal and espresso tones, no green tint */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,#2a201a_0%,#1a1310_38%,#100c09_68%,#080605_100%)]" />

      {/* warm cinematic light rays, as if from hanging brass lamps */}
      <div className="absolute inset-0 overflow-hidden opacity-45">
        <div className="absolute -top-1/4 left-1/3 w-[38vw] h-[140vh] bg-gradient-to-b from-kerala-yellow/25 via-kerala-yellow/5 to-transparent rotate-[9deg] blur-2xl" />
        <div className="absolute -top-1/4 left-[56%] w-[24vw] h-[140vh] bg-gradient-to-b from-cream/20 via-cream/5 to-transparent -rotate-[6deg] blur-2xl" />
      </div>

      {/* soft vignette pulling focus toward the centre */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_35%,rgba(0,0,0,0.55)_100%)]" />

      {/* smoke / fog layer, low and warm */}
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-[25%] bg-gradient-to-b from-black/50 to-transparent" />

      <ParticleField count={26} />

      <div className="absolute inset-0 grain" />
    </motion.div>
  );
}
