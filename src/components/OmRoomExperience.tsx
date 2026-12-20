"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { SITE_PROFILE } from "@/content/site";
import { SegwayModal } from "./rooms/SegwayModal";
import { StickyNoteModal } from "./rooms/StickyNoteModal";

const WELCOME_SPEECH =
  "Welcome to Om's room. Look around, or write a note to Om on the sticky notes.";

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
  const [stickyOpen, setStickyOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setShowSubtitle(false);
  }, []);

  const handleToggleSpeaker = useCallback(() => {
    if (isSpeaking || showSubtitle) {
      stopSpeech();
      return;
    }

    setShowSubtitle(true);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(WELCOME_SPEECH);
      utterance.rate = 0.96;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en-(GB|US)/i.test(v.lang) && /Samantha|Daniel|Google|Natural/i.test(v.name)) ??
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) utterance.voice = preferred;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setTimeout(() => setShowSubtitle(false), 1800);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setTimeout(() => setShowSubtitle(false), 4500);
      };

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } else {
      // Graceful subtitle-only fallback
      setTimeout(() => setShowSubtitle(false), 5000);
    }
  }, [isSpeaking, showSubtitle, stopSpeech]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#060405] select-none">
      <RoomScene
        isSpeaking={isSpeaking}
        onToggleSpeaker={handleToggleSpeaker}
        onOpenStickyNote={() => {
          setSegwayOpen(false);
          setStickyOpen(true);
        }}
        onOpenEssays={() => router.push("/essays")}
        onOpenBard={() => router.push("/bard")}
        onOpenWorldwatch={() => router.push("/worldwatch")}
        onOpenSegway={() => {
          setStickyOpen(false);
          setSegwayOpen(true);
        }}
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

      {/* Spoken welcome subtitle toast */}
      <AnimatePresence>
        {showSubtitle && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-7 z-30 flex justify-center px-4"
          >
            <div className="flex max-w-xl items-center gap-3.5 rounded-full border border-amber-300/30 bg-[#140b08]/92 px-5 py-3 shadow-2xl backdrop-blur-md">
              <Volume2 className="h-4 w-4 shrink-0 animate-pulse text-amber-400" />
              <p className="text-xs leading-relaxed text-amber-50/95 sm:text-sm">
                &ldquo;{WELCOME_SPEECH}&rdquo;
              </p>
              <button
                onClick={stopSpeech}
                aria-label="Stop welcome message"
                className="ml-1 rounded-full p-1 text-amber-200/55 transition hover:bg-amber-900/50 hover:text-amber-100"
              >
                <VolumeX className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Segway Video Popup when clicking the wheeled toy robot plugged into the Mac */}
      <AnimatePresence>
        {segwayOpen && <SegwayModal onClose={() => setSegwayOpen(false)} />}
      </AnimatePresence>

      {/* Sticky Note Popup when clicking the sticky note pad on the desk */}
      <AnimatePresence>
        {stickyOpen && <StickyNoteModal onClose={() => setStickyOpen(false)} />}
      </AnimatePresence>
    </main>
  );
}
