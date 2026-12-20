"use client";

import { useMemo, useState } from "react";
import { ExternalLink, MapPin, Radio, Search } from "lucide-react";
import { WORLDWATCH_CAMS, type WorldWatchCam } from "@/content/worldwatchCams";

const KINDS = ["all", "feeder", "nest", "wildlife", "railway", "mountain", "underwater", "beach", "volcano"];

function project(lat: number, lon: number): { x: number; y: number } {
  // Simple equirectangular projection into a 900x420 viewBox
  const x = ((lon + 180) / 360) * 900;
  const y = ((90 - lat) / 180) * 420;
  return { x, y };
}

export function WorldWatchApp() {
  const [kind, setKind] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<WorldWatchCam>(WORLDWATCH_CAMS[12]); // Tembe Elephants default

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORLDWATCH_CAMS.filter((cam) => {
      if (kind !== "all" && cam.kind !== kind) return false;
      if (!q) return true;
      return (
        cam.name.toLowerCase().includes(q) ||
        cam.place.toLowerCase().includes(q) ||
        cam.country.toLowerCase().includes(q) ||
        cam.kind.toLowerCase().includes(q)
      );
    });
  }, [kind, query]);

  return (
    <div className="space-y-6">
      {/* Live Player + Interactive World Map */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Live Stream Player */}
        <div className="overflow-hidden rounded-3xl border border-amber-200/15 bg-[#120d0a] shadow-2xl lg:col-span-7">
          <div className="relative aspect-video w-full bg-black">
            {selected.source === "youtube" && selected.video_id ? (
              <iframe
                key={selected.id}
                src={`https://www.youtube.com/embed/${selected.video_id}?autoplay=1&mute=1&rel=0`}
                title={selected.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            ) : selected.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={selected.url}
                alt={selected.name}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                <span>Live · {selected.kind}</span>
              </div>
              <h2 className="mt-1 font-serif text-2xl font-medium text-amber-50">
                {selected.name}
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-amber-200/65">
                <MapPin className="h-3 w-3" />
                <span>
                  {selected.place} ({selected.country})
                </span>
              </p>
            </div>

            {selected.source === "youtube" && selected.video_id ? (
              <a
                href={`https://www.youtube.com/watch?v=${selected.video_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/15 px-3.5 py-1.5 text-xs text-amber-100/80 hover:border-amber-300/45"
              >
                <span>YouTube</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : selected.link ? (
              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/15 px-3.5 py-1.5 text-xs text-amber-100/80 hover:border-amber-300/45"
              >
                <span>Source</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Interactive Global Camera Map */}
        <div className="flex flex-col justify-between rounded-3xl border border-amber-200/15 bg-[#120d0a] p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300/75">
              Camera Map ({filtered.length})
            </span>
            <span className="font-mono text-[11px] text-amber-200/45">
              {selected.lat.toFixed(2)}°, {selected.lon.toFixed(2)}°
            </span>
          </div>

          <svg viewBox="0 0 900 420" className="my-3 w-full rounded-2xl bg-[#0b0e14]">
            {/* Subtle lat/lon graticule */}
            {[105, 210, 315].map((y) => (
              <line key={y} x1="0" y1={y} x2="900" y2={y} stroke="rgba(255,220,170,0.06)" />
            ))}
            {[150, 300, 450, 600, 750].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="420" stroke="rgba(255,220,170,0.06)" />
            ))}

            {/* Camera pins */}
            {filtered.map((cam) => {
              const { x, y } = project(cam.lat, cam.lon);
              const isSelected = cam.id === selected.id;
              return (
                <g
                  key={cam.id}
                  onClick={() => setSelected(cam)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle cx={x} cy={y} r="14" fill="rgba(245, 158, 11, 0.28)" />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 6.5 : 4.2}
                    fill={isSelected ? "#f59e0b" : "#34d399"}
                    stroke="#0b0e14"
                    strokeWidth="1.5"
                  />
                  <title>{`${cam.name} — ${cam.place}`}</title>
                </g>
              );
            })}
          </svg>

          <p className="font-mono text-[11px] text-amber-200/50">
            Click any pin on the map or camera below to switch live feed.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {KINDS.map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={`rounded-full px-3.5 py-1.5 text-xs capitalize transition ${
                kind === k
                  ? "bg-amber-500 font-medium text-[#160c08]"
                  : "border border-amber-200/12 text-amber-200/70 hover:border-amber-300/40"
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-amber-200/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cameras or places…"
            className="w-full rounded-full border border-amber-200/15 bg-[#120d0a] py-1.5 pl-9 pr-4 text-xs text-amber-50 outline-none focus:border-amber-400/55"
          />
        </div>
      </div>

      {/* Camera Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cam) => {
          const active = cam.id === selected.id;
          return (
            <button
              key={cam.id}
              onClick={() => setSelected(cam)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-amber-300/55 bg-[#291911]"
                  : "border-amber-200/10 bg-[#170f0b]/85 hover:border-amber-200/30"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif text-base font-medium text-amber-50">
                  {cam.name}
                </span>
                <span className="rounded-full bg-amber-950/80 px-2 py-0.5 font-mono text-[10px] uppercase text-amber-300/80">
                  {cam.kind}
                </span>
              </div>
              <p className="mt-1 text-xs text-amber-200/60">
                {cam.place} · {cam.country}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
