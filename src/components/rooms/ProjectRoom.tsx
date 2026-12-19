"use client";

import { ArrowUpRight, Lock } from "lucide-react";
import type { ProjectDetail } from "@/content/site";

interface ProjectRoomProps {
  project: ProjectDetail;
  roomNumber: string;
}

export function ProjectRoom({ project, roomNumber }: ProjectRoomProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-amber-200/12 pb-7 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400/90">
            <span>Room {roomNumber}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.status}</span>
          </div>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-amber-50 sm:text-4xl">
            {project.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-amber-100/75">
            {project.tagline}
          </p>
        </div>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-amber-300/40 bg-amber-500/20 px-4 py-2 text-xs font-medium text-amber-100 transition hover:border-amber-200/70 hover:bg-amber-500/30 sm:self-end"
        >
          {project.isPrivate ? (
            <Lock className="h-3.5 w-3.5 text-amber-300" />
          ) : null}
          <span>{project.isPrivate ? "Private Repo" : "View on GitHub"}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Stack pills */}
      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-amber-200/15 bg-amber-950/50 px-3 py-1 font-mono text-[11px] text-amber-200/80"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Summary & Highlights */}
      <div className="grid gap-6 md:grid-cols-5">
        <div className="space-y-4 md:col-span-3">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/70">
            Overview
          </h2>
          <p className="text-[15px] leading-[1.8] text-amber-50/85">
            {project.summary}
          </p>

          <div className="rounded-2xl border border-amber-200/12 bg-amber-950/35 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400/80">
              Engineering Note
            </p>
            <p className="mt-2 text-sm leading-relaxed text-amber-100/75">
              {project.architectureNote}
            </p>
          </div>
        </div>

        <div className="space-y-4 md:col-span-2">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/70">
            Key Highlights
          </h2>
          <ul className="space-y-3">
            {project.highlights.map((item, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-amber-200/10 bg-[#22110a]/70 p-3.5 text-xs leading-relaxed text-amber-100/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
