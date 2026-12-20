import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FAVORITE_MEDIA_LISTS } from "@/content/lists";

export const metadata = {
  title: "Favorite Media — Om Suchak",
};

export default function ListsPage() {
  return (
    <main className="min-h-screen bg-[#16110e] px-6 py-12 text-amber-50 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between border-b border-amber-200/12 pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-amber-200/15 bg-amber-950/35 px-4 py-1.5 text-xs font-medium text-amber-100/80 transition hover:border-amber-300/40 hover:text-amber-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Om&apos;s desk</span>
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-200/45">
            omsuchak.com/lists
          </span>
        </div>

        <header className="mt-8 flex flex-wrap items-end justify-between gap-4 border-b border-amber-200/12 pb-6">
          <h1 className="font-serif text-4xl font-medium tracking-tight text-amber-50 sm:text-5xl">
            Favorite Media
          </h1>
          <nav className="flex flex-wrap gap-2">
            {FAVORITE_MEDIA_LISTS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-full border border-amber-200/15 bg-amber-950/35 px-3.5 py-1 text-xs text-amber-100/80 transition hover:border-amber-300/45 hover:text-amber-50"
              >
                {section.label}
              </a>
            ))}
          </nav>
        </header>

        <div className="mt-10 space-y-12">
          {FAVORITE_MEDIA_LISTS.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-8">
              <h2 className="font-serif text-2xl font-medium text-amber-100">
                {section.label}
              </h2>

              <div className="mt-4 space-y-4">
                {section.items.map((item) => (
                  <article
                    key={`${section.id}-${item.title}`}
                    className="rounded-2xl border border-amber-200/12 bg-[#1f1713]/85 p-6 shadow-lg"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-xl font-medium text-amber-50">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-sm italic text-amber-200/70">
                          {item.creator}
                          {item.year ? ` · ${item.year}` : ""}
                        </p>
                      </div>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-amber-300/80 hover:text-amber-200"
                        >
                          <span>Source</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    {item.excerpt && item.excerpt.length > 0 && (
                      <p className="mt-4 space-y-0.5 font-serif text-[15.5px] leading-relaxed text-amber-50/88">
                        {item.excerpt.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
