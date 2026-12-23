import { motion, useScroll, useTransform } from "framer-motion";
import { Countdown } from "./Countdown";
import { useRef } from "react";
import { config } from "@/config";

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.96]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const haloY = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16"
    >
      {/* Soft halo behind the names */}
      <motion.div
        aria-hidden
        style={{ y: haloY, background: "var(--gradient-hero)" }}
        className="absolute inset-0 pointer-events-none opacity-70"
      />
      <motion.div
        aria-hidden
        style={{ y: haloY }}
        className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full pointer-events-none"
      >
        <div
          className="w-full h-full rounded-full"
          style={{ background: "radial-gradient(circle, hsl(var(--gold-soft) / 0.35), transparent 65%)" }}
        />
      </motion.div>

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 w-full max-w-[1400px] mx-auto px-4 flex flex-col items-center justify-center h-full"
      >
        <motion.div
          className="text-center mb-8 md:mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-px w-10" style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold)))" }} />
            <span className="eyebrow !tracking-[0.5em]">{config.eventDateDisplay}</span>
            <span className="h-px w-10" style={{ background: "linear-gradient(90deg, hsl(var(--gold)), transparent)" }} />
          </div>
          <p className="text-xs md:text-sm tracking-[0.2em] uppercase text-muted-foreground font-light leading-relaxed">
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="inline-block">
              With the consent of our families,
            </motion.span>
            <br />
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="inline-block">
              we joyfully invite you to be a witness to our union.
            </motion.span>
          </p>
        </motion.div>

        <motion.div style={{ y: textY }} className="relative w-full flex flex-col items-center justify-center py-2 md:py-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-center text-[2.2rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[6.25rem] leading-[1.05] tracking-tight epic-text"
          >
            <span className="block font-display font-medium uppercase text-lg sm:text-2xl md:text-3xl lg:text-4xl tracking-[0.32em] pl-[0.32em] mb-1 md:mb-2" style={{ color: "hsl(var(--gold))" }}>{config.partner1Surname}</span>
            <span className="block text-dreamy">{config.partner1GivenNames}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.6, delay: 0.4, ease: "easeOut" }}
            className="font-script text-5xl md:text-6xl lg:text-7xl my-2 md:my-3 leading-none"
            style={{ color: "hsl(var(--gold))" }}
          >
            {config.conjunction}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-center text-[2.2rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[6.25rem] leading-[1.05] tracking-tight epic-text"
          >
            <span className="block font-display font-medium uppercase text-lg sm:text-2xl md:text-3xl lg:text-4xl tracking-[0.32em] pl-[0.32em] mb-1 md:mb-2" style={{ color: "hsl(var(--gold))" }}>{config.partner2Surname}</span>
            <span className="block text-dreamy">{config.partner2GivenNames}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-8 md:mt-10 text-center font-script text-3xl md:text-4xl text-foreground/80 px-2"
          >
            A celebration of love &amp; faith — and you are invited
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-10 md:mt-14 flex flex-col items-center w-full"
        >
          <Countdown />
        </motion.div>
      </motion.div>
    </section>
  );
};
