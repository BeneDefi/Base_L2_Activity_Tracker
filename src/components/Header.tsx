"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function Header() {
  const { theme, toggleTheme, isClient } = useTheme();

  return (
    <header className="w-full sticky top-0 z-30 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="mx-auto max-w-6xl px-3 sm:px-4 md:px-6 h-14 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-1.5 sm:gap-2 font-semibold text-xs sm:text-sm md:text-base min-w-0">
          <Image
            src="https://i.imgur.com/MrkXHxc.png"
            alt="logo"
            width={28}
            height={28}
            className="rounded flex-shrink-0"
          />
          <span className="tracking-tight truncate hidden xs:inline">Base L2 Activity Tracker</span>
          <span className="tracking-tight truncate xs:hidden">Base L2</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-2 text-sm">
          <a href="#dashboard" className="hover:underline underline-offset-4">Dashboard</a>
          <a href="#ads" className="hover:underline underline-offset-4">Ads</a>
          <a href="/game" className="hover:underline underline-offset-4">Game</a>
          <a href="https://base.org" target="_blank" rel="noreferrer" className="hover:underline underline-offset-4 hidden md:inline">Base</a>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme" className="w-8 h-8 sm:w-9 sm:h-9">
            {!isClient ? (
              <Moon className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : theme === "dark" ? (
              <Sun className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : (
              <Moon className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Button asChild size="sm" variant="default" className="text-xs px-2 sm:px-4">
            <a href="#connect">Connect</a>
          </Button>
        </div>
      </div>
    </header>
  );
}