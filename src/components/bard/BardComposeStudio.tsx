"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

const POETS = [
  { slug: "dickinson", name: "Emily Dickinson", era: "1830–1886", color: "#9c7eb0" },
  { slug: "whitman", name: "Walt Whitman", era: "1819–1892", color: "#529b75" },
  { slug: "poe", name: "Edgar Allan Poe", era: "1809–1849", color: "#8c717a" },
  { slug: "blake", name: "William Blake", era: "1757–1827", color: "#d1823b" },
  { slug: "keats", name: "John Keats", era: "1795–1821", color: "#c25d6f" },
  { slug: "rossetti", name: "Christina Rossetti", era: "1830–1894", color: "#6d8fb8" },
];

const FORMS = [
  { id: "auto", label: "Auto" },
  { id: "quatrain", label: "Quatrains" },
  { id: "free-verse", label: "Free Verse" },
  { id: "sonnet", label: "Sonnet" },
];

export function BardComposeStudio() {
  const [topic, setTopic] = useState("late-night rain on a quiet train window");
  const [form, setForm] = useState("auto");
  const [weights, setWeights] = useState<Record<string, number>>({
    dickinson: 50,
    keats: 50,
    whitman: 0,
    poe: 0,
    blake: 0,
    rossetti: 0,
  });
  const [loading, setLoading] = useState(false);
  const [poem, setPoem] = useState("");
  const [blendSummary, setBlendSummary] = useState("");
  const [error, setError] = useState("");

  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);

  const handleCompose = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/bard/compose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, poets: weights, form }),
      });
      const data = (await res.json()) as {
        poem?: string;
        blendSummary?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not compose poem.");
        if (data.blendSummary) setBlendSummary(data.blendSummary);
      } else {
        setPoem(data.poem || "");
        setBlendSummary(data.blendSummary || "");
      }
    } catch {
      setError("Network error while composing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Influence Mixer */}
      <form
        onSubmit={handleCompose}
        className="space-y-6 rounded-3xl border border-amber-200/15 bg-[#1b110c] p-6 shadow-xl lg:col-span-5"
      >
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300/75">
            Subject
          </label>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="What should the poem be about?"
            required
            className="mt-2 w-full rounded-xl border border-amber-200/15 bg-[#120b08] px-4 py-2.5 text-sm text-amber-50 outline-none focus:border-amber-400/60"
          />
        </div>

        <div>
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300/75">
            Form
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {FORMS.map((f) => (
              <button
                type="button"
                key={f.id}
                onClick={() => setForm(f.id)}
                className={`rounded-full px-3.5 py-1 text-xs transition ${
                  form === f.id
                    ? "bg-amber-500 font-medium text-[#160c08]"
                    : "border border-amber-200/15 text-amber-200/70 hover:border-amber-300/45"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300/75">
            Literary Influences
          </span>
          {POETS.map((poet) => {
            const val = weights[poet.slug] ?? 0;
            const pct = totalWeight > 0 ? Math.round((val / totalWeight) * 100) : 0;
            return (
              <div key={poet.slug} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-amber-50">{poet.name}</span>
                  <span className="font-mono text-[11px] text-amber-300/75">{pct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={val}
                  onChange={(e) =>
                    setWeights((prev) => ({
                      ...prev,
                      [poet.slug]: Number(e.target.value),
                    }))
                  }
                  style={{ accentColor: poet.color }}
                  className="w-full cursor-pointer"
                />
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          disabled={loading || totalWeight === 0}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 py-3 text-xs font-semibold text-[#160c08] transition hover:bg-amber-400 disabled:opacity-45"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{loading ? "Composing…" : "Compose Poem"}</span>
        </button>
      </form>

      {/* Right: Composed Poem Sheet */}
      <div className="flex flex-col justify-between rounded-3xl border border-amber-200/15 bg-gradient-to-b from-[#23150e] to-[#140b08] p-7 shadow-2xl lg:col-span-7 sm:p-9">
        {error ? (
          <div className="rounded-2xl border border-amber-400/30 bg-amber-950/40 p-5 text-sm leading-relaxed text-amber-100/85">
            {error}
          </div>
        ) : poem ? (
          <div>
            {blendSummary && (
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-400/85">
                {blendSummary}
              </p>
            )}
            <div className="whitespace-pre-line font-serif text-[18px] leading-[1.9] text-amber-50/92">
              {poem}
            </div>
          </div>
        ) : (
          <div className="my-auto py-16 text-center">
            <p className="font-serif text-xl text-amber-100/70">
              Blend any combination of poets and compose an original poem.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
