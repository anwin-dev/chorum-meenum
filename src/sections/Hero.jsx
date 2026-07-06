import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

import BananaLeafBackdrop from "../components/BananaLeafBackdrop";
import SadyaLeaf, {
  ITEMS_START,
  ITEMS_END,
  ZOOM_END,
} from "../components/SadyaLeaf";
import MagneticButton from "../components/MagneticButton";

export default function Hero() {
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  /* ---------------- Background Animation ---------------- */

  const bgZoom = useTransform(progress, [0, 1], [1, 1.12]);

  const bgBlurRaw = useTransform(
    progress,
    [ITEMS_END, ZOOM_END],
    [0, 3]
  );

  const bgBlur = useTransform(
    bgBlurRaw,
    (value) => `blur(${value}px)`
  );

  const steamOpacity = useTransform(
    progress,
    [ITEMS_START, 0.25, ITEMS_END],
    [0, 0.85, 0.45]
  );

  /* ---------------- Hero Exit ---------------- */

  const heroFade = useTransform(progress, [0.95, 1], [1, 0]);

  const heroY = useTransform(progress, [0.95, 1], ["0%", "-8%"]);

  const scrollCueOpacity = useTransform(progress, [0, 0.05], [1, 0]);

  return (
    <section
      id="top"
      ref={trackRef}
      className="relative h-[500vh] lg:h-[600vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-[#120e0a]">

        <motion.div
          style={{
            opacity: heroFade,
            y: heroY,
          }}
          className="absolute inset-0"
        >

          <BananaLeafBackdrop
            zoom={bgZoom}
            blur={bgBlur}
          />

          {/* Banana Leaf */}

          <div
          
className="
absolute
inset-0
flex
items-center
justify-center
pt-40
md:pt-44
lg:pt-48
z-[1]
"
>
            <SadyaLeaf
              progress={progress}
              steamOpacity={steamOpacity}
            />
          </div>

          {/* Hero Content */}

          <div
            className="
              absolute
              inset-x-0
              top-[4%]
              md:top-[6%]
              z-20
              flex
              flex-col
              items-center
              text-center
              px-6
            "
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
              }}
              className="eyebrow mb-3"
            >
              പരമ്പരാഗത കേരള സദ്യ
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                heading-xl
                max-w-5xl
              "
            >
              ചോറും മീനും
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.55,
              }}
              className="
                mt-5
                max-w-xl
                font-body
                text-sm
                md:text-lg
                text-cream/85
              "
            >
              സ്വാദിന്റെ പുതിയ അനുഭവം
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.75,
              }}
              className="
                mt-8
                flex
                flex-wrap
                justify-center
                gap-4
              "
            >
              <MagneticButton
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
              >
                ഓർഡർ ചെയ്യൂ
              </MagneticButton>

              <MagneticButton
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("dishes")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
              >
                മെനു കാണൂ
              </MagneticButton>
            </motion.div>
          </div>

          {/* Scroll Indicator */}

          <motion.div
            style={{
              opacity: scrollCueOpacity,
            }}
            className="
              absolute
              bottom-8
              left-1/2
              -translate-x-1/2
              z-20
              flex
              flex-col
              items-center
              gap-2
              text-cream/60
            "
          >
            <span
              className="
                font-body
                text-[10px]
                uppercase
                tracking-[0.35em]
              "
            >
              Scroll
            </span>

            <span
              className="
                h-10
                w-px
                bg-gradient-to-b
                from-cream/70
                to-transparent
              "
            />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}