"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { MobileTurntableHome } from "./MobileTurntableHome";
import { SegwayModal } from "./rooms/SegwayModal";
import { StickyNoteModal } from "./rooms/StickyNoteModal";

const WELCOME_SPEECH =
  "Welcome to Om's desk — yes, pronounced Ohm, like yoga. Look around, or leave Om a note on the sticky notes.";

const RoomScene = dynamic(
  () => import("./room/RoomScene").then((m) => m.RoomScene),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 flex items-center justify-center bg-[#ece5d8]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-600/80" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-stone-500">
            Entering Om&apos;s desk
          </span>
        </div>
      </div>
    ),
  }
);

export function OmRoomExperience() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [segwayOpen, setSegwayOpen] = useState(false);
  const [stickyOpen, setStickyOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mobileHomeRef = useRef<HTMLDivElement | null>(null);
  const modalOpen = segwayOpen || stickyOpen;

  useEffect(() => {
    const el = mobileHomeRef.current;
    if (!el) return;
    el.inert = modalOpen;
  }, [modalOpen, isMobile]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }
    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  const stopSpeech = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setShowSubtitle(false);
  }, []);

  const playSpeechFallback = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(WELCOME_SPEECH);
      utterance.rate = 0.96;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en-(GB|US)/i.test(v.lang) && /Samantha|Daniel|Google|Natural/i.test(v.name)) ??
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) utterance.voice = preferred;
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
      setTimeout(() => setShowSubtitle(false), 5000);
    }
  }, []);

  const handleToggleSpeaker = useCallback(() => {
    if (isSpeaking || showSubtitle) {
      stopSpeech();
      return;
    }

    setShowSubtitle(true);
    setIsSpeaking(true);

    // Prefer pre-generated static ElevenLabs MP3 (/audio/welcome.mp3) — 0 live API calls
    const audio = new Audio("/audio/welcome.mp3");
    audioRef.current = audio;
    audio.onended = () => {
      audioRef.current = null;
      setIsSpeaking(false);
      setTimeout(() => setShowSubtitle(false), 1800);
    };
    audio.onerror = () => {
      audioRef.current = null;
      playSpeechFallback();
    };
    audio.play().catch(() => {
      audioRef.current = null;
      playSpeechFallback();
    });
  }, [isSpeaking, showSubtitle, stopSpeech, playSpeechFallback]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <main
      className={
        isMobile
          ? "relative min-h-[100dvh] w-full bg-[#14110f]"
          : "relative h-screen w-screen overflow-hidden bg-[#14110f] select-none"
      }
    >
      {isMobile === true ? (
        <div ref={mobileHomeRef} aria-hidden={modalOpen}>
          <MobileTurntableHome
            isSpeaking={isSpeaking}
            onToggleSpeaker={handleToggleSpeaker}
            onOpenStickyNote={() => {
              setSegwayOpen(false);
              setStickyOpen(true);
            }}
            onOpenPoem={() => router.push("/lists")}
            onOpenEssays={() => router.push("/notebook")}
            onOpenBard={() => router.push("/bard")}
            onOpenWorldwatch={() => router.push("/worldwatch")}
            onOpenSegway={() => {
              setStickyOpen(false);
              setSegwayOpen(true);
            }}
          />
        </div>
      ) : isMobile === false ? (
        <RoomScene
          isSpeaking={isSpeaking}
          onToggleSpeaker={handleToggleSpeaker}
          onOpenStickyNote={() => {
            setSegwayOpen(false);
            setStickyOpen(true);
          }}
          onOpenPoem={() => router.push("/lists")}
          onOpenEssays={() => router.push("/notebook")}
          onOpenBard={() => router.push("/bard")}
          onOpenWorldwatch={() => router.push("/worldwatch")}
          onOpenSegway={() => {
            setStickyOpen(false);
            setSegwayOpen(true);
          }}
        />
      ) : null}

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
            <div className="flex max-w-xl items-center gap-3.5 rounded-full border border-stone-900/15 bg-[#181a1e]/92 px-5 py-3 shadow-2xl backdrop-blur-md">
              <Volume2 className="h-4 w-4 shrink-0 animate-pulse text-amber-400" />
              <p className="text-xs leading-relaxed text-stone-100 sm:text-sm">
                &ldquo;{WELCOME_SPEECH}&rdquo;
              </p>
              <button
                onClick={stopSpeech}
                aria-label="Stop welcome message"
                className="ml-1 rounded-full p-1 text-stone-400 transition hover:bg-white/10 hover:text-white"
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
