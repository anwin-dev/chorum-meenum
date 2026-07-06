import { motion } from 'framer-motion';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const line = {
  hidden: { y: '110%', opacity: 0 },
  show: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Splits the heading into words that reveal upward in sequence, the way a
 * title card would settle into frame.
 */
export default function SectionHeading({
  eyebrow,
  title,
  align = 'left',
  size = 'lg',
}) {
  const words = title.split(' ');
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={container}
      className={align === 'center' ? 'text-center' : 'text-left'}
    >
      {eyebrow && (
        <motion.p variants={line} className="eyebrow mb-4 overflow-hidden">
          {eyebrow}
        </motion.p>
      )}
      <h2
        className={`${
          size === 'xl' ? 'heading-xl' : 'heading-lg'
        } flex flex-wrap gap-x-4 ${
          align === 'center' ? 'justify-center' : 'justify-start'
        }`}
      >
        {words.map((w, i) => (
          <span key={i} className="overflow-hidden pb-1">
            <motion.span variants={line} className="inline-block">
              {w}
            </motion.span>
          </span>
        ))}
      </h2>
    </motion.div>
  );
}
