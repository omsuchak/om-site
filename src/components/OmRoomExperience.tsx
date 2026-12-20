"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SITE_PROFILE } from "@/content/site";
import { SegwayModal } from "./rooms/SegwayModal";

const RoomScene = dynamic(
  () => import("./room/RoomScene").then((m) => m.RoomScene),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 flex items-center justify-center bg-[#060405]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-400/90 shadow-[0_0_20px_#ffaa3d]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-100/50">
            Entering Om&apos;s room
          </span>
        </div>
      </div>
    ),
  }
);

export function OmRoomExperience() {
  const router = useRouter();
  const [segwayOpen, setSegwayOpen] = useState(false);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#060405] select-none">
      <RoomScene
        onOpenEssays={() => router.push("/essays")}
        onOpenBard={() => router.push("/bard")}
        onOpenWorldwatch={() => router.push("/worldwatch")}
        onOpenSegway={() => setSegwayOpen(true)}
      />

      {/* Ultra-quiet top-left signature only — no top nav bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-10 sm:py-7">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_12px_#ffaa3d]" />
          <div>
            <div className="font-serif text-lg tracking-wide text-amber-50/95">
              {SITE_PROFILE.name}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-100/45">
              {SITE_PROFILE.location}
            </div>
          </div>
        </div>
      </header>

      {/* Segway Video Popup when clicking the wheeled toy robot plugged into the Mac */}
      <AnimatePresence>
        {segwayOpen && <SegwayModal onClose={() => setSegwayOpen(false)} />}
      </AnimatePresence>
    </main>
  );
}
