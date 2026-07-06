import { motion } from 'framer-motion';
import { Fish, Flame, Sparkles, Users, Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const POINTS = [
  { icon: Fish, title: 'ഫ്രഷ് മീൻ', copy: 'ഓരോ ദിവസവും കടലിൽ നിന്ന് നേരിട്ട് എത്തുന്ന പുതിയ മീൻ മാത്രം.' },
  { icon: Flame, title: 'പരമ്പരാഗത രുചി', copy: 'തലമുറകളായി കൈമാറി വന്ന കേരള മസാല കൂട്ടുകൾ.' },
  { icon: Sparkles, title: 'ശുചിത്വം', copy: 'അടുക്കളയിലും വിളമ്പുന്നിടത്തും കർശനമായ വൃത്തി.' },
  { icon: Users, title: 'കുടുംബസൗഹൃദം', copy: 'കുടുംബത്തോടൊപ്പം സമയം ചെലവഴിക്കാൻ പറ്റിയ അന്തരീക്ഷം.' },
  { icon: Star, title: 'മികച്ച സേവനം', copy: 'ഓരോ അതിഥിയെയും ഒരു കുടുംബാംഗത്തെപ്പോലെ സ്വീകരിക്കുന്നു.' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative bg-leaf-dark py-28 md:py-40 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="ഞങ്ങളെ അറിയാം" title="എന്തുകൊണ്ട് ചോറും മീനും?" />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {POINTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="p-7 rounded-2xl border border-kerala-yellow/10 bg-white/[0.03] hover:border-kerala-yellow/40 transition-colors duration-500"
            >
              <p.icon className="text-kerala-yellow" size={26} strokeWidth={1.4} />
              <h3 className="font-malayalam text-lg text-cream mt-5">{p.title}</h3>
              <p className="font-body text-sm text-cream/70 mt-2 leading-relaxed">{p.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
