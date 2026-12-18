import { useMemo } from "react";

/**
 * Fixed, full-page dreamy backdrop: drifting pastel glows, twinkling
 * sparkles and a few slowly rising petals. Pure CSS animations so it stays
 * light on phones. Colours come from the theme tokens in index.css, so it
 * adapts automatically to light and dark mode.
 */
export const DreamyBackground = () => {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.5 + 1,
        delay: Math.random() * 6,
        duration: Math.random() * 4 + 3,
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 10 + 8,
        delay: Math.random() * 30,
        duration: Math.random() * 20 + 28,
      })),
    []
  );

  return (
    <div aria-hidden className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Soft drifting glows */}
      <div
        className="absolute -top-[15%] -left-[10%] w-[60vw] h-[60vw] rounded-full blur-[110px] animate-aurora"
        style={{ background: "hsl(var(--blush))", opacity: "var(--glow-opacity)" }}
      />
      <div
        className="absolute top-[30%] -right-[15%] w-[55vw] h-[55vw] rounded-full blur-[120px] animate-aurora"
        style={{ background: "hsl(var(--lilac))", opacity: "var(--glow-opacity)", animationDelay: "-9s" }}
      />
      <div
        className="absolute -bottom-[20%] left-[10%] w-[50vw] h-[50vw] rounded-full blur-[120px] animate-aurora"
        style={{ background: "hsl(var(--peach))", opacity: "var(--glow-opacity)", animationDelay: "-18s" }}
      />
      <div
        className="absolute top-[55%] left-[40%] w-[30vw] h-[30vw] rounded-full blur-[100px] animate-aurora"
        style={{ background: "hsl(var(--gold-soft))", opacity: "calc(var(--glow-opacity) * 0.5)", animationDelay: "-5s" }}
      />

      {/* Fine grain so the gradients feel like paper / film */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Twinkling sparkles (brighter at night) */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full animate-twinkle opacity-0 dark:mix-blend-screen"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            background: "hsl(var(--gold-soft))",
            boxShadow: "0 0 8px 2px hsl(var(--gold-soft) / 0.6)",
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {/* Rising petals */}
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute -bottom-10 animate-float-up opacity-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.8,
            borderRadius: "80% 0 80% 0",
            background: "linear-gradient(135deg, hsl(var(--blush)), hsl(var(--gold-soft) / 0.8))",
            filter: "blur(0.3px)",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
};
