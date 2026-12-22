import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { config } from "@/config";

export const ColorOfDay = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="dress-code" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span className="eyebrow">✦ Dress Code ✦</span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-8xl mt-2 mb-5 text-dreamy epic-text tracking-tight">
            Colours of the Day
          </h2>
          <div className="dreamy-divider" />
          <p className="mt-6 text-sm md:text-base text-muted-foreground max-w-lg mx-auto">
            We invite you to join us dressed in any of these colours
          </p>
          {config.colorOfDayDisclaimer && (
            <p className="mt-4 text-sm md:text-base text-rose-600 dark:text-rose-300 max-w-lg mx-auto italic">
              {config.colorOfDayDisclaimer}
            </p>
          )}
        </motion.div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 md:gap-14">
          {config.colorOfDay.map((color, i) => (
            <motion.div
              key={color.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15 }}
              className="flex flex-col items-center gap-4"
            >
              <div
                className="w-24 h-24 md:w-32 md:h-32 rounded-full ring-1 ring-[hsl(var(--gold)/0.4)] ring-offset-4 ring-offset-background"
                style={{ backgroundColor: color.hex, boxShadow: `0 10px 40px -8px ${color.hex}` }}
              />
              <p className="font-display text-xl md:text-2xl text-foreground">{color.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
