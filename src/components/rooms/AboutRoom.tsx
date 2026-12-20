"use client";

import { ArrowUpRight, Play } from "lucide-react";
import { SITE_PROFILE } from "@/content/site";

interface AboutRoomProps {
  onOpenSegway: () => void;
}

export function AboutRoom({ onOpenSegway }: AboutRoomProps) {
  const socialLinks = [
    {
      label: "GitHub",
      handle: "github.com/omsuchak",
      url: SITE_PROFILE.links.github,
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/omsuchak",
      url: SITE_PROFILE.links.linkedin,
    },
    {
      label: "X",
      handle: "@omsuchak",
      url: SITE_PROFILE.links.x,
    },
  ];

  return (
    <div className="space-y-9">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-400/90">
          Room 202 · The Bar
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-amber-50 sm:text-4xl">
          {SITE_PROFILE.name}
        </h1>
        <p className="mt-2 text-base text-amber-200/80">{SITE_PROFILE.tagline}</p>

        <div className="mt-5 space-y-4 text-[15px] leading-[1.8] text-amber-50/80">
          {SITE_PROFILE.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      {/* Tactile chrome-rimmed social links */}
      <div>
        <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/70">
          Elsewhere
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-amber-200/15 bg-gradient-to-br from-[#29140c]/90 to-[#190c08]/90 px-4 py-4 transition hover:border-amber-300/45 hover:from-[#351a0f]"
            >
              <div>
                <div className="text-sm font-medium text-amber-50">{link.label}</div>
                <div className="mt-0.5 font-mono text-[11px] text-amber-200/60">
                  {link.handle}
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-amber-300/60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-200" />
            </a>
          ))}
        </div>
      </div>

      {/* Segway Easter Egg callout */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-300/20 bg-amber-950/35 p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400/90">
            Parked Outside
          </p>
          <p className="mt-1 text-sm text-amber-100/85">
            Yes, I actually built a working Segway as a kid.
          </p>
        </div>
        <button
          onClick={onOpenSegway}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/20 px-4 py-2 text-xs font-medium text-amber-100 transition hover:bg-amber-500/35"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          Watch Video
        </button>
      </div>

      {/* Archive of earlier experiments */}
      <div>
        <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/70">
          Earlier Experiments
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {SITE_PROFILE.earlierRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-amber-200/10 bg-[#1e0f09]/70 p-4 transition hover:border-amber-300/30"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-amber-100 group-hover:text-amber-200">
                  {repo.name}
                </span>
                <span className="font-mono text-[10px] text-amber-200/45">
                  {repo.year}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-amber-100/60">
                {repo.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
