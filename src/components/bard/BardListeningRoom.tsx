"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import { BARD_POEMS, type BardPoem } from "@/content/bardLibrary";

const VOICE_LABELS: Record<BardPoem["voice"], string> = {
  nocturne: "Nocturne · Baritone",
  lyric: "Lyric · Intimate",
  orator: "Orator · Storyteller",
};

export function BardListeningRoom({ active = true }: { active?: boolean }) {
  const [selected, setSelected] = useState<BardPoem>(BARD_POEMS[0]);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopPlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlaying(false);
  }, []);

  useEffect(() => () => stopPlayback(), [stopPlayback]);

  useEffect(() => {
    if (!active) stopPlayback();
  }, [active, stopPlayback]);

  const speakFallback = useCallback((poem: BardPoem) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(`${poem.title}, by ${poem.author}. ${poem.text}`);
    utter.rate = 0.9;
    utter.pitch = poem.voice === "nocturne" ? 0.85 : poem.voice === "lyric" ? 1.05 : 0.95;
    utter.onend = () => setPlaying(false);
    utter.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis.speak(utter);
  }, []);

  const togglePlay = useCallback(
    (poem: BardPoem) => {
      if (playing && selected.id === poem.id) {
        stopPlayback();
        return;
      }
      stopPlayback();
      setSelected(poem);

      const staticSrc = poem.audioUrl || `/audio/bard/${poem.id}.mp3`;
      const audio = new Audio(staticSrc);
      audioRef.current = audio;
      setPlaying(true);
      audio.onended = () => {
        audioRef.current = null;
        setPlaying(false);
      };
      // Only fall back to speech if this recording wasn't stopped on purpose (pause rejects a pending play()).
      const fallBack = () => {
        if (audioRef.current !== audio) return;
        audioRef.current = null;
        speakFallback(poem);
      };
      audio.onerror = fallBack;
      audio.play().catch(fallBack);
    },
    [playing, selected.id, speakFallback, stopPlayback]
  );

  const stanzas = selected.text.split("\n\n");

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Turntable & Poem Reader */}
      <div className="space-y-6 lg:col-span-8">
        <div className="rounded-3xl border border-amber-200/15 bg-gradient-to-b from-[#23150e] to-[#160c08] p-6 shadow-2xl sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            {/* Animated vinyl record */}
            <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
              <div
                className={`flex h-32 w-32 items-center justify-center rounded-full border border-amber-200/15 bg-[radial-gradient(circle,#1e1b19_0%,#0e0d0c_45%,#1a1614_65%,#0a0908_100%)] shadow-[0_10px_35px_rgba(0,0,0,0.85)] ${
                  playing ? "animate-[spin_6s_linear_infinite]" : ""
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/40 bg-amber-600/90">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#160c08]" />
                </div>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400/85 sm:justify-start">
                <span>{VOICE_LABELS[selected.voice]}</span>
                <span>·</span>
                <span>{selected.year}</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-medium text-amber-50">
                {selected.title}
              </h2>
              <p className="mt-1 text-sm italic text-amber-200/70">{selected.author}</p>

              <div className="mt-5 flex items-center justify-center gap-3 sm:justify-start">
                <button
                  onClick={() => togglePlay(selected)}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-xs font-medium text-[#160c08] transition hover:bg-amber-400"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{playing ? "Pause" : "Listen"}</span>
                </button>
                <span className="inline-flex items-center gap-1.5 text-xs text-amber-200/50">
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>{selected.mood}</span>
                </span>
              </div>
            </div>
          </div>

          <div
            lang={selected.lang}
            className="mt-8 space-y-5 border-t border-amber-200/12 pt-7 font-serif text-[17px] leading-[1.85] text-amber-50/90"
          >
            {stanzas.map((stanza, idx) => (
              <p key={idx} className="space-y-0.5">
                {stanza.split("\n").map((line, lIdx) => (
                  <span key={lIdx} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Vinyl Crate / Library Selector */}
      <div className="space-y-2.5 lg:col-span-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/70">
          Library ({BARD_POEMS.length})
        </p>
        <div className="space-y-2">
          {BARD_POEMS.map((poem) => {
            const active = poem.id === selected.id;
            return (
              <button
                key={poem.id}
                onClick={() => {
                  stopPlayback();
                  setSelected(poem);
                }}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-amber-300/55 bg-[#2a1810]"
                    : "border-amber-200/10 bg-[#1a0f0a]/80 hover:border-amber-200/30"
                }`}
              >
                <div className="font-serif text-base font-medium text-amber-50">
                  {poem.title}
                </div>
                <div className="mt-1 flex items-center justify-between text-xs text-amber-200/60">
                  <span>{poem.author}</span>
                  <span className="font-mono text-[10px] uppercase text-amber-400/75">
                    {poem.voice}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
