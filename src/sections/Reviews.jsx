import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { reviews } from '../data/reviews';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Reviews() {
  return (
    <section id="reviews" className="relative bg-leaf-dark py-28 md:py-40 px-6 md:px-10 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="ഉപഭോക്താക്കൾ" title="ഉപഭോക്താക്കളുടെ അഭിപ്രായങ്ങൾ" align="center" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="mt-16 max-w-4xl mx-auto reviews-swiper"
      >
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          spaceBetween={24}
          slidesPerView={1}
          className="pb-12"
        >
          {reviews.map((r) => (
            <SwiperSlide key={r.id}>
              <div className="rounded-3xl border border-kerala-yellow/15 bg-white/[0.04] p-8 md:p-12 text-center">
                <img
                  src={r.photo}
                  alt={r.name}
                  className="w-16 h-16 rounded-full object-cover mx-auto border-2 border-kerala-yellow/50"
                />
                <div className="flex justify-center gap-1 mt-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < r.rating ? 'text-kerala-yellow fill-kerala-yellow' : 'text-cream/20'}
                    />
                  ))}
                </div>
                <p className="font-malayalam text-xl md:text-2xl text-cream mt-6 leading-relaxed">
                  “{r.review}”
                </p>
                <p className="font-body text-sm text-cream/60 mt-6">{r.name}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
}
