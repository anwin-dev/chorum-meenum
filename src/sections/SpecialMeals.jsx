import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { dishes } from '../data/dishes';
import leafTexture from '../assets/images/banana-leaf-texture.jpg';

export default function SpecialMeals() {
  return (
    <section id="dishes" className="relative bg-leaf-dark py-28 md:py-40 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="ഞങ്ങളുടെ വിഭവങ്ങൾ" title="ഞങ്ങളുടെ മീൻ വിഭവങ്ങൾ" />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, i) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10 }}
              className="group relative rounded-2xl overflow-hidden border border-kerala-yellow/15 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.85)]"
            >
              {/* banana leaf backdrop for the card */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-60"
                style={{ backgroundImage: `url(${leafTexture})` }}
              />
              <div className="absolute inset-0 bg-leaf-dark/50" />

              <div className="relative">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-leaf-dark via-leaf-dark/10 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-malayalam text-xl text-cream">{dish.name}</h3>
                    <span className="font-body text-sm font-semibold text-kerala-yellow whitespace-nowrap">
                      {dish.price}
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-kerala-yellow/0 group-hover:ring-kerala-yellow/50 transition-all duration-500 pointer-events-none" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
