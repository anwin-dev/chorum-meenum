import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, MapPin, Clock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';
import KeralaPattern from '../components/KeralaPattern';
import leafTexture from '../assets/images/banana-leaf-texture.jpg';

const RESTAURANT_PHONE = '+919876543210';
const RESTAURANT_WHATSAPP = '919876543210';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const text = encodeURIComponent(
      `പേര്: ${form.name}\nഫോൺ നമ്പർ: ${form.phone}\nസന്ദേശം: ${form.message}`
    );
    window.open(`https://wa.me/${RESTAURANT_WHATSAPP}?text=${text}`, '_blank');
    setSent(true);
  }

  return (
    <section id="contact" className="relative bg-leaf-dark py-28 md:py-40 px-6 md:px-10 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${leafTexture})` }}
      />
      <KeralaPattern className="absolute inset-0" opacity={0.06} />
      <div className="absolute inset-0 bg-leaf-dark/70" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading eyebrow="ബന്ധപ്പെടൂ" title="ഓർഡർ ചെയ്യൂ" align="center" />

        <div className="mt-16 grid lg:grid-cols-2 gap-12">
          {/* Enquiry form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-kerala-yellow/15 bg-white/[0.04] p-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="font-body text-sm text-cream/70">
                പേര്
              </label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl bg-leaf-dark/60 border border-cream/15 px-4 py-3 text-cream font-body focus:border-kerala-yellow outline-none transition-colors"
                placeholder="നിങ്ങളുടെ പേര്"
              />
            </div>
            <div>
              <label htmlFor="phone" className="font-body text-sm text-cream/70">
                ഫോൺ നമ്പർ
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl bg-leaf-dark/60 border border-cream/15 px-4 py-3 text-cream font-body focus:border-kerala-yellow outline-none transition-colors"
                placeholder="+91"
              />
            </div>
            <div>
              <label htmlFor="message" className="font-body text-sm text-cream/70">
                സന്ദേശം
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl bg-leaf-dark/60 border border-cream/15 px-4 py-3 text-cream font-body focus:border-kerala-yellow outline-none transition-colors resize-none"
                placeholder="നിങ്ങളുടെ ഓർഡർ അല്ലെങ്കിൽ ചോദ്യം എഴുതൂ"
              />
            </div>
            <MagneticButton className="w-full justify-center flex">
              {sent ? 'അയച്ചു ✓' : 'സന്ദേശം അയക്കൂ'}
            </MagneticButton>
          </motion.form>

          {/* Quick actions + details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <MagneticButton
                href={`https://wa.me/${RESTAURANT_WHATSAPP}`}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                WhatsApp
              </MagneticButton>
              <MagneticButton
                variant="outline"
                href={`tel:${RESTAURANT_PHONE}`}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                Call Now
              </MagneticButton>
            </div>

            <div className="rounded-3xl border border-kerala-yellow/15 bg-white/[0.04] p-6 space-y-4 font-body text-cream/85">
              <p className="flex items-start gap-3">
                <MapPin size={18} className="text-kerala-yellow mt-0.5 shrink-0" />
                മറൈൻ ഡ്രൈവ്, കൊച്ചി, കേരളം
              </p>
              <p className="flex items-start gap-3">
                <Clock size={18} className="text-kerala-yellow mt-0.5 shrink-0" />
                എല്ലാ ദിവസവും രാവിലെ 12:00 മുതൽ രാത്രി 11:30 വരെ
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden border border-kerala-yellow/15 aspect-video">
              <iframe
                title="Chorum Meenum location"
                src="https://maps.google.com/maps?q=Marine%20Drive%2C%20Kochi%2C%20Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full grayscale-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
