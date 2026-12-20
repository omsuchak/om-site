import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FAVORITE_POEMS } from "@/content/poems";

export default function PoemsPage() {
  return (
    <main className="min-h-screen bg-[#16110e] px-6 py-12 text-amber-50 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-amber-200/15 bg-amber-950/35 px-4 py-1.5 text-xs font-medium text-amber-100/80 transition hover:border-amber-300/40 hover:text-amber-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Om&apos;s desk</span>
        </Link>

        <header className="mt-8 border-b border-amber-200/12 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber-400/85">
            Shelf · Reading List
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-amber-50 sm:text-5xl">
            Om&apos;s Favorite Poems
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-amber-100/65">
            Poems kept close to the desk — starting with the framed piece on the shelf.
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {FAVORITE_POEMS.map((poem) => (
            <article
              key={poem.slug}
              className="rounded-3xl border border-amber-200/12 bg-[#1f1713]/85 p-7 shadow-xl sm:p-9"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-amber-50">
                    {poem.title}
                  </h2>
                  <p className="mt-1 text-sm italic text-amber-200/70">
                    {poem.author} · {poem.year}
                  </p>
                </div>
                {poem.externalUrl && (
                  <a
                    href={poem.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-amber-300/80 hover:text-amber-200"
                  >
                    <span>Source</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div className="mt-6 space-y-5 font-serif text-[16px] leading-relaxed text-amber-50/90">
                {poem.stanzas.map((stanza, sIdx) => (
                  <p key={sIdx} className="space-y-0.5">
                    {stanza.map((line, lIdx) => (
                      <span key={lIdx} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
