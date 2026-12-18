import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { config } from "@/config";

const SLIDE_MS = 5500;

const ComingSoon = () => (
  <div className="dreamy-card max-w-2xl mx-auto px-8 py-14 md:py-20 text-center">
    <div className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center border border-[hsl(var(--gold)/0.4)]">
      <Camera className="w-6 h-6" style={{ color: "hsl(var(--gold))" }} />
    </div>
    <p className="font-script text-4xl md:text-5xl text-foreground mb-3">Coming soon</p>
    <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
      Our pre-wedding photos are on their way. Check back soon for a glimpse of our story.
    </p>
  </div>
);

export const Gallery = () => {
  const photos = config.gallery;
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [[index, direction], setSlide] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  const count = photos.length;
  const go = useCallback(
    (step: number) => setSlide(([i]) => [(i + step + count) % count, step]),
    [count]
  );

  // Autoplay — pauses on hover, when paused, or while the tab is hidden
  useEffect(() => {
    if (count < 2 || paused || hovering) return;
    const t = setInterval(() => {
      if (!document.hidden) go(1);
    }, SLIDE_MS);
    return () => clearInterval(t);
  }, [count, paused, hovering, go]);

  // Keyboard arrows when the slideshow is on screen
  useEffect(() => {
    if (count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, go]);

  const photo = photos[index];

  return (
    <section ref={ref} id="gallery" className="relative py-20 md:py-28 scroll-mt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="eyebrow">✦ Our Story ✦</span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl mt-4 mb-5 tracking-tight text-dreamy epic-text">
            Pre-Wedding Moments
          </h2>
          <div className="dreamy-divider" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {count === 0 ? (
            <ComingSoon />
          ) : (
            <div className="max-w-5xl mx-auto">
              <div
                className="dreamy-card relative overflow-hidden p-2 md:p-3"
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                <div className="relative overflow-hidden rounded-[1.25rem] aspect-[4/5] sm:aspect-[3/2] bg-muted">
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                      key={index}
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 60, scale: 1.04 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: direction * -60 }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      drag={count > 1 ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -60) go(1);
                        else if (info.offset.x > 60) go(-1);
                      }}
                      className="absolute inset-0 cursor-grab active:cursor-grabbing"
                    >
                      {/* Blurred copy fills the frame so portrait & landscape photos are never cropped */}
                      <img
                        src={photo.src}
                        alt=""
                        aria-hidden
                        draggable={false}
                        className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-70 select-none"
                      />
                      {/* The photo itself, with a slow "Ken Burns" zoom */}
                      <motion.img
                        src={photo.src}
                        alt={photo.alt}
                        draggable={false}
                        initial={{ scale: 1 }}
                        animate={{ scale: 1.05 }}
                        transition={{ duration: SLIDE_MS / 1000 + 2, ease: "linear" }}
                        className="relative w-full h-full object-contain select-none"
                      />
                      {/* Soft dreamy vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                      {photo.caption && (
                        <p className="absolute bottom-6 inset-x-0 text-center font-script text-3xl md:text-4xl text-white drop-shadow-lg px-6">
                          {photo.caption}
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {count > 1 && (
                    <>
                      <button
                        onClick={() => go(-1)}
                        aria-label="Previous photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-black/30 hover:bg-black/50 backdrop-blur-md text-white border border-white/30 shadow-lg transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => go(1)}
                        aria-label="Next photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-black/30 hover:bg-black/50 backdrop-blur-md text-white border border-white/30 shadow-lg transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setPaused((p) => !p)}
                        aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                        className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-black/30 hover:bg-black/50 backdrop-blur-md text-white border border-white/30 shadow-lg transition-colors"
                      >
                        {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {count > 1 && (
                <div className="mt-6 flex items-center justify-center gap-2 flex-wrap">
                  {photos.map((p, i) => (
                    <button
                      key={p.src}
                      onClick={() => setSlide(([cur]) => [i, i > cur ? 1 : -1])}
                      aria-label={`Show photo ${i + 1}`}
                      className="h-2 rounded-full transition-all duration-500"
                      style={{
                        width: i === index ? 28 : 8,
                        background: i === index ? "hsl(var(--gold))" : "hsl(var(--foreground) / 0.2)",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
