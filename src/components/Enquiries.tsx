import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MessageCircle, Phone, Plane, BedDouble } from "lucide-react";
import { config } from "@/config";

const digitsOnly = (s: string) => s.replace(/\D/g, "");

export const Enquiries = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const contacts = config.enquiryContacts;

  return (
    <section ref={ref} id="contact" className="relative py-20 md:py-28 scroll-mt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="dreamy-card max-w-3xl mx-auto px-6 py-12 md:px-14 md:py-16 text-center"
        >
          <span className="eyebrow">✦ Enquiries ✦</span>
          <h2 className="font-display text-4xl md:text-6xl mt-4 mb-5 tracking-tight text-dreamy epic-text">
            Travel &amp; Stay
          </h2>
          <div className="dreamy-divider mb-8" />

          <div className="flex items-center justify-center gap-6 mb-6" style={{ color: "hsl(var(--gold))" }}>
            <Plane className="w-5 h-5" />
            <span className="h-px w-8 bg-current opacity-40" />
            <BedDouble className="w-5 h-5" />
          </div>

          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            For further information, please contact us for any enquiries on travel
            information and accommodation recommendations.
          </p>

          {contacts.length === 0 ? (
            <p className="mt-10 font-script text-3xl text-foreground/80">Contact details coming soon</p>
          ) : (
            <div className={`mt-10 grid gap-5 ${contacts.length > 1 ? "sm:grid-cols-2" : "max-w-sm mx-auto"}`}>
              {contacts.map((c) => (
                <div
                  key={c.phone ?? c.email ?? c.name}
                  className="rounded-2xl border border-[color:var(--glass-border)] bg-background/40 px-6 py-7"
                >
                  {c.name && <p className="font-display text-2xl text-foreground">{c.name}</p>}
                  {c.role && (
                    <p className="mt-1 text-[11px] tracking-[0.3em] uppercase text-muted-foreground">{c.role}</p>
                  )}
                  {c.phone && <p className={`${c.name ? "mt-3 text-sm" : "font-display text-2xl"} text-foreground/90 tracking-wide`}>{c.phone}</p>}
                  {c.email && <p className="mt-1 text-sm text-foreground/80 break-all">{c.email}</p>}

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {c.phone && (
                      <a href={`tel:+${digitsOnly(c.phone)}`} className="dreamy-button !px-4 !py-2.5">
                        <Phone className="w-3.5 h-3.5" /> Call
                      </a>
                    )}
                    {c.phone && c.whatsapp && (
                      <a
                        href={`https://wa.me/${digitsOnly(c.phone)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dreamy-button !px-4 !py-2.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </a>
                    )}
                    {c.email && (
                      <a href={`mailto:${c.email}`} className="dreamy-button !px-4 !py-2.5">
                        <Mail className="w-3.5 h-3.5" /> Email
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
