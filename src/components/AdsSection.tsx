"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Zap, Gamepad2, ExternalLink } from "lucide-react";

const ADS = [
  {
    id: "starmint",
    title: "Starmint — Arcade Space Shooter on Base",
    subtitle: "Farcaster Mini App • Blast through waves and mint your score on‑chain.",
    cta: "Play Starmint",
    href: "https://farcaster.xyz/miniapps/DEE7X1AmwTMp/space-shooter-game",
    video: "https://files.catbox.moe/7y570p.mp4",
  },
];

export default function AdsSection() {
  // Always open on refresh; user can dismiss for the current session
  const [open, setOpen] = useState<boolean>(true);
  const ad = ADS[0];

  return (
    <section id="ads" className="w-full relative z-10">
      <Card className="overflow-hidden border-0 shadow-none">
        <CardHeader className="pb-2 px-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] sm:text-xs font-medium text-muted-foreground">
              Sponsored
            </span>
            <CardTitle className="text-sm sm:text-base font-semibold tracking-tight">Featured Partner</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <motion.a
            key={ad.id}
            href={ad.href}
            target="_self"
            rel="noreferrer"
            aria-label={`${ad.title} — ${ad.subtitle}. Visit ${ad.href}`}
            className="group block relative"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
          >
            {/* Media with gradient ring */}
            <div className="relative rounded-xl p-[1.5px] bg-[conic-gradient(at_20%_120%,_#22d3ee,_#22c55e,_#60a5fa,_#22d3ee)]">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[calc(var(--radius-lg)+0.1rem)] bg-black/10">
                <video
                  src={ad.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/0" />

                {/* Corner ribbon */}
                <div className="pointer-events-none absolute left-0 top-0 -translate-x-8 -translate-y-4 rotate-[-20deg]">
                  <span className="inline-block bg-gradient-to-r from-sky-500 to-emerald-400 text-white text-[9px] sm:text-[10px] font-semibold tracking-wider px-2 sm:px-3 py-1 rounded-full shadow-md">
                    Exclusive
                  </span>
                </div>

                {/* Top-right badges */}
                <div className="absolute right-2 sm:right-3 top-2 sm:top-3 flex items-center gap-1 sm:gap-2">
                  <span className="inline-flex items-center gap-0.5 sm:gap-1 rounded-full bg-emerald-500/90 text-white px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold animate-pulse"><Zap className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Live now</span>
                  <span className="hidden sm:inline-flex items-center rounded-full bg-white/10 text-white/80 backdrop-blur px-2 py-0.5 text-[10px]">Built on Base</span>
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 p-3 sm:p-4 md:p-6 lg:p-8 flex flex-col justify-end">
                  <div className="max-w-xl text-white/90">
                    <div className="mb-1.5 sm:mb-2 flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="inline-flex items-center rounded-md bg-white/10 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[11px] uppercase tracking-wide"><ShieldCheck className="mr-0.5 sm:mr-1 h-2.5 w-2.5 sm:h-3 sm:w-3" />Base</span>
                      <span className="h-1 w-1 rounded-full bg-white/40" />
                      <span className="inline-flex items-center rounded-md bg-white/10 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[11px] uppercase tracking-wide"><Gamepad2 className="mr-0.5 sm:mr-1 h-2.5 w-2.5 sm:h-3 sm:w-3" />Farcaster</span>
                    </div>
                    <h3 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white drop-shadow">
                      {ad.title}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm md:text-base text-white/80 line-clamp-2">
                      {ad.subtitle}
                    </p>
                    <div className="mt-2 sm:mt-3 md:mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="relative inline-flex items-center rounded-lg bg-white text-black px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium overflow-hidden group/cta">
                        {ad.cta} <ExternalLink className="ml-1 h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/60 to-white/0 transition-transform duration-700 group-hover/cta:translate-x-full" />
                      </span>
                      <span className="hidden sm:inline text-[10px] sm:text-xs text-white/70">Score on-chain • No gas to play</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.a>

          {/* Bottom meta strip */}
          <div className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Zap className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-emerald-500" /> Arcade shooter</span>
              <span className="inline-flex items-center gap-1"><Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-blue-500" /> On-chain scores</span>
              <span className="hidden xs:inline-flex items-center gap-1"><ShieldCheck className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-amber-500" /> Farcaster Mini App</span>
            </div>
            <span className="text-xs sm:text-sm font-medium text-foreground/80">Play →</span>
          </div>
        </CardContent>
      </Card>

      {/* High-priority pop-up */}
      {/* <Dialog open={open} onOpenChange={setOpen}> */}
        {/* <DialogContent className="sm:max-w-md z-[9999] border-0 ring-1 ring-border bg-gradient-to-b from-background/90 to-background/60 backdrop-blur-xl shadow-2xl max-w-[calc(100vw-2rem)] mx-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-semibold">
                <Gamepad2 className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 text-blue-500" /> 
                <span className="min-w-0">Starmint — Play & Earn 100 USDC</span>
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
                Arcade space shooter on Base. Farcaster Mini App. Hit 100,000 points in a single run to claim your reward.
              </DialogDescription>
            </DialogHeader> */}

            {/* Benefits bullets */}
            {/* <ul className="mt-2 space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-emerald-500" /> Built on Base — secure, low fees</li>
              <li className="flex items-start gap-2"><Sparkles className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-blue-500" /> Farcaster Mini App — tap to play</li>
              <li className="flex items-start gap-2"><Zap className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-amber-500" /> On-chain verified score</li>
            </ul> */}

            {/* <DialogFooter className="mt-4 flex-col sm:flex-row gap-2">
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-muted-foreground"><ShieldCheck className="h-3 w-3" /> No gas to play</span>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="secondary" onClick={() => setOpen(false)} className="flex-1 sm:flex-none sm:min-w-[104px] text-sm">Maybe later</Button>
                <Button asChild className="flex-1 sm:flex-none sm:min-w-[130px] text-sm">
                  <a href="https://farcaster.xyz/miniapps/DEE7X1AmwTMp/space-shooter-game">Play Starmint</a>
                </Button>
              </div>
            </DialogFooter> */}

            {/* <p className="pt-2 text-[10px] sm:text-[11px] text-muted-foreground">
              By playing, you agree to the game rules. Rewards subject to verification and availability.
            </p>
          </motion.div>
        </DialogContent>
      </Dialog> */}
    </section>
  );
}