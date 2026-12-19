"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ROOMS, RoomId, SITE_PROFILE } from "@/content/site";
import type { Essay } from "@/lib/essays";
import { RoomShell } from "./rooms/RoomShell";
import { EssaysRoom } from "./rooms/EssaysRoom";
import { ProjectRoom } from "./rooms/ProjectRoom";
import { AboutRoom } from "./rooms/AboutRoom";
import { SegwayModal } from "./rooms/SegwayModal";

const CityScene = dynamic(
  () => import("./scene/CityScene").then((m) => m.CityScene),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 flex items-center justify-center bg-[#04060d]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-400/90 shadow-[0_0_20px_#ffaa3d]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-100/50">
            By the water
          </span>
        </div>
      </div>
    ),
  }
);

interface WaterfrontExperienceProps {
  essays: Essay[];
}

export function WaterfrontExperience({ essays }: WaterfrontExperienceProps) {
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null);
  const [segwayOpen, setSegwayOpen] = useState(false);

  const currentRoomMeta = ROOMS.find((r) => r.id === activeRoom) ?? null;
  const isOverlayOpen = Boolean(activeRoom || segwayOpen);

  const handleOpenRoom = (id: RoomId) => {
    setSegwayOpen(false);
    setActiveRoom(id);
  };

  const handleOpenSegway = () => {
    setActiveRoom(null);
    setSegwayOpen(true);
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#04060d] select-none">
      {/* Full-bleed 3D Moonlit Waterfront City */}
      <CityScene
        activeRoom={activeRoom}
        segwayOpen={segwayOpen}
        onSelectRoom={handleOpenRoom}
        onSelectSegway={handleOpenSegway}
      />

      {/* Minimalist Perfect Days HUD (quiet corners, maximum negative space) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-10 sm:py-7">
        <button
          onClick={() => {
            setActiveRoom(null);
            setSegwayOpen(false);
          }}
          className="pointer-events-auto group flex items-center gap-3 text-left"
        >
          <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_12px_#ffaa3d] transition-transform group-hover:scale-125" />
          <div>
            <div className="font-serif text-lg tracking-wide text-amber-50/95">
              {SITE_PROFILE.name}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300/55">
              {SITE_PROFILE.location} · Waterfront
            </div>
          </div>
        </button>

        {/* Minimal Directory */}
        <nav className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/10 bg-[#080d19]/65 px-2 py-1.5 backdrop-blur-md">
          <button
            onClick={() => handleOpenRoom("essays")}
            className="rounded-full px-3 py-1 text-xs text-slate-200/85 transition hover:bg-amber-400/15 hover:text-amber-100"
          >
            Essays
          </button>
          <button
            onClick={() => handleOpenRoom("project-bard")}
            className="rounded-full px-3 py-1 text-xs text-slate-200/85 transition hover:bg-amber-400/15 hover:text-amber-100"
          >
            Projects
          </button>
          <button
            onClick={() => handleOpenRoom("about")}
            className="rounded-full px-3 py-1 text-xs text-slate-200/85 transition hover:bg-amber-400/15 hover:text-amber-100"
          >
            About
          </button>
          <span className="mx-0.5 hidden h-3 w-px bg-white/10 sm:inline-block" />
          <a
            href={SITE_PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-full px-3 py-1 text-xs text-amber-200/85 transition hover:bg-amber-400/15 hover:text-amber-100 sm:inline-flex"
          >
            GitHub
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </nav>
      </header>

      {/* Quiet bottom cue when viewing the exterior waterfront */}
      <AnimatePresence>
        {!isOverlayOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.5 }}
            className="pointer-events-none fixed inset-x-0 bottom-7 z-20 flex justify-center px-4"
          >
            <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/10 bg-[#070b15]/60 px-4 py-2 text-[11px] tracking-wide text-slate-200/75 backdrop-blur-md">
              <span>Click any lit window to step inside</span>
              <span className="text-amber-300/40">·</span>
              <button
                onClick={handleOpenSegway}
                className="text-amber-300/90 transition hover:text-amber-200"
              >
                or the Segway by the water
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Interior Room Overlay (Naked & Famous Lounge Aesthetic) */}
      <AnimatePresence>
        {currentRoomMeta && (
          <RoomShell
            key={currentRoomMeta.id}
            room={currentRoomMeta}
            onClose={() => setActiveRoom(null)}
            onSelectRoom={handleOpenRoom}
          >
            {currentRoomMeta.id === "essays" && <EssaysRoom essays={essays} />}
            {currentRoomMeta.id === "about" && (
              <AboutRoom onOpenSegway={handleOpenSegway} />
            )}
            {currentRoomMeta.category === "project" &&
              PROJECTS[currentRoomMeta.id] && (
                <ProjectRoom
                  project={PROJECTS[currentRoomMeta.id]}
                  roomNumber={currentRoomMeta.roomNumber}
                />
              )}
          </RoomShell>
        )}
      </AnimatePresence>

      {/* Parked Segway Video Modal */}
      <AnimatePresence>
        {segwayOpen && <SegwayModal onClose={() => setSegwayOpen(false)} />}
      </AnimatePresence>
    </main>
  );
}
