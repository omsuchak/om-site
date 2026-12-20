"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import type { MediaListSection } from "@/content/lists";

const TAB_COLORS: Record<MediaListSection["id"], { bg: string; border: string; text: string }> = {
  poems: { bg: "bg-[#b84a39]", border: "border-[#d86b58]", text: "text-amber-50" },
  books: { bg: "bg-[#2b634b]", border: "border-[#468a6c]", text: "text-emerald-50" },
  essays: { bg: "bg-[#b9822d]", border: "border-[#dfa84e]", text: "text-amber-50" },
  movies: { bg: "bg-[#2e4b73]", border: "border-[#4e72a3]", text: "text-sky-50" },
};

const ROMAN = ["I", "II", "III", "IV"];

export function MediaFlipBook({ sections }: { sections: MediaListSection[] }) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const active = sections[chapterIdx] ?? sections[0];

  const goTo = (nextIdx: number) => {
    if (nextIdx === chapterIdx || nextIdx < 0 || nextIdx >= sections.length) return;
    setDirection(nextIdx > chapterIdx ? 1 : -1);
    setChapterIdx(nextIdx);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(Math.min(sections.length - 1, chapterIdx + 1));
      if (e.key === "ArrowLeft") goTo(Math.max(0, chapterIdx - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="relative mx-auto max-w-5xl pt-2">
      {/* Hardcover outer leather binding */}
      <div className="relative rounded-[28px] border border-[#4a3525] bg-gradient-to-br from-[#3a2618] via-[#28190f] to-[#1e120b] p-3 shadow-[0_32px_90px_rgba(0,0,0,0.75)] sm:p-5">
        {/* Protruding clickable sticky tabs on the right edge (desktop) */}
        <div className="hidden flex-col gap-2.5 lg:flex lg:absolute lg:-right-28 lg:top-12 lg:z-20">
          {sections.map((sec, idx) => {
            const isCurrent = idx === chapterIdx;
            const theme = TAB_COLORS[sec.id];
            return (
              <button
                key={sec.id}
                onClick={() => goTo(idx)}
                className={`group flex w-32 items-center justify-between rounded-r-xl border-y border-r px-3.5 py-2.5 text-left text-xs font-medium shadow-lg transition-all duration-200 ${theme.bg} ${theme.border} ${theme.text} ${
                  isCurrent
                    ? "translate-x-2 scale-[1.03] shadow-xl ring-1 ring-amber-200/50"
                    : "opacity-80 hover:translate-x-1 hover:opacity-100"
                }`}
              >
                <span>{sec.label}</span>
                <span className="font-mono text-[10px] opacity-75">{ROMAN[idx]}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile / tablet horizontal sticky tabs */}
        <div className="mb-3 flex flex-wrap gap-2 lg:hidden">
          {sections.map((sec, idx) => {
            const isCurrent = idx === chapterIdx;
            const theme = TAB_COLORS[sec.id];
            return (
              <button
                key={sec.id}
                onClick={() => goTo(idx)}
                className={`rounded-t-xl border px-4 py-2 text-xs font-medium transition ${theme.bg} ${theme.border} ${theme.text} ${
                  isCurrent ? "ring-2 ring-amber-200/70" : "opacity-75"
                }`}
              >
                {ROMAN[idx]}. {sec.label}
              </button>
            );
          })}
        </div>

        {/* Open rag-paper book spread with 3D page-turn animation */}
        <div
          className="relative overflow-hidden rounded-2xl bg-[#f5efe2] text-[#241c15] shadow-inner"
          style={{ perspective: "1800px" }}
        >
          {/* Crimson silk ribbon bookmark draping down the center spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 z-20 hidden h-28 w-4 -translate-x-1/2 bg-gradient-to-b from-[#9e2420] to-[#741714] shadow-md md:block"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)" }}
          />

          {/* Center book gutter shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-black/0 via-black/14 to-black/0 md:block"
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.id}
              custom={direction}
              initial={{
                opacity: 0.25,
                rotateY: direction > 0 ? 18 : -18,
                scale: 0.985,
              }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{
                opacity: 0.25,
                rotateY: direction > 0 ? -18 : 18,
                scale: 0.985,
              }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "50% 50%" }}
              className="grid min-h-[520px] grid-cols-1 md:grid-cols-2"
            >
              {/* LEFT PAGE: Chapter Title & Index */}
              <div className="flex flex-col justify-between border-b border-[#d9ccb6] p-8 sm:p-11 md:border-b-0 md:border-r">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#8a6d4b]">
                    Chapter {ROMAN[chapterIdx]}
                  </p>
                  <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#1e1711] sm:text-5xl">
                    {active.label}
                  </h2>
                  <div className="mt-5 h-px w-20 bg-[#b88e46]/70" />

                  <div className="mt-8 space-y-2.5">
                    {sections.map((sec, idx) => (
                      <button
                        key={sec.id}
                        onClick={() => goTo(idx)}
                        className={`flex w-full items-baseline justify-between border-b border-dotted border-[#cbbda4] pb-1.5 text-left text-sm transition ${
                          idx === chapterIdx
                            ? "font-semibold text-[#1e1711]"
                            : "text-[#6c5843] hover:text-[#1e1711]"
                        }`}
                      >
                        <span>
                          {ROMAN[idx]}. {sec.label}
                        </span>
                        <span className="font-mono text-[11px] opacity-70">
                          {sec.items.length}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between pt-4 font-mono text-[11px] text-[#8c7356]">
                  <span>OMSUCHAK.COM</span>
                  <span>{chapterIdx * 2 + 1}</span>
                </div>
              </div>

              {/* RIGHT PAGE: Chapter Entries */}
              <div className="flex flex-col justify-between p-8 sm:p-11">
                <div className="space-y-6">
                  {active.items.length === 0 ? (
                    <div className="py-16 text-center font-serif italic text-[#7a644c]">
                      Blank page — add entries anytime from /admin.
                    </div>
                  ) : (
                    active.items.map((item) => (
                      <article
                        key={`${active.id}-${item.title}`}
                        className="border-b border-[#dfd3be] pb-5 last:border-b-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-xl font-medium text-[#1d1610]">
                              {item.title}
                            </h3>
                            <p className="mt-0.5 text-sm italic text-[#6d5740]">
                              {item.creator}
                              {item.year ? ` · ${item.year}` : ""}
                            </p>
                          </div>
                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[#8d5b25] hover:underline"
                            >
                              <span>Source</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>

                        {item.excerpt && item.excerpt.length > 0 && (
                          <p className="mt-3 space-y-0.5 border-l-2 border-[#c8a363]/70 pl-3.5 font-serif text-[14.5px] leading-relaxed text-[#3a2e22]">
                            {item.excerpt.map((line, i) => (
                              <span key={i} className="block">
                                {line}
                              </span>
                            ))}
                          </p>
                        )}
                      </article>
                    ))
                  )}
                </div>

                {/* Page turn controls */}
                <div className="mt-8 flex items-center justify-between border-t border-[#dfd3be] pt-4">
                  <button
                    onClick={() => goTo(chapterIdx - 1)}
                    disabled={chapterIdx === 0}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#6b533b] transition hover:text-[#1d1610] disabled:opacity-30"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>
                  <span className="font-mono text-[11px] text-[#8c7356]">
                    {chapterIdx * 2 + 2}
                  </span>
                  <button
                    onClick={() => goTo(chapterIdx + 1)}
                    disabled={chapterIdx === sections.length - 1}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#6b533b] transition hover:text-[#1d1610] disabled:opacity-30"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
