import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { config } from "@/config";

const links = [
  { id: "details", label: "Details", mobile: false },
  { id: "gallery", label: "Gallery", mobile: true },
  { id: "gifts", label: "Gifts", mobile: true },
  { id: "contact", label: "Contact", mobile: true },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1.5 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        isScrolled
          ? "bg-background/60 backdrop-blur-xl border-b border-[color:var(--glass-border)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="wedding-container flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-script text-3xl md:text-4xl leading-none text-foreground"
          aria-label="Back to top"
        >
          {config.partner1[0]}
          <span style={{ color: "hsl(var(--gold))" }}>&amp;</span>
          {config.partner2[0]}
        </button>

        <div className="flex items-center gap-4 md:gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollToSection(l.id)}
              className={`${l.mobile ? "" : "hidden md:inline"} text-[11px] md:text-xs tracking-[0.2em] uppercase text-foreground/80 hover:text-foreground transition-colors relative group`}
            >
              {l.label}
              <span
                className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                style={{ background: "hsl(var(--gold))" }}
              />
            </button>
          ))}

          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle light and dark mode"
            className="relative w-9 h-9 md:w-10 md:h-10 rounded-full glass-card flex items-center justify-center hover:scale-105 transition-transform"
          >
            <Sun className="absolute h-4 w-4 transition-all duration-500 rotate-0 scale-100 dark:-rotate-90 dark:scale-0" style={{ color: "hsl(var(--gold))" }} />
            <Moon className="absolute h-4 w-4 transition-all duration-500 rotate-90 scale-0 dark:rotate-0 dark:scale-100" style={{ color: "hsl(var(--gold))" }} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};
