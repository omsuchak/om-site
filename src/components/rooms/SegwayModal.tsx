"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { SITE_PROFILE } from "@/content/site";

interface SegwayModalProps {
  onClose: () => void;
}

export function SegwayModal({ onClose }: SegwayModalProps) {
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
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#050406]/75 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[26px] border border-amber-300/25 bg-gradient-to-b from-[#23120b] to-[#120906] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-7"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400/90">
              Waterfront Promenade · Street Find
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-amber-50 sm:text-3xl">
              I built a Segway as a kid
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Segway popup"
            className="rounded-full border border-amber-200/15 p-1.5 text-amber-100/70 transition hover:border-amber-300/40 hover:bg-amber-900/40 hover:text-amber-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Clean 16:9 YouTube embed */}
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-amber-200/15 bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${SITE_PROFILE.links.segwayEmbedId}?rel=0`}
            title="I built a Segway as a kid"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xs text-amber-100/65">
            Self-balancing hardware, before the AI models.
          </p>
          <a
            href={SITE_PROFILE.links.segwayVideo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-500/15 px-3.5 py-1.5 text-xs font-medium text-amber-100 transition hover:bg-amber-500/30"
          >
            <span>Open on YouTube</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
