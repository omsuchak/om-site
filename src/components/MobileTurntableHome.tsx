"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_PROFILE } from "@/content/site";

const MobileTurntable3D = dynamic(
  () => import("./MobileTurntable3D").then((m) => m.MobileTurntable3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[240px] w-full items-center justify-center">
        <div className="h-32 w-32 animate-pulse rounded-full bg-[#d8cebe]/70" />
      </div>
    ),
  }
);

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
  const [projectsOpen, setProjectsOpen] = useState(false);

  const projectTracks = [
    { id: "bard", num: "A1", title: "Bard", note: "Poetry listening room", onSelect: onOpenBard },
    {
      id: "worldwatch",
      num: "A2",
      title: "WorldWatch",
      note: "Live global cameras",
      onSelect: onOpenWorldwatch,
    },
    { id: "segway", num: "A3", title: "Segway", note: "Hardware story", onSelect: onOpenSegway },
  ];

  const socials = [
    { label: "X", href: SITE_PROFILE.links.x, Icon: XIcon },
    { label: "LinkedIn", href: SITE_PROFILE.links.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", href: SITE_PROFILE.links.github, Icon: GitHubIcon },
  ];

  return (
    <div
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-hidden overflow-y-auto px-5 pb-7 pt-7 text-[#1f1a16]"
      style={{
        background:
          "linear-gradient(168deg, #f3ede2 0%, #ebe2d3 52%, #e3d8c6 100%)",
      }}
    >
      {/* Soft morning window light dappling — Perfect Days sunlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 75% 45% at 82% 8%, rgba(255, 250, 238, 0.85) 0%, rgba(255, 248, 232, 0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col">
        {/* Quiet Editorial Header */}
        <header className="flex items-baseline justify-between px-0.5">
          <h1 className="font-serif text-[25px] font-medium tracking-[-0.02em] text-[#1f1a16]">
            Om Suchak
          </h1>
          <div className="flex items-center gap-1.5">
            <span
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                isSpeaking
                  ? "bg-[#c44b2b] shadow-[0_0_8px_rgba(196,75,43,0.7)]"
                  : "bg-[#9e9182]"
              }`}
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7a6e62]">
              {isSpeaking ? "Playing" : "33⅓ RPM"}
            </span>
          </div>
        </header>

        {/* Real 3D Oiled-Walnut Turntable Hero */}
        <section aria-label="Welcome audio turntable" className="mt-1">
          <button
            type="button"
            onClick={onToggleSpeaker}
            aria-label={isSpeaking ? "Pause welcome message" : "Play welcome message"}
            className="group relative block w-full cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f6c47]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#ebe2d3]"
          >
            <MobileTurntable3D isSpeaking={isSpeaking} />
            <div className="mt-0.5 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7c6f61] transition-colors group-hover:text-[#1f1a16]">
              <span>{isSpeaking ? "Tap turntable to pause" : "Tap turntable · Welcome"}</span>
            </div>
          </button>
        </section>

        {/* 3 Vinyl Records on an Oiled-Walnut Display Ledge */}
        <section aria-label="Record collection" className="mt-8">
          <div className="relative px-1">
            {/* Three 12" Album Jackets */}
            <div className="grid grid-cols-3 items-end gap-3 px-1">
              {/* Record 1 · My Thoughts (Japanese literary editorial cover) */}
              <motion.button
                type="button"
                onClick={onOpenEssays}
                whileHover={{ y: -5 }}
                whileTap={{ y: -2, scale: 0.98 }}
                className="group relative flex flex-col text-left focus:outline-none"
              >
                {/* Peeking black vinyl disc */}
                <div
                  aria-hidden="true"
                  className="mx-auto -mb-2.5 h-3.5 w-[76%] rounded-t-full bg-gradient-to-b from-[#1a1817] via-[#2b2826] to-[#111010] shadow-sm transition-transform duration-300 group-hover:-translate-y-1.5"
                />
                {/* Square cardboard jacket */}
                <div
                  className="relative aspect-square w-full overflow-hidden rounded-[3px] border border-[#d6cbb9] p-2.5 shadow-[0_10px_20px_-6px_rgba(38,28,18,0.28),0_2px_4px_rgba(38,28,18,0.12)]"
                  style={{
                    background: "linear-gradient(155deg, #fbf7ef 0%, #efe6d7 100%)",
                  }}
                >
                  {/* Subtle sleeve spine crease */}
                  <div className="pointer-events-none absolute inset-y-0 left-1.5 w-[1px] bg-black/[0.06]" />
                  {/* Vermilion sun motif */}
                  <div className="relative h-full w-full">
                    <div
                      className="absolute right-1 top-1 h-9 w-9 rounded-full"
                      style={{
                        background: "radial-gradient(circle at 38% 35%, #d95d39 0%, #b84223 100%)",
                      }}
                    />
                    <div className="absolute left-0 top-1.5 h-[1px] w-5 bg-[#2a241e]/35" />
                    <div className="absolute bottom-0 left-0 right-0">
                      <span className="block font-serif text-[13.5px] font-medium leading-[1.12] tracking-[-0.01em] text-[#1f1a16]">
                        My
                        <br />
                        Thoughts
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>

              {/* Record 2 · Favorite Media (ECM forest cloth & gold-foil cover) */}
              <motion.button
                type="button"
                onClick={onOpenPoem}
                whileHover={{ y: -5 }}
                whileTap={{ y: -2, scale: 0.98 }}
                className="group relative flex flex-col text-left focus:outline-none"
              >
                {/* Peeking black vinyl disc */}
                <div
                  aria-hidden="true"
                  className="mx-auto -mb-2.5 h-3.5 w-[76%] rounded-t-full bg-gradient-to-b from-[#1a1817] via-[#2b2826] to-[#111010] shadow-sm transition-transform duration-300 group-hover:-translate-y-1.5"
                />
                {/* Square cardboard jacket */}
                <div
                  className="relative aspect-square w-full overflow-hidden rounded-[3px] border border-[#193026] p-2.5 shadow-[0_10px_20px_-6px_rgba(38,28,18,0.32),0_2px_4px_rgba(38,28,18,0.14)]"
                  style={{
                    background: "linear-gradient(155deg, #274b3c 0%, #193428 100%)",
                  }}
                >
                  <div className="pointer-events-none absolute inset-y-0 left-1.5 w-[1px] bg-white/[0.08]" />
                  {/* Concentric gold-foil rings */}
                  <svg
                    viewBox="0 0 80 80"
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-2 h-16 w-16 text-[#dec493]/55"
                    fill="none"
                  >
                    <circle cx="48" cy="30" r="22" stroke="currentColor" strokeWidth="1" />
                    <circle cx="48" cy="30" r="14" stroke="currentColor" strokeWidth="0.9" />
                    <circle cx="48" cy="30" r="6" stroke="currentColor" strokeWidth="0.9" />
                  </svg>
                  <div className="relative flex h-full w-full items-end">
                    <span className="block font-serif text-[13.5px] font-medium leading-[1.12] tracking-[-0.01em] text-[#f3eadc]">
                      Favorite
                      <br />
                      Media
                    </span>
                  </div>
                </div>
              </motion.button>

              {/* Record 3 · Projects (Blue Note / Bauhaus cobalt cover — pulls up to open tracklist) */}
              <motion.button
                type="button"
                onClick={() => setProjectsOpen((open) => !open)}
                aria-expanded={projectsOpen}
                animate={{ y: projectsOpen ? -10 : 0 }}
                whileHover={{ y: projectsOpen ? -12 : -5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="group relative flex flex-col text-left focus:outline-none"
              >
                {/* Peeking black vinyl disc — slides higher when Projects is open */}
                <div
                  aria-hidden="true"
                  className={`mx-auto -mb-2.5 h-3.5 w-[76%] rounded-t-full bg-gradient-to-b from-[#1a1817] via-[#2b2826] to-[#111010] shadow-sm transition-transform duration-300 ${
                    projectsOpen ? "-translate-y-2" : "group-hover:-translate-y-1.5"
                  }`}
                />
                {/* Square cardboard jacket */}
                <div
                  className="relative aspect-square w-full overflow-hidden rounded-[3px] border border-[#1a283d] p-2.5 shadow-[0_10px_20px_-6px_rgba(24,30,42,0.35),0_2px_4px_rgba(24,30,42,0.16)]"
                  style={{
                    background: "linear-gradient(155deg, #243854 0%, #172538 100%)",
                  }}
                >
                  <div className="pointer-events-none absolute inset-y-0 left-1.5 w-[1px] bg-white/[0.08]" />
                  {/* Bauhaus geometric blocks */}
                  <div className="relative h-full w-full">
                    <div aria-hidden="true" className="absolute right-0 top-0.5 flex items-start gap-1">
                      <span className="h-7 w-3.5 rounded-[1px] bg-[#d99b52]" />
                      <span className="mt-2 h-5 w-5 rounded-full bg-[#c85636]" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between">
                      <span className="block font-serif text-[13.5px] font-medium leading-[1.12] tracking-[-0.01em] text-[#f2ebe0]">
                        Projects
                      </span>
                      <span aria-hidden="true" className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#b9c6d8]/75">
                        {projectsOpen ? "−" : "+3"}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Physical Oiled-Walnut Wall Record Ledge */}
            <div className="relative -mt-[2px]">
              {/* Top lip */}
              <div
                className="h-[5px] w-full rounded-t-[2px]"
                style={{
                  background: "linear-gradient(90deg, #7f593b 0%, #966c49 48%, #734f33 100%)",
                }}
              />
              {/* Front wood fascia */}
              <div
                className="h-[11px] w-full rounded-b-[3px] shadow-[0_12px_18px_-4px_rgba(44,30,18,0.34),0_3px_6px_rgba(44,30,18,0.22)]"
                style={{
                  background: "linear-gradient(180deg, #5c3d25 0%, #462d1b 100%)",
                }}
              />
            </div>
          </div>

          {/* Expandable Cream-Paper Inner Sleeve (Projects Tracklist) */}
          <AnimatePresence initial={false}>
            {projectsOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -6 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden px-2"
              >
                <div
                  className="mt-4 rounded-[4px] border border-[#d6cbb9] px-4 py-3.5 shadow-[0_10px_24px_-12px_rgba(44,30,18,0.22)]"
                  style={{
                    background: "linear-gradient(180deg, #faf5eb 0%, #f3ebdc 100%)",
                  }}
                >
                  <div className="mb-2 flex items-center justify-between border-b border-[#dfd4c3] pb-1.5">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#86796b]">
                      Side B · Projects
                    </span>
                    <button
                      type="button"
                      onClick={() => setProjectsOpen(false)}
                      className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#9b8d7e] hover:text-[#1f1a16]"
                    >
                      Close
                    </button>
                  </div>

                  <div className="divide-y divide-[#e6dccb]">
                    {projectTracks.map((track) => (
                      <button
                        key={track.id}
                        type="button"
                        onClick={track.onSelect}
                        className="group flex w-full items-baseline justify-between py-2.5 text-left transition-colors hover:text-[#9c3f24]"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[10px] text-[#968879]">
                            {track.num}
                          </span>
                          <span className="font-serif text-[16px] text-[#1f1a16] group-hover:text-[#9c3f24]">
                            {track.title}
                          </span>
                        </div>
                        <span className="font-mono text-[10.5px] text-[#86796b]">
                          {track.note}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>

      {/* Quiet 3-logo social footer */}
      <footer className="relative z-10 mx-auto mt-8 flex w-full max-w-md items-center justify-center gap-8 pt-4">
        {socials.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#6a5e52] transition hover:bg-black/[0.04] hover:text-[#1f1a16] active:scale-95"
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        ))}
      </footer>
    </div>
  );
}
