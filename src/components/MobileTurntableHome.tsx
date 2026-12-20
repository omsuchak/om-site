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
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function MobileTurntableHome({
  isSpeaking,
  onToggleSpeaker,
  onOpenEssays,
  onOpenPoem,
  onOpenBard,
  onOpenWorldwatch,
  onOpenSegway,
}: MobileTurntableHomeProps) {
  const sleeves = [
    {
      id: "thoughts",
      catalog: "01",
      title: "My Thoughts",
      note: "Notebook & essays",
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
  ];

  const projects = [
    { id: "bard", label: "Bard", onSelect: onOpenBard },
    { id: "worldwatch", label: "WorldWatch", onSelect: onOpenWorldwatch },
    { id: "segway", label: "Segway", onSelect: onOpenSegway },
  ];

  const socials = [
    { label: "X", href: SITE_PROFILE.links.x, Icon: XIcon },
    { label: "LinkedIn", href: SITE_PROFILE.links.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", href: SITE_PROFILE.links.github, Icon: GitHubIcon },
  ];

  return (
    <div
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-y-auto px-5 pb-7 pt-7 text-[#f2eadf]"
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

        {/* Two Record Sleeves */}
        <section aria-label="Record sleeves" className="flex flex-col gap-3">
          {sleeves.map((sleeve) => (
            <motion.button
              key={sleeve.id}
              type="button"
              onClick={sleeve.onSelect}
              whileTap={{ scale: 0.988 }}
              className="group relative flex min-h-[70px] w-full items-stretch overflow-hidden rounded-[14px] border border-[#3a3028]/80 bg-[#1d1815]/95 pr-4 text-left shadow-[0_10px_24px_-12px_rgba(0,0,0,0.85)] transition-colors hover:border-[#5b4b3d]"
            >
              <div
                className="flex w-11 shrink-0 flex-col items-center justify-center border-r border-black/35"
                style={{
                  background: `linear-gradient(180deg, ${sleeve.spineColor} 0%, #1d1714 170%)`,
                }}
              >
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#f7efe6]/90">
                  {sleeve.catalog}
                </span>
              </div>

              <div
                className="relative flex flex-1 items-center justify-between gap-3 px-4 py-3"
                style={{
                  background: `linear-gradient(90deg, ${sleeve.labelTint} 0%, rgba(29,24,21,0) 65%)`,
                }}
              >
                <div className="min-w-0">
                  <div className="font-serif text-[18px] font-medium leading-tight text-[#f4ece1]">
                    {sleeve.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] tracking-[0.04em] text-[#a59685]">
                    {sleeve.note}
                  </div>
                </div>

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
        </section>

        {/* Compact Projects Strip */}
        <section aria-label="Projects" className="flex flex-col gap-2">
          <span className="px-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8d7f70]">
            Projects
          </span>
          <div className="flex items-center gap-2">
            {projects.map((project) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={project.onSelect}
                whileTap={{ scale: 0.97 }}
                className="flex flex-auto items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-[#322922] bg-[#1a1512]/90 px-2.5 py-2.5 font-serif text-[13.5px] text-[#e7dccf] transition hover:border-[#5b4b3d] hover:text-white"
              >
                <span>{project.label}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 text-[#8f8070]" />
              </motion.button>
            ))}
          </div>
        </section>
      </div>

      {/* Simple 3-logo social footer */}
      <footer className="mx-auto mt-6 flex w-full max-w-md items-center justify-center gap-7 border-t border-[#2a221c] pt-5">
        {socials.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#a99a89] transition hover:bg-white/[0.05] hover:text-[#f5ede2] active:scale-95"
          >
            <Icon className="h-[19px] w-[19px]" />
          </a>
        ))}
      </footer>
    </div>
  );
}
