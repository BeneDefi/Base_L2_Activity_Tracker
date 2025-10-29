"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Trophy, TrendingUp, Gift, Star, Zap, Award, Clock, ExternalLink, ShieldCheck, Gamepad2 } from "lucide-react"
import { motion } from "framer-motion"

export default function AdsSection() {
  const [isOpen, setIsOpen] = useState(false)
  const [countdown, setCountdown] = useState(86400) // 24 hours in seconds

  // Define the ad object
  const ad = {
    id: "starmint-promo",
    href: "https://farcaster.xyz/miniapps/DEE7X1AmwTMp/space-shooter-game",
    video: "https://files.catbox.moe/7y570p.mp4", // Placeholder video URL
    title: "Space Shooter Game",
    subtitle: "Score on-chain • No gas to play • Win 200 USDC",
    cta: "Play Now"
  }

  useEffect(() => {
    // Auto-open popup after 2 seconds
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Countdown timer
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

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
            target="_blank"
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

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-[95vw] sm:max-w-[90vw] md:max-w-2xl border-none p-0 overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 max-h-[95vh] overflow-y-auto">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]" />
          </div>

          {/* Floating Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                initial={{
                  x: Math.random() * 100 + "%",
                  y: "100%",
                  opacity: 0,
                }}
                animate={{
                  y: "-10%",
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "linear",
                }}
              />
            ))}
          </div>

          <div className="relative z-10 p-4 sm:p-6 md:p-8">
            {/* Partnership Banner */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 sm:mb-6 relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 p-[2px]"
            >
              <div className="bg-gradient-to-br from-purple-900/95 to-indigo-900/95 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 backdrop-blur-sm">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3 flex-wrap">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-yellow-400" />
                  </motion.div>
                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs border-none">
                    EXCLUSIVE PARTNERSHIP
                  </Badge>
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-yellow-400" />
                  </motion.div>
                </div>
                
                <DialogHeader className="space-y-2 sm:space-y-3 md:space-y-4">
                  <DialogTitle className="text-xl sm:text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-orange-200 to-pink-200 leading-tight">
                    StarMint Partnership Announcement
                  </DialogTitle>
                  <DialogDescription className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed">
                    In our <span className="text-yellow-300 font-semibold">growing long-lasting partnership</span> with{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 font-bold text-base sm:text-lg md:text-xl">
                      StarMint
                    </span>
                    , we have decided to sponsor and reopen the promo!
                  </DialogDescription>
                </DialogHeader>
              </div>
            </motion.div>

            {/* Prize Display */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative mb-4 sm:mb-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-yellow-400/20 to-orange-500/20 p-4 sm:p-6 md:p-8 border-2 border-yellow-400/50"
            >
              {/* Shimmer Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <div className="relative z-10 text-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mb-3 sm:mb-4"
                >
                  <Trophy className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 mx-auto text-yellow-400 drop-shadow-[0_0_25px_rgba(250,204,21,0.8)]" />
                </motion.div>

                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300 mb-1 sm:mb-2">
                  200 USDC
                </h3>
                <p className="text-white/80 text-xs sm:text-sm mb-3 sm:mb-4">REWARD POOL</p>

                {/* Point Milestone */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 bg-black/30 rounded-lg sm:rounded-xl p-3 sm:p-4 backdrop-blur-sm">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 flex-shrink-0" />
                  <div className="text-left min-w-0">
                    <p className="text-white/60 text-[10px] sm:text-xs">Point Milestone</p>
                    <p className="text-lg sm:text-xl md:text-2xl font-bold text-white truncate">
                      500,000{" "}
                      <span className="text-sm sm:text-base md:text-lg text-yellow-400">points</span>
                    </p>
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                    className="flex-shrink-0"
                  >
                    <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Benefits List */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-4 sm:mb-6 space-y-2 sm:space-y-3"
            >
              {[
                { icon: Gift, text: "Get at least 500,000 points in a single game", color: "text-pink-400" },
                { icon: Award, text: "Bag a whopping 200 USDC instantly", color: "text-yellow-400" },
                { icon: Star, text: "Exclusive rewards for top performers", color: "text-purple-400" },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-2 sm:gap-3 bg-white/5 rounded-lg p-2.5 sm:p-3 backdrop-blur-sm border border-white/10"
                >
                  <benefit.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${benefit.color} flex-shrink-0`} />
                  <p className="text-white/90 text-xs sm:text-sm">{benefit.text}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mb-4 sm:mb-6 bg-black/40 rounded-lg sm:rounded-xl p-3 sm:p-4 backdrop-blur-sm border border-white/20"
            >
              {/* <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
                  <span className="text-white/80 text-xs sm:text-sm font-medium">Promo Ends In:</span>
                </div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
                  {formatTime(countdown)}
                </div>
              </div> */}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              className="space-y-2 sm:space-y-3"
            >
              <Button
                asChild
                className="w-full h-12 sm:h-14 text-base sm:text-lg font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-black hover:scale-105 transition-transform duration-200 shadow-[0_0_30px_rgba(251,191,36,0.5)] border-none"
              >
                <a href="https://farcaster.xyz/miniapps/DEE7X1AmwTMp/space-shooter-game" target="_blank" rel="noopener noreferrer">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Start Playing Now
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                </a>
              </Button>
              
              <Button
                onClick={() => setIsOpen(false)}
                variant="outline"
                className="w-full h-10 sm:h-12 text-sm sm:text-base font-medium bg-white/5 text-white border-white/20 hover:bg-white/10 hover:text-white transition-colors duration-200"
              >
                Play Later
              </Button>
            </motion.div>

            {/* Fine Print */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-center text-white/40 text-[10px] sm:text-xs mt-3 sm:mt-4 px-2"
            >
              * Terms and conditions apply. Must achieve 500,000 points in one game session.
            </motion.p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}