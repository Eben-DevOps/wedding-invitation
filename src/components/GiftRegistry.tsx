import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { AlertTriangle, Building2, Check, Copy, Gift, Heart, QrCode, Wallet } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { config, type BankDetail } from "@/config";
import { useToast } from "@/hooks/use-toast";

const useCopy = () => {
  const { toast } = useToast();
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied((c) => (c === value ? null : c)), 1800);
      toast({ title: "Copied", description: `${label} copied to clipboard` });
    } catch {
      toast({ title: "Couldn't copy", description: "Please select and copy it manually.", variant: "destructive" });
    }
  };

  return { copy, copied };
};

const CopyButton = ({ isCopied, onClick, label }: { isCopied: boolean; onClick: () => void; label: string }) => (
  <button
    onClick={onClick}
    aria-label={`Copy ${label}`}
    className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center border border-[color:var(--glass-border)] hover:border-[hsl(var(--gold)/0.6)] transition-colors"
    style={{ color: "hsl(var(--gold))" }}
  >
    {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
  </button>
);

const DetailRow = ({
  detail,
  copied,
  onCopy,
}: {
  detail: BankDetail;
  copied: string | null;
  onCopy: (value: string, label: string) => void;
}) => (
  <div className="flex items-center justify-between gap-4 py-4 border-b border-[color:var(--glass-border)] last:border-0">
    <div className="min-w-0 text-left">
      <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">{detail.label}</p>
      <p
        className={
          detail.highlight
            ? "font-display text-2xl md:text-3xl tracking-wider text-foreground break-all"
            : "text-sm md:text-base text-foreground/90 break-words"
        }
      >
        {detail.value}
      </p>
    </div>
    {detail.copyable && (
      <CopyButton
        isCopied={copied === detail.value}
        onClick={() => onCopy(detail.value, detail.label)}
        label={detail.label}
      />
    )}
  </div>
);

export const GiftRegistry = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { copy, copied } = useCopy();

  const accounts = config.bankAccounts;
  const [activeCurrency, setActiveCurrency] = useState(accounts[0]?.currency);
  const active = accounts.find((a) => a.currency === activeCurrency) ?? accounts[0];

  const usdt = config.usdtTronAddress;
  const [showQR, setShowQR] = useState(false);

  return (
    <section ref={ref} id="gifts" className="relative py-20 md:py-28 scroll-mt-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="eyebrow">✦ With Gratitude ✦</span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl mt-4 mb-5 tracking-tight text-dreamy epic-text">
            Gift Registry
          </h2>
          <div className="dreamy-divider mb-8" />
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed italic font-light">
            Your presence is the greatest gift. For those who have asked, we are grateful for your
            love and generosity, and have shared the details below.
          </p>
        </motion.div>

        <div className={`grid grid-cols-1 gap-6 lg:gap-8 mx-auto items-start ${usdt ? "md:grid-cols-5 max-w-6xl" : "max-w-2xl"}`}>
          {/* BANK TRANSFER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className={`dreamy-card p-7 md:p-10 ${usdt ? "md:col-span-3" : ""}`}
          >
            <div className="flex items-center gap-4 mb-7">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center border border-[hsl(var(--gold)/0.35)]"
                style={{ color: "hsl(var(--gold))" }}
              >
                <Building2 className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="font-display text-2xl text-foreground">Bank Transfer</h3>
                <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Choose a currency</p>
              </div>
            </div>

            {/* Currency tabs */}
            <div role="tablist" className="flex gap-2 p-1.5 rounded-full bg-muted/60 border border-[color:var(--glass-border)] mb-6">
              {accounts.map((a) => {
                const isActive = a.currency === active?.currency;
                return (
                  <button
                    key={a.currency}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCurrency(a.currency)}
                    className="relative flex-1 rounded-full px-3 py-2.5 text-xs md:text-sm font-semibold tracking-wider transition-colors"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="currency-pill"
                        className="absolute inset-0 rounded-full bg-background shadow-md border border-[hsl(var(--gold)/0.35)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className={`relative ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                      {a.symbol} {a.currency}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={active.currency}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-[11px] tracking-[0.3em] uppercase mb-2" style={{ color: "hsl(var(--gold))" }}>
                    {active.label} account
                  </p>
                  {active.details.map((d) => (
                    <DetailRow key={d.label} detail={d} copied={copied} onCopy={copy} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* USDT (TRON) */}
          {usdt && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="dreamy-card p-7 md:p-10 md:col-span-2"
            >
              <div className="flex items-center gap-4 mb-7">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center border border-[hsl(var(--gold)/0.35)]"
                  style={{ color: "hsl(var(--gold))" }}
                >
                  <Wallet className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="font-display text-2xl text-foreground">USDT</h3>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Tron network (TRC20)</p>
                </div>
              </div>

              <div className="flex gap-3 items-start p-4 rounded-2xl mb-6 bg-amber-500/10 border border-amber-500/25">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-[13px] leading-relaxed text-amber-800 dark:text-amber-200/90 text-left">
                  Send <strong>USDT on the Tron (TRC20) network only</strong>. Sending another coin or using
                  another network will result in permanent loss.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 py-2">
                <div className="min-w-0 text-left">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">Wallet Address</p>
                  <p className="font-mono text-[13px] md:text-sm text-foreground break-all leading-relaxed">{usdt}</p>
                </div>
                <CopyButton isCopied={copied === usdt} onClick={() => copy(usdt, "USDT address")} label="USDT address" />
              </div>

              <button onClick={() => setShowQR((s) => !s)} className="dreamy-button mt-5 w-full">
                <QrCode className="w-4 h-4" /> {showQR ? "Hide QR Code" : "Show QR Code"}
              </button>

              <AnimatePresence>
                {showQR && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 mx-auto w-fit p-3 rounded-2xl bg-white shadow-inner">
                      <QRCodeSVG value={usdt} size={200} level="M" bgColor="#ffffff" fgColor="#2a0f1c" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-muted-foreground">
            <Gift className="w-3.5 h-3.5" style={{ color: "hsl(var(--gold))" }} />
            <span>With love, {config.partner1} &amp; {config.partner2}</span>
            <Heart className="w-3.5 h-3.5 fill-current" style={{ color: "hsl(var(--gold))" }} />
          </div>
        </div>
      </div>
    </section>
  );
};
