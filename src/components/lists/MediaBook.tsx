"use client";

import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import HTMLFlipBook from "react-pageflip";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import type { MediaItem, MediaListSection } from "@/content/lists";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];
const ITEMS_PER_PAGE = 2;
const CONTENTS_PAGE = 3;

const TAB_COLORS: Record<MediaListSection["id"], string> = {
  poems: "#a8493a",
  books: "#3d6b52",
  essays: "#b08433",
  movies: "#35557f",
};

type PageSpec =
  | { kind: "cover-front" }
  | { kind: "endpaper" }
  | { kind: "bookplate" }
  | { kind: "contents" }
  | { kind: "chapter"; section: MediaListSection; chapterIdx: number }
  | { kind: "entries"; section: MediaListSection; items: MediaItem[]; continued: boolean }
  | { kind: "blank" }
  | { kind: "cover-back" };

function buildPages(sections: MediaListSection[]) {
  const pages: PageSpec[] = [{ kind: "cover-front" }, { kind: "endpaper" }, { kind: "bookplate" }, { kind: "contents" }];
  const chapterStart: Record<string, number> = {};
  sections.forEach((section, chapterIdx) => {
    // Chapter openers always land on a left-hand page (odd index once the cover sits alone).
    if (pages.length % 2 === 0) pages.push({ kind: "blank" });
    chapterStart[section.id] = pages.length;
    pages.push({ kind: "chapter", section, chapterIdx });
    if (section.items.length === 0) {
      pages.push({ kind: "entries", section, items: [], continued: false });
    }
    for (let i = 0; i < section.items.length; i += ITEMS_PER_PAGE) {
      pages.push({
        kind: "entries",
        section,
        items: section.items.slice(i, i + ITEMS_PER_PAGE),
        continued: i > 0,
      });
    }
  });
  // Inside back endpaper + back cover must pair up: total page count stays even.
  if (pages.length % 2 === 0) pages.push({ kind: "blank" });
  pages.push({ kind: "endpaper" });
  pages.push({ kind: "cover-back" });
  return { pages, chapterStart };
}

const Page = forwardRef<HTMLDivElement, { children: ReactNode; hard?: boolean; side: "left" | "right" | "cover" }>(
  function Page({ children, hard, side }, ref) {
    return (
      <div ref={ref} data-density={hard ? "hard" : "soft"} className="h-full w-full">
        <div
          className={`relative h-full w-full overflow-hidden ${
            hard ? "" : "media-book-paper text-[#2a2119]"
          }`}
        >
          {!hard && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-10"
              style={{
                [side === "left" ? "right" : "left"]: 0,
                background:
                  side === "left"
                    ? "linear-gradient(to left, rgba(60,40,20,0.22), rgba(60,40,20,0))"
                    : "linear-gradient(to right, rgba(60,40,20,0.22), rgba(60,40,20,0))",
              }}
            />
          )}
          {children}
        </div>
      </div>
    );
  }
);

function Folio({ n, side }: { n: number; side: "left" | "right" | "cover" }) {
  return (
    <div
      className={`absolute bottom-6 font-serif text-[12px] tracking-[0.12em] text-[#8a7358] ${
        side === "left" ? "left-9" : "right-9"
      }`}
    >
      {n}
    </div>
  );
}

function FrontCover() {
  return (
    <div className="media-book-leather relative flex h-full w-full flex-col items-center justify-center rounded-r-[10px] text-center">
      {/* Spine hinge: shadowed groove where the board meets the spine. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-7"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.45), rgba(0,0,0,0.12) 55%, rgba(255,220,170,0.08) 70%, rgba(0,0,0,0) 100%)",
        }}
      />
      <div className="absolute inset-5 rounded-[6px] border border-[#c9a45c]/45" />
      <div className="absolute inset-[26px] rounded-[4px] border border-[#c9a45c]/20" />
      <p className="media-book-foil font-mono text-[11px] uppercase tracking-[0.42em]">Om Suchak</p>
      <div className="media-book-foil my-6 text-3xl">❦</div>
      <h1 className="media-book-foil px-10 font-serif text-[44px] leading-[1.05] tracking-tight">
        Favorite
        <br />
        Media
      </h1>
      <p className="media-book-foil mt-6 font-serif text-sm italic tracking-wide">poems · books · essays · movies</p>
      <p className="absolute bottom-10 font-mono text-[10px] uppercase tracking-[0.3em] text-[#e9d3a4]/55">
        click to open
      </p>
    </div>
  );
}

function BackCover() {
  return (
    <div className="media-book-leather relative flex h-full w-full items-end justify-center rounded-l-[10px] pb-12">
      <div className="absolute inset-5 rounded-[6px] border border-[#c9a45c]/30" />
      <p className="media-book-foil font-mono text-[10px] uppercase tracking-[0.35em]">omsuchak.com</p>
    </div>
  );
}

function Endpaper() {
  return <div className="media-book-endpaper h-full w-full" />;
}

function Bookplate() {
  return (
    <div className="flex h-full items-center justify-center p-12">
      <div className="w-full max-w-[250px] rotate-[-1.5deg] border-[3px] border-double border-[#7a5a36]/70 bg-[#efe4cc] px-6 py-8 text-center shadow-[0_2px_10px_rgba(70,45,20,0.18)]">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#7a5a36]">Ex Libris</p>
        <div className="mx-auto my-4 h-px w-16 bg-[#7a5a36]/50" />
        <p className="font-serif text-3xl italic text-[#2a2119]">Om Suchak</p>
      </div>
    </div>
  );
}

function Contents({
  sections,
  chapterStart,
  onJump,
}: {
  sections: MediaListSection[];
  chapterStart: Record<string, number>;
  onJump: (page: number) => void;
}) {
  return (
    <div className="flex h-full flex-col px-11 pb-14 pt-14">
      <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#8a6d4b]">Contents</p>
      <div className="mt-3 h-px w-14 bg-[#b88e46]/70" />
      <ol className="mt-10 space-y-5">
        {sections.map((sec, idx) => (
          <li key={sec.id}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onJump(chapterStart[sec.id]);
              }}
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              className="group flex w-full items-baseline gap-3 text-left [&_*]:pointer-events-none"
            >
              <span className="w-8 font-serif text-sm text-[#8a6d4b]">{ROMAN[idx]}.</span>
              <span className="font-serif text-2xl text-[#241b13] transition group-hover:text-[#8d4a28]">
                {sec.label}
              </span>
              <span className="flex-1 translate-y-[-4px] border-b border-dotted border-[#bba98c]" />
              <span className="font-serif text-sm text-[#8a6d4b]">{chapterStart[sec.id] - 2}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ChapterOpener({ section, chapterIdx }: { section: MediaListSection; chapterIdx: number }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-10 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#8a6d4b]">Chapter {ROMAN[chapterIdx]}</p>
      <h2 className="mt-5 font-serif text-[52px] leading-none tracking-tight text-[#1e1711]">{section.label}</h2>
      <div className="mt-7 flex items-center gap-3 text-[#b88e46]">
        <span className="h-px w-10 bg-current opacity-70" />
        <span className="text-lg">❧</span>
        <span className="h-px w-10 bg-current opacity-70" />
      </div>
      <p className="mt-6 font-serif text-sm italic text-[#7a644c]">
        {section.items.length === 1 ? "1 entry" : `${section.items.length} entries`}
      </p>
    </div>
  );
}

function Entries({ items, section, continued }: { items: MediaItem[]; section: MediaListSection; continued: boolean }) {
  if (items.length === 0) {
    return (
      <div className="flex h-full flex-col px-11 pb-16 pt-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#8a6d4b]">{section.label}</p>
        <div className="mt-8 flex-1 space-y-7">
          {Array.from({ length: 11 }).map((_, i) => (
            <div key={i} className="h-px bg-[#c9b99c]/45" />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col px-11 pb-16 pt-14">
      <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#8a6d4b]">
        {section.label}
        {continued ? " (cont.)" : ""}
      </p>
      <div className="mt-7 space-y-8">
        {items.map((item) => (
          <article key={item.title}>
            <h3 className="font-serif text-[22px] leading-tight text-[#1d1610]">{item.title}</h3>
            <p className="mt-1 font-serif text-[13px] italic text-[#6d5740]">
              {item.creator}
              {item.year ? ` · ${item.year}` : ""}
            </p>
            {item.excerpt && item.excerpt.length > 0 && (
              <div className="mt-3 border-l-2 border-[#c8a363]/70 pl-3.5 font-serif text-[14px] leading-[1.6] text-[#3a2e22] max-sm:[&>span:nth-child(n+3)]:hidden">
                {item.excerpt.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </div>
            )}
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                className="mt-2.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8d5b25] hover:underline [&_*]:pointer-events-none"
              >
                Read
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

// Minimal surface of StPageFlip's API that we drive.
interface PageFlipApi {
  flip: (page: number, corner?: "top" | "bottom") => void;
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  turnToPage: (page: number) => void;
  getCurrentPageIndex: () => number;
  destroy: () => void;
}

export function MediaBook({ sections }: { sections: MediaListSection[] }) {
  const { pages, chapterStart } = useMemo(() => buildPages(sections), [sections]);
  const bookRef = useRef<{ pageFlip: () => PageFlipApi } | null>(null);
  const [page, setPage] = useState(0);
  const [portrait, setPortrait] = useState(false);

  const api = useCallback(() => bookRef.current?.pageFlip(), []);
  const lastPage = pages.length - 1;
  const isClosed = page === 0 || page >= lastPage;

  const jump = useCallback(
    (target: number) => {
      const pf = api();
      if (!pf) return;
      pf.flip(target, "top");
    },
    [api]
  );

  // react-pageflip never destroys its StPageFlip instance, which keeps rendering and listening after unmount.
  useEffect(() => () => bookRef.current?.pageFlip()?.destroy(), []);

  // `/lists#movies` style links open the book straight to that chapter.
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (id in chapterStart) jump(chapterStart[id]);
    };
    const timer = window.setTimeout(openFromHash, 600);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [chapterStart, jump]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") api()?.flipNext();
      if (e.key === "ArrowLeft") api()?.flipPrev();
      if (e.key === "Escape") jump(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [api, jump]);

  const activeChapter = useMemo(() => {
    let current: string | null = null;
    for (const sec of sections) if (page + 1 >= chapterStart[sec.id]) current = sec.id;
    return current;
  }, [page, sections, chapterStart]);

  const sideOf = (i: number): "left" | "right" | "cover" => {
    if (i === 0 || i === lastPage) return "cover";
    return i % 2 === 1 ? "left" : "right";
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[1040px] flex-col items-center">
      <div
        className="relative w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform:
            !portrait && page === 0 ? "translateX(-25%)" : !portrait && page >= lastPage ? "translateX(25%)" : "none",
        }}
      >
        {/* Sticky chapter tabs on the fore-edge; chapters already passed move to the left edge. */}
        {!portrait &&
          sections.map((sec, idx) => {
            const passed = page + 1 >= chapterStart[sec.id] && page !== 0 && page < lastPage;
            const active = activeChapter === sec.id && !isClosed;
            return (
              <button
                key={sec.id}
                onClick={() => jump(chapterStart[sec.id])}
                aria-label={`Go to ${sec.label}`}
                className="absolute z-0 flex h-[64px] w-[54px] items-center justify-center rounded-md font-serif text-[13px] text-[#fbf1dc] shadow-[0_6px_14px_rgba(0,0,0,0.35)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110"
                style={{
                  top: `${12 + idx * 17}%`,
                  background: TAB_COLORS[sec.id],
                  left: passed ? "calc(0% - 40px)" : undefined,
                  right: passed ? undefined : "calc(0% - 40px)",
                  opacity: page === 0 && passed ? 0 : 1,
                  transform: active ? `translateX(${passed ? "-8px" : "8px"})` : "none",
                }}
              >
                <span
                  className="block"
                  style={{
                    writingMode: "vertical-rl",
                    transform: passed ? "rotate(180deg)" : "none",
                    paddingLeft: passed ? 0 : 14,
                    paddingRight: passed ? 14 : 0,
                  }}
                >
                  {sec.label}
                </span>
              </button>
            );
          })}

        <div className="relative z-10 drop-shadow-[0_30px_45px_rgba(0,0,0,0.55)]">
          <HTMLFlipBook
            ref={bookRef as never}
            width={470}
            height={640}
            size="stretch"
            minWidth={280}
            maxWidth={520}
            minHeight={420}
            maxHeight={700}
            showCover
            drawShadow
            maxShadowOpacity={0.45}
            flippingTime={900}
            usePortrait
            mobileScrollSupport
            clickEventForward
            useMouseEvents
            swipeDistance={30}
            showPageCorners
            disableFlipByClick={false}
            startPage={0}
            startZIndex={0}
            autoSize
            style={{}}
            className="media-book"
            onFlip={(e: { data: number }) => setPage(e.data)}
            onChangeOrientation={(e: { data: string }) => setPortrait(e.data === "portrait")}
            onInit={(e: { data: { mode: string } }) => setPortrait(e.data?.mode === "portrait")}
          >
            {pages.map((spec, i) => {
              const side = sideOf(i);
              const hard = spec.kind === "cover-front" || spec.kind === "cover-back" || spec.kind === "endpaper";
              return (
                <Page key={i} hard={hard} side={side}>
                  {spec.kind === "cover-front" && <FrontCover />}
                  {spec.kind === "cover-back" && <BackCover />}
                  {spec.kind === "endpaper" && <Endpaper />}
                  {spec.kind === "bookplate" && <Bookplate />}
                  {spec.kind === "contents" && (
                    <Contents sections={sections} chapterStart={chapterStart} onJump={jump} />
                  )}
                  {spec.kind === "chapter" && <ChapterOpener section={spec.section} chapterIdx={spec.chapterIdx} />}
                  {spec.kind === "entries" && (
                    <Entries items={spec.items} section={spec.section} continued={spec.continued} />
                  )}
                  {!hard && spec.kind !== "bookplate" && <Folio n={i - 2} side={side} />}
                </Page>
              );
            })}
          </HTMLFlipBook>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-100/60">
        <button
          onClick={() => api()?.flipPrev()}
          disabled={page === 0}
          className="inline-flex items-center gap-1.5 transition hover:text-amber-50 disabled:opacity-25"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        {isClosed ? (
          <button onClick={() => jump(page === 0 ? (portrait ? CONTENTS_PAGE : 1) : 0)} className="transition hover:text-amber-50">
            {page === 0 ? "Open" : "Turn over"}
          </button>
        ) : (
          <button onClick={() => jump(0)} className="inline-flex items-center gap-1.5 transition hover:text-amber-50">
            <X className="h-3.5 w-3.5" />
            Close
          </button>
        )}
        <button
          onClick={() => api()?.flipNext()}
          disabled={page >= lastPage}
          className="inline-flex items-center gap-1.5 transition hover:text-amber-50 disabled:opacity-25"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {portrait && (
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => jump(chapterStart[sec.id])}
              className="rounded-full px-3.5 py-1.5 font-serif text-xs text-[#fbf1dc]"
              style={{ background: TAB_COLORS[sec.id], opacity: activeChapter === sec.id ? 1 : 0.7 }}
            >
              {sec.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
