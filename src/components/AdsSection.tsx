"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Trophy, TrendingUp, Gift, Star, Zap, Award, Clock } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function AdsSection() {
  const [isOpen, setIsOpen] = useState(false)
  const [countdown, setCountdown] = useState(86400) // 24 hours in seconds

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
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl border-none p-0 overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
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

        <div className="relative z-10 p-8">
          {/* Partnership Banner */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 relative overflow-hidden rounded-2xl bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 p-[2px]"
          >
            <div className="bg-gradient-to-br from-purple-900/95 to-indigo-900/95 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-6 h-6 text-yellow-400" />
                </motion.div>
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-3 py-1 text-xs border-none">
                  EXCLUSIVE PARTNERSHIP
                </Badge>
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Star className="w-6 h-6 text-yellow-400" />
                </motion.div>
              </div>
              
              <DialogHeader className="space-y-4">
                <DialogTitle className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-orange-200 to-pink-200 leading-tight">
                  StarMint Partnership Announcement
                </DialogTitle>
                <DialogDescription className="text-white/90 text-lg leading-relaxed">
                  In our <span className="text-yellow-300 font-semibold">growing long-lasting partnership</span> with{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 font-bold text-xl">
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
            className="relative mb-6 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-orange-500/20 p-8 border-2 border-yellow-400/50"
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
                className="mb-4"
              >
                <Trophy className="w-16 h-16 mx-auto text-yellow-400 drop-shadow-[0_0_25px_rgba(250,204,21,0.8)]" />
              </motion.div>

              <h3 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300 mb-2">
                200 USDC
              </h3>
              <p className="text-white/80 text-sm mb-4">REWARD POOL</p>

              {/* Point Milestone */}
              <div className="flex items-center justify-center gap-3 bg-black/30 rounded-xl p-4 backdrop-blur-sm">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <div className="text-left">
                  <p className="text-white/60 text-xs">Point Milestone</p>
                  <p className="text-2xl font-bold text-white">
                    500,000{" "}
                    <span className="text-lg text-yellow-400">points</span>
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Zap className="w-6 h-6 text-yellow-400" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Benefits List */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-6 space-y-3"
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
                className="flex items-center gap-3 bg-white/5 rounded-lg p-3 backdrop-blur-sm border border-white/10"
              >
                <benefit.icon className={`w-5 h-5 ${benefit.color} flex-shrink-0`} />
                <p className="text-white/90 text-sm">{benefit.text}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-6 bg-black/40 rounded-xl p-4 backdrop-blur-sm border border-white/20"
          >
            {/* <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-400" />
                <span className="text-white/80 text-sm font-medium">Promo Ends In:</span>
              </div>
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
                {formatTime(countdown)}
              </div>
            </div> */}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Button
              onClick={() => setIsOpen(false)}
              className="w-full h-14 text-lg font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-black hover:scale-105 transition-transform duration-200 shadow-[0_0_30px_rgba(251,191,36,0.5)] border-none"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Playing Now
              <Sparkles className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>

          {/* Fine Print */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center text-white/40 text-xs mt-4"
          >
            * Terms and conditions apply. Must achieve 500,000 points in one game session.
          </motion.p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
