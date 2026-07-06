import { motion, useTransform } from "framer-motion";
import MealItemSprite from "./MealItemSprite";
import { sadyaItems } from "../data/sadya";
import heroLeaf from "../assets/images/banana-leaf.png";

const DROPLETS = [
  { top: "26%", left: "20%", size: 9, delay: 0 },
  { top: "30%", left: "45%", size: 7, delay: 0.4 },
  { top: "42%", left: "62%", size: 8, delay: 0.8 },
  { top: "55%", left: "36%", size: 10, delay: 0.2 },
  { top: "62%", left: "55%", size: 6, delay: 1.2 },
  { top: "38%", left: "76%", size: 8, delay: 0.6 },
];

export const ITEMS_START = 0.05;
export const ITEMS_END = 0.86;
export const ZOOM_END = 0.93;

export default function SadyaLeaf({ progress, steamOpacity }) {
  const step = (ITEMS_END - ITEMS_START) / sadyaItems.length;

  const dropletOpacity = useTransform(
    progress,
    [0, ITEMS_START, ITEMS_START + step],
    [1, 0.8, 0]
  );

  const spreadZoom = useTransform(
    progress,
    [ITEMS_END, ZOOM_END],
    [1, 1.05]
  );

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.div
    style={{ scale: spreadZoom }}
    className="
        relative
        w-[1850px]
        max-w-[98vw]
        aspect-[2.18/1]
    "
>
        <img
          src={heroLeaf}
          alt="Banana Leaf"
          draggable={false}
          loading="eager"
          className="absolute inset-0 w-full h-full object-contain select-none"
        />

        <motion.div
          style={{ opacity: dropletOpacity }}
          className="absolute inset-0"
        >
          {DROPLETS.map((d, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white/80 animate-shimmer"
              style={{
                top: d.top,
                left: d.left,
                width: d.size,
                height: d.size,
                boxShadow: "0 0 12px rgba(255,255,255,.55)",
                animationDelay: `${d.delay}s`,
              }}
            />
          ))}
        </motion.div>

        <motion.div
          style={{ opacity: steamOpacity }}
          className="absolute top-[18%] inset-x-0 flex justify-center gap-10"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-8 h-28 rounded-full bg-white/20 blur-3xl animate-drift"
              style={{
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </motion.div>

        {sadyaItems.map((item, index) => (
          <MealItemSprite
            key={item.id}
            progress={progress}
            start={ITEMS_START + index * step}
            duration={step}
            top={item.top}
            left={item.left}
            width={item.width}
            image={item.image}
            name={item.name}
            big={item.big}
          />
        ))}
      </motion.div>
    </div>
  );
}