import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GamePage() {
  return (
    <main className="min-h-[60vh] mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <div className="space-y-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">
          Play and earn
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Accumulate 10,000 points in a single game to earn 100 USDC. Ready to play?
        </p>
        <div className="flex items-center gap-3">
          <Button asChild>
            <Link href="#start">Start game</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/">Back to Dashboard</Link>
          </Button>
        </div>
      </div>

      <section id="start" className="mt-10 border rounded-lg p-6">
        <h2 className="text-lg font-medium mb-2">Game Area (Placeholder)</h2>
        <p className="text-sm text-muted-foreground">
          Your game will appear here. Integrate your gameplay canvas or components in this section.
        </p>
      </section>
    </main>
  );
}