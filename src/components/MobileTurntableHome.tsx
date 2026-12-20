"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { SITE_PROFILE } from "@/content/site";

interface MobileTurntableHomeProps {
  isSpeaking: boolean;
  onToggleSpeaker: () => void;
  onOpenEssays: () => void;
  onOpenPoem: () => void;
  onOpenBard: () => void;
  onOpenWorldwatch: () => void;
  onOpenSegway: () => void;
  onOpenStickyNote: () => void;
}

interface SleeveItem {
  id: string;
  catalog: string;
  title: string;
  note: string;
  spineColor: string;
  accentColor: string;
  labelTint: string;
  onSelect: () => void;
}

export function MobileTurntableHome({
  isSpeaking,
  onToggleSpeaker,
  onOpenEssays,
  onOpenPoem,
  onOpenBard,
  onOpenWorldwatch,
  onOpenSegway,
  onOpenStickyNote,
}: MobileTurntableHomeProps) {
  const sleeves: SleeveItem[] = [
    {
      id: "notebook",
      catalog: "01",
      title: "Notebook",
      note: "Writing & essays",
      spineColor: "#c85636",
      accentColor: "#e67e5d",
      labelTint: "rgba(200, 86, 54, 0.14)",
      onSelect: onOpenEssays,
    },
    {
      id: "media",
      catalog: "02",
      title: "Favorite Media",
      note: "Books, films & poems",
      spineColor: "#245c44",
      accentColor: "#4da37d",
      labelTint: "rgba(36, 92, 68, 0.16)",
      onSelect: onOpenPoem,
    },
    {
      id: "bard",
      catalog: "03",
      title: "Bard",
      note: "Poetry listening room",
      spineColor: "#1d4f3d",
      accentColor: "#d6a85c",
      labelTint: "rgba(214, 168, 92, 0.13)",
      onSelect: onOpenBard,
    },
    {
      id: "worldwatch",
      catalog: "04",
      title: "WorldWatch",
      note: "Live global webcams",
      spineColor: "#b44329",
      accentColor: "#e07a5f",
      labelTint: "rgba(180, 67, 41, 0.15)",
      onSelect: onOpenWorldwatch,
    },
    {
      id: "segway",
      catalog: "05",
      title: "Segway",
      note: "Hardware story",
      spineColor: "#466859",
      accentColor: "#86b59f",
      labelTint: "rgba(70, 104, 89, 0.16)",
      onSelect: onOpenSegway,
    },
    {
      id: "sticky",
      catalog: "06",
      title: "Leave a Note",
      note: "Sticky note to Om",
      spineColor: "#c79a3b",
      accentColor: "#ecc56b",
      labelTint: "rgba(199, 154, 59, 0.15)",
      onSelect: onOpenStickyNote,
    },
  ];

  const socials = [
    { label: "X", href: SITE_PROFILE.links.x },
    { label: "LinkedIn", href: SITE_PROFILE.links.linkedin },
    { label: "GitHub", href: SITE_PROFILE.links.github },
  ];

  return (
    <div
      className="relative min-h-[100dvh] w-full overflow-y-auto px-5 pb-12 pt-7 text-[#f2eadf]"
      style={{
        background:
          "radial-gradient(ellipse 90% 50% at 50% 0%, #261e19 0%, #15110f 58%, #0f0c0a 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-md flex-col gap-6">
        {/* Minimal header */}
        <header className="flex items-baseline justify-between px-0.5">
          <h1 className="font-serif text-[23px] font-medium tracking-[-0.015em] text-[#f5ede2]">
            Om Suchak
          </h1>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a59685]">
            {isSpeaking ? "Now playing" : "33⅓ RPM"}
          </span>
        </header>

        {/* Minimalist Walnut Turntable */}
        <section aria-label="Welcome audio turntable">
          <button
            type="button"
            onClick={onToggleSpeaker}
            aria-label={isSpeaking ? "Pause welcome message" : "Play welcome message"}
            className="group relative block w-full overflow-hidden rounded-[22px] border border-[#5a4230]/55 p-4 text-left shadow-[0_22px_50px_-14px_rgba(0,0,0,0.8)] transition active:scale-[0.992]"
            style={{
              background:
                "linear-gradient(155deg, #523927 0%, #3a271a 46%, #291b12 100%)",
            }}
          >
            {/* Subtle walnut wood sheen */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(92deg, rgba(255,228,196,0.06) 0px, rgba(255,228,196,0.06) 2px, transparent 2px, transparent 11px)",
              }}
            />

            {/* Top edge status row */}
            <div className="relative z-10 mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    isSpeaking
                      ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
                      : "bg-[#8d7460]/60"
                  }`}
                />
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#d6c2ad]/80">
                  Side A · Welcome
                </span>
              </div>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#bfa78e]/70">
                {isSpeaking ? "Tap to stop" : "Tap to play"}
              </span>
            </div>

            {/* Platter + Tonearm deck */}
            <div className="relative flex items-center justify-between gap-2 py-1">
              {/* Platter well */}
              <div className="relative mx-auto flex h-[196px] w-[196px] shrink-0 items-center justify-center rounded-full bg-[#120f0d] p-1.5 shadow-[inset_0_4px_14px_rgba(0,0,0,0.85),0_1px_0_rgba(255,232,205,0.12)]">
                {/* Spinning 12" vinyl */}
                <div
                  className={`relative flex h-full w-full items-center justify-center rounded-full ${
                    isSpeaking ? "animate-[spin_6s_linear_infinite]" : ""
                  }`}
                  style={{
                    background:
                      "conic-gradient(from 35deg, #151414 0deg, #272524 42deg, #100f0f 95deg, #1f1d1c 170deg, #0e0d0d 230deg, #292625 290deg, #151414 360deg)",
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
                  }}
                >
                  {/* Concentric vinyl grooves */}
                  <div
                    className="pointer-events-none absolute inset-[6px] rounded-full opacity-50"
                    style={{
                      backgroundImage:
                        "repeating-radial-gradient(circle at center, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 4px)",
                    }}
                  />

                  {/* Center record label */}
                  <div
                    className="relative z-10 flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full border border-[#8e3a23]/60 text-center shadow-inner"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 30%, #d96b45 0%, #b94a2b 70%, #8e351c 100%)",
                    }}
                  >
                    <span className="font-mono text-[6.5px] uppercase tracking-[0.22em] text-[#fce7d8]/85">
                      Om Suchak
                    </span>
                    <div className="my-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#1a1411] text-[#f5ede2] shadow-md">
                      {isSpeaking ? (
                        <Pause className="h-3 w-3 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-3 w-3 fill-current" />
                      )}
                    </div>
                    <span className="font-mono text-[6px] uppercase tracking-[0.2em] text-[#fce7d8]/75">
                      Intro
                    </span>
                  </div>
                </div>
              </div>

              {/* Brushed-brass tonearm assembly */}
              <div className="pointer-events-none relative mr-1 flex h-[188px] w-[54px] shrink-0 flex-col items-center">
                {/* Pivot gimbal */}
                <div className="relative mt-2 h-11 w-11 rounded-full border border-[#d6b78d]/35 bg-gradient-to-br from-[#3a312b] via-[#211c19] to-[#13100e] shadow-[0_6px_14px_rgba(0,0,0,0.65)]">
                  <div className="absolute inset-2.5 rounded-full border border-[#d6b78d]/40 bg-gradient-to-br from-[#c7a676] to-[#7d623e]" />
                  {/* Rotating arm */}
                  <motion.div
                    initial={false}
                    animate={{ rotate: isSpeaking ? 24 : 3 }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                    style={{ transformOrigin: "50% 0%" }}
                    className="absolute left-1/2 top-1/2 -ml-[2.5px] h-[126px] w-[5px]"
                  >
                    <div className="h-[108px] w-full rounded-full bg-gradient-to-r from-[#8f744f] via-[#e4caa0] to-[#876b46] shadow-md" />
                    {/* Headshell cartridge */}
                    <div className="relative -left-[3.5px] -top-1 h-[22px] w-[12px] rotate-[16deg] rounded-[3px] border border-[#e3c79b]/40 bg-[#1a1614] shadow-lg">
                      <div className="mx-auto mt-1 h-1 w-2 rounded-full bg-amber-300/75" />
                    </div>
                  </motion.div>
                </div>

                {/* Tonearm rest clip */}
                <div className="mt-auto mb-5 h-3 w-5 rounded-full border border-[#c7a676]/25 bg-[#1b1512]/90 shadow-inner" />
              </div>
            </div>
          </button>
        </section>

        {/* Tactile Vinyl Sleeve Stack */}
        <section aria-label="Record sleeves" className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between px-0.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9b8c7c]">
              Crate
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7c6f61]">
              {sleeves.length} sleeves
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {sleeves.map((sleeve) => (
              <motion.button
                key={sleeve.id}
                type="button"
                onClick={sleeve.onSelect}
                whileTap={{ scale: 0.988 }}
                className="group relative flex min-h-[64px] w-full items-center overflow-hidden rounded-[14px] border border-[#3a3028]/80 bg-[#1d1815]/95 pr-4 text-left shadow-[0_10px_24px_-12px_rgba(0,0,0,0.85)] transition-colors hover:border-[#5b4b3d]"
              >
                {/* Colored linen record spine */}
                <div
                  className="flex h-full min-h-[64px] w-11 shrink-0 flex-col items-center justify-center border-r border-black/35"
                  style={{
                    background: `linear-gradient(180deg, ${sleeve.spineColor} 0%, #1d1714 170%)`,
                  }}
                >
                  <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#f7efe6]/90">
                    {sleeve.catalog}
                  </span>
                </div>

                {/* Sleeve cover body */}
                <div
                  className="relative flex flex-1 items-center justify-between gap-3 px-4 py-3"
                  style={{
                    background: `linear-gradient(90deg, ${sleeve.labelTint} 0%, rgba(29,24,21,0) 65%)`,
                  }}
                >
                  <div className="min-w-0">
                    <div className="font-serif text-[17px] font-medium leading-tight text-[#f4ece1]">
                      {sleeve.title}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] tracking-[0.04em] text-[#a59685]">
                      {sleeve.note}
                    </div>
                  </div>

                  {/* Peeking vinyl disc edge + subtle chevron */}
                  <div className="relative flex shrink-0 items-center gap-2">
                    <div
                      className="h-9 w-4 rounded-l-full border-y border-l border-white/10 bg-[#0d0c0c] shadow-inner transition-transform duration-200 group-active:translate-x-1"
                      style={{
                        boxShadow: `inset 2px 0 0 ${sleeve.accentColor}44`,
                      }}
                    />
                    <ArrowUpRight className="h-4 w-4 text-[#9d8d7c] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f2eadf]" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Minimal Social Strip */}
        <footer className="mt-1 flex items-center justify-between gap-2.5 border-t border-[#2d251f] pt-5">
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#342b24] bg-[#1a1512]/90 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9cbb9] transition hover:border-[#5b4b3d] hover:text-white active:scale-[0.98]"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          ))}
        </footer>
      </div>
    </div>
  );
}
