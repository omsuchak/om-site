"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { FRAMED_POEM } from "@/content/poems";

interface PoemModalProps {
  onClose: () => void;
}

export function PoemModal({ onClose }: PoemModalProps) {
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
      transition={{ duration: 0.28 }}
      className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#080706]/80 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-[24px] border border-amber-300/25 bg-gradient-to-b from-[#231914] to-[#140e0b] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-9"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400/85">
              Framed on the Shelf · {FRAMED_POEM.year}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-amber-50">
              {FRAMED_POEM.title}
            </h2>
            <p className="mt-1 text-sm italic text-amber-200/70">
              by {FRAMED_POEM.author}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close framed poem"
            className="rounded-full border border-amber-200/15 p-1.5 text-amber-100/70 transition hover:border-amber-300/40 hover:bg-amber-900/40 hover:text-amber-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Poem stanzas */}
        <div className="space-y-5 border-y border-amber-200/12 py-6 font-serif text-[16px] leading-relaxed text-amber-50/92">
          {FRAMED_POEM.stanzas.map((stanza, idx) => (
            <p key={idx} className="space-y-0.5">
              {stanza.map((line, lIdx) => (
                <span key={lIdx} className="block">
                  {line}
                </span>
              ))}
            </p>
          ))}
        </div>

        {FRAMED_POEM.source && (
          <p className="mt-4 text-xs text-amber-200/50">
            {FRAMED_POEM.source}
            {FRAMED_POEM.externalUrl && (
              <>
                {" · "}
                <a
                  href={FRAMED_POEM.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-amber-300/80 underline-offset-2 hover:underline"
                >
                  Poetry Foundation
                  <ExternalLink className="h-3 w-3" />
                </a>
              </>
            )}
          </p>
        )}

        {/* Bottom link to Om's favorite poems */}
        <div className="mt-6 flex items-center justify-between gap-4 pt-1">
          <Link
            href="/poems"
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/20 px-5 py-2.5 text-xs font-medium text-amber-50 transition hover:bg-amber-500/35"
          >
            <span>Om&apos;s favorite poems</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            onClick={onClose}
            className="text-xs text-amber-200/55 transition hover:text-amber-100"
          >
            Back to desk
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
