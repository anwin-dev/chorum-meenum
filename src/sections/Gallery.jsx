import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { gallery } from '../data/gallery';

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-leaf-dark py-28 md:py-40 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="കാഴ്ചകൾ" title="ഞങ്ങളുടെ ഗാലറി" />

        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-6 [&>*]:mb-6">
          {gallery.map((g, i) => (
            <motion.figure
              key={g.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.7 }}
              className={`group relative overflow-hidden rounded-2xl break-inside-avoid ${
                g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={g.image}
                alt={g.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <span className="font-malayalam text-sm text-cream">{g.caption}</span>
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-kerala-yellow/0 group-hover:ring-kerala-yellow/40 transition-all duration-500 pointer-events-none rounded-2xl" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
