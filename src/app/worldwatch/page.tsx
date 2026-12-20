import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { WorldWatchApp } from "@/components/worldwatch/WorldWatchApp";

export const metadata = {
  title: "WorldWatch — Om Suchak",
};

export default function WorldWatchPage() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#1f100a] via-[#150a07] to-[#0d0605] px-5 py-8 text-amber-50 sm:px-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #ffbe66 0%, #f48a1d 45%, rgba(244,138,29,0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between border-b border-amber-200/12 pb-5">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-amber-200/15 bg-amber-950/40 px-3.5 py-1.5 text-xs text-amber-100/80 transition hover:border-amber-300/40 hover:bg-amber-900/50 hover:text-amber-50"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Om&apos;s desk</span>
          </Link>

          <a
            href="https://github.com/omsuchak/worldwatch"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-500/15 px-3.5 py-1.5 text-xs font-medium text-amber-100 transition hover:bg-amber-500/25"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <h1 className="mb-7 font-serif text-4xl font-medium tracking-tight text-amber-50 sm:text-5xl">
          WorldWatch
        </h1>

        <WorldWatchApp />
      </div>
    </main>
  );
}
