"use client";

import { useState } from "react";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import type { Essay } from "@/lib/essays";

interface EssaysRoomProps {
  essays: Essay[];
}

function renderInline(text: string): React.ReactNode[] {
  // Simple clean parser for **bold** and *italic*
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-amber-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="italic text-amber-100">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function EssayBody({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/);

  return (
    <div className="space-y-5 text-[15.5px] leading-[1.85] text-amber-50/85">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-3 font-serif text-xl font-medium tracking-tight text-amber-100"
            >
              {trimmed.slice(4)}
            </h3>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="pt-4 font-serif text-2xl font-medium tracking-tight text-amber-50"
            >
              {trimmed.slice(3)}
            </h2>
          );
        }
        if (trimmed.startsWith("> ")) {
          return (
            <blockquote
              key={idx}
              className="my-6 rounded-r-xl border-l-2 border-amber-400/70 bg-amber-950/35 px-5 py-4 font-serif text-lg italic text-amber-100/90"
            >
              {renderInline(trimmed.slice(2))}
            </blockquote>
          );
        }
        if (trimmed.startsWith("- ")) {
          const items = trimmed.split("\n").map((line) => line.replace(/^- /, ""));
          return (
            <ul key={idx} className="space-y-2.5 pl-1">
              {items.map((item, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" />
                  <span>{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

export function EssaysRoom({ essays }: EssaysRoomProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const activeEssay = essays.find((e) => e.slug === selectedSlug) ?? null;

  if (activeEssay) {
    return (
      <article className="mx-auto max-w-2xl">
        <button
          onClick={() => setSelectedSlug(null)}
          className="mb-7 inline-flex items-center gap-1.5 text-xs tracking-wide text-amber-300/80 transition hover:text-amber-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Reading Lounge
        </button>

        <div className="mb-8 border-b border-amber-200/15 pb-7">
          <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-[11px] text-amber-300/75">
            <span>{activeEssay.date}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {activeEssay.readTime}
            </span>
          </div>
          <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-amber-50 sm:text-4xl">
            {activeEssay.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-amber-100/65">
            {activeEssay.excerpt}
          </p>
        </div>

        <EssayBody content={activeEssay.content} />
      </article>
    );
  }

  return (
    <div className="space-y-8">
      <div className="max-w-xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-400/90">
          Room 201 · The Reading Lounge
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-amber-50 sm:text-4xl">
          Essays & Notes
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-amber-100/65">
          Long-form writing on AI, science, craftsmanship, and the odd things worth building.
        </p>
      </div>

      <div className="grid gap-4">
        {essays.map((essay, idx) => (
          <button
            key={essay.slug}
            onClick={() => setSelectedSlug(essay.slug)}
            className="group relative flex flex-col items-start rounded-2xl border border-amber-200/12 bg-gradient-to-br from-[#2a150c]/80 to-[#190c08]/80 p-6 text-left transition duration-300 hover:border-amber-300/35 hover:from-[#33190e] hover:to-[#1e0f09]"
          >
            <div className="flex w-full items-center justify-between gap-4 font-mono text-[11px] text-amber-300/70">
              <span>ISSUE 0{essays.length - idx}</span>
              <div className="flex items-center gap-2.5">
                <span>{essay.date}</span>
                <span>·</span>
                <span>{essay.readTime}</span>
              </div>
            </div>

            <h2 className="mt-3 font-serif text-2xl font-medium text-amber-50 transition group-hover:text-amber-200">
              {essay.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-amber-100/65">
              {essay.excerpt}
            </p>

            <div className="mt-4 flex w-full items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {essay.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-amber-200/15 bg-amber-950/60 px-2.5 py-0.5 text-[11px] text-amber-200/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300/80 transition group-hover:translate-x-0.5 group-hover:text-amber-200">
                <BookOpen className="h-3.5 w-3.5" />
                Read
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
