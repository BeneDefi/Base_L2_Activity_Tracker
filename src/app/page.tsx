"use client";

import { useState } from "react";
import Header from "@/components/Header";
import WalletConnect from "@/components/WalletConnect";
import Dashboard from "@/components/Dashboard";
import AdsSection from "@/components/AdsSection";
// import { WinnersCarousel } from "@/components/WinnersCarousel";

export default function Home() {
  const [address, setAddress] = useState<string>("");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {/* <WinnersCarousel /> */}

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full border-b bg-gradient-to-b from-secondary to-background">
          <div className="mx-auto max-w-6xl px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
              Track Base L2 On-chain Activity
            </h1>
            <p className="mt-2 text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl">
              Connect your wallet or paste any Base address to view transactions sent and received, balance, and gas metrics.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8 space-y-4 sm:space-y-6">
          <WalletConnect onAddressChange={setAddress} />
          <Dashboard address={address} />
          <AdsSection />
        </div>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-3 sm:px-4 md:px-6 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
          <p className="text-muted-foreground text-center sm:text-left">© {new Date().getFullYear()} Base L2 Activity Tracker</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a href="#dashboard" className="hover:underline underline-offset-4">Dashboard</a>
            <a href="#ads" className="hover:underline underline-offset-4">Ads</a>
            <a href="https://base.blockscout.com" target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">Explorer</a>
          </div>
        </div>
      </footer>
    </div>
  );
}