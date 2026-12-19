"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { ROOMS, RoomId, RoomMeta } from "@/content/site";

interface RoomShellProps {
  room: RoomMeta;
  onClose: () => void;
  onSelectRoom: (id: RoomId) => void;
  children: React.ReactNode;
}

export function RoomShell({ room, onClose, onSelectRoom, children }: RoomShellProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-8"
    >
      {/* Warm darkened backdrop */}
      <div
        className="absolute inset-0 bg-[#070403]/75 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Naked & Famous inspired interior lounge card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-amber-200/20 bg-gradient-to-b from-[#23110a] via-[#180c08] to-[#110806] shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
      >
        {/* Signature Naked & Famous circular glowing amber ceiling cut-out */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #ffbe66 0%, #f48a1d 45%, rgba(244,138,29,0) 75%)",
          }}
        />
        {/* Crisp circular chrome ring echoing the recessed ceiling light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full border border-amber-200/25 bg-gradient-to-b from-amber-200/20 to-transparent"
        />

        {/* Room top bar */}
        <header className="relative z-10 flex items-center justify-between border-b border-amber-200/12 px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="group inline-flex items-center gap-1.5 rounded-full border border-amber-200/15 bg-amber-950/40 px-3 py-1.5 text-xs text-amber-100/80 transition hover:border-amber-300/40 hover:bg-amber-900/50 hover:text-amber-50"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Waterfront</span>
            </button>
            <span className="hidden h-3.5 w-px bg-amber-200/15 sm:inline-block" />
            <div className="hidden items-center gap-2 text-xs sm:flex">
              <span className="font-mono tracking-widest text-amber-400/90">
                ROOM {room.roomNumber}
              </span>
              <span className="text-amber-200/35">·</span>
              <span className="text-amber-100/70">{room.subtitle}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close room"
            className="rounded-full border border-amber-200/15 p-1.5 text-amber-100/70 transition hover:border-amber-300/40 hover:bg-amber-900/40 hover:text-amber-50"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        {/* Scrollable room interior */}
        <div className="relative z-10 flex-1 overflow-y-auto px-6 py-7 sm:px-10 sm:py-9">
          {children}
        </div>

        {/* Quiet chrome-trimmed floor hallway bar to step into another room */}
        <footer className="relative z-10 flex items-center gap-1.5 overflow-x-auto border-t border-amber-200/12 bg-[#0f0705]/80 px-5 py-3 sm:px-8">
          <span className="mr-2 shrink-0 font-mono text-[10px] uppercase tracking-widest text-amber-200/40">
            Rooms
          </span>
          {ROOMS.map((r) => {
            const active = r.id === room.id;
            return (
              <button
                key={r.id}
                onClick={() => onSelectRoom(r.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs transition ${
                  active
                    ? "border border-amber-300/45 bg-amber-500/20 font-medium text-amber-100"
                    : "border border-transparent text-amber-100/55 hover:border-amber-200/20 hover:bg-amber-950/50 hover:text-amber-100"
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] text-amber-400/80">
                  {r.roomNumber}
                </span>
                {r.title}
              </button>
            );
          })}
        </footer>
      </motion.div>
    </motion.div>
  );
}
