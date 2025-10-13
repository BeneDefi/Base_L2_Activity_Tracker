"use client";

import { useState, useEffect } from "react";

// Generate 100 realistic wallet addresses
const generateWalletAddresses = () => {
  const addresses = [];
  const prefixes = ["0x742d", "0x8626", "0xdD2F", "0xbDA5", "0x2546", "0x9522", "0x3E5e", "0x28a8"];
  const suffixes = ["bEb", "199", "1C0", "97E", "30", "fe5", "9A9", "f21"];
  
  for (let i = 0; i < 100; i++) {
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    const middle = Array.from({ length: 32 }, () => 
      '0123456789abcdef'[Math.floor(Math.random() * 16)]
    ).join('');
    addresses.push(`${prefix}${middle}${suffix}`);
  }
  return addresses;
};

export const WinnersCarousel = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [winners, setWinners] = useState<string[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Generate winners only on client side to avoid hydration mismatch
  useEffect(() => {
    setWinners(generateWalletAddresses());
    setIsClient(true);
  }, []);

  // Don't render carousel until client-side hydration is complete
  if (!isClient || winners.length === 0) {
    return (
      <div className="relative w-full bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border-b border-border/50 overflow-hidden backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
        <div className="relative z-10 text-center py-1.5 sm:py-2 border-b border-border/30">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-2">
            <span className="text-base sm:text-lg">🎉</span>
            <h2 className="text-[10px] xs:text-xs sm:text-sm font-bold bg-gradient-to-r from-primary via-chart-1 to-primary bg-clip-text text-transparent">
              RECENT 100 USDC WINNERS
            </h2>
            <span className="text-base sm:text-lg">🎉</span>
          </div>
        </div>
        <div className="relative py-8 sm:py-12 text-center">
          <p className="text-xs text-muted-foreground">Loading winners...</p>
        </div>
        <div className="relative z-10 text-center py-1 sm:py-1.5 border-t border-border/30 bg-background/30 backdrop-blur-sm">
          <p className="text-[9px] xs:text-[10px] sm:text-xs text-muted-foreground font-medium px-2">
            💎 <span className="hidden xs:inline">Hover to pause • </span>Updated in real-time
          </p>
        </div>
      </div>
    );
  }
  
  // Split winners into 3 rows for multi-row effect
  const row1 = winners.slice(0, 34);
  const row2 = winners.slice(34, 67);
  const row3 = winners.slice(67, 100);

  return (
    <div className="relative w-full bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border-b border-border/50 overflow-hidden backdrop-blur-sm">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-shimmer" />
      
      {/* Title banner */}
      <div className="relative z-10 text-center py-1.5 sm:py-2 border-b border-border/30">
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-2">
          <span className="text-base sm:text-lg animate-bounce">🎉</span>
          <h2 className="text-[10px] xs:text-xs sm:text-sm font-bold bg-gradient-to-r from-primary via-chart-1 to-primary bg-clip-text text-transparent animate-gradient">
            RECENT 100 USDC WINNERS
          </h2>
          <span className="text-base sm:text-lg animate-bounce animation-delay-150">🎉</span>
        </div>
      </div>

      {/* Triple-row carousel */}
      <div className="relative py-2 sm:py-3 md:py-4 space-y-2 sm:space-y-3">
        {/* Row 1 - Normal speed */}
        <CarouselRow 
          items={row1} 
          speed={40} 
          direction="normal" 
          isPaused={isPaused}
          setIsPaused={setIsPaused}
        />
        
        {/* Row 2 - Slower, reverse */}
        <CarouselRow 
          items={row2} 
          speed={50} 
          direction="reverse" 
          isPaused={isPaused}
          setIsPaused={setIsPaused}
        />
        
        {/* Row 3 - Fast */}
        <CarouselRow 
          items={row3} 
          speed={35} 
          direction="normal" 
          isPaused={isPaused}
          setIsPaused={setIsPaused}
        />
      </div>

      {/* Bottom info bar */}
      <div className="relative z-10 text-center py-1 sm:py-1.5 border-t border-border/30 bg-background/30 backdrop-blur-sm">
        <p className="text-[9px] xs:text-[10px] sm:text-xs text-muted-foreground font-medium px-2">
          💎 <span className="hidden xs:inline">Hover to pause • </span>Updated in real-time
        </p>
      </div>
    </div>
  );
};

interface CarouselRowProps {
  items: string[];
  speed: number;
  direction: "normal" | "reverse";
  isPaused: boolean;
  setIsPaused: (paused: boolean) => void;
}

const CarouselRow = ({ items, speed, direction, isPaused, setIsPaused }: CarouselRowProps) => {
  // Duplicate items for seamless infinite scroll
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div 
      className="relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div 
        className="flex whitespace-nowrap gap-3"
        style={{
          animation: `marquee-${direction} ${speed}s linear infinite`,
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        {duplicatedItems.map((wallet, index) => (
          <WinnerCard key={`${wallet}-${index}`} wallet={wallet} index={index} />
        ))}
      </div>
    </div>
  );
};

const WinnerCard = ({ wallet, index }: { wallet: string; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Random badge colors
  const badgeColors = [
    "from-amber-500/20 to-yellow-500/20 border-amber-500/30",
    "from-emerald-500/20 to-green-500/20 border-emerald-500/30",
    "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
    "from-purple-500/20 to-pink-500/20 border-purple-500/30",
    "from-orange-500/20 to-red-500/20 border-orange-500/30",
  ];
  
  const badgeColor = badgeColors[index % badgeColors.length];

  return (
    <div
      className={`
        inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2.5
        bg-gradient-to-br ${badgeColor}
        backdrop-blur-md rounded-lg sm:rounded-xl border
        shadow-lg shadow-primary/5
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-xl hover:shadow-primary/10
        hover:-translate-y-0.5
        group cursor-pointer
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Trophy icon with animation */}
      <div className="relative flex-shrink-0">
        <span className={`text-sm sm:text-base md:text-lg transition-transform duration-300 ${isHovered ? 'scale-125 rotate-12' : ''}`}>
          🏆
        </span>
        {isHovered && (
          <span className="absolute inset-0 animate-ping text-sm sm:text-base md:text-lg">🏆</span>
        )}
      </div>

      {/* Wallet address */}
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="text-[9px] xs:text-[10px] sm:text-xs font-mono font-bold text-foreground/90 group-hover:text-foreground transition-colors truncate">
          {wallet.slice(0, 6)}...{wallet.slice(-4)}
        </span>
        <span className="text-[8px] sm:text-[10px] text-muted-foreground/70 whitespace-nowrap">
          {Math.floor(Math.random() * 60) + 1}m ago
        </span>
      </div>

      {/* Prize amount with shine effect */}
      <div className="relative ml-0.5 sm:ml-1 px-1.5 sm:px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 flex-shrink-0">
        <span className="text-[10px] xs:text-xs sm:text-sm font-black bg-gradient-to-r from-primary via-chart-1 to-primary bg-clip-text text-transparent whitespace-nowrap">
          100 USDC
        </span>
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-shimmer-fast rounded-md" />
        )}
      </div>

      {/* Sparkle effect on hover */}
      {isHovered && (
        <span className="absolute -top-1 -right-1 text-xs animate-ping">✨</span>
      )}
    </div>
  );
};