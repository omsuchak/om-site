import { NextResponse } from "next/server";

const POET_PROFILES: Record<
  string,
  { name: string; era: string; style: string }
> = {
  dickinson: {
    name: "Emily Dickinson",
    era: "1830–1886",
    style:
      "Terse hymn-meter quatrains (8-6-8-6 syllables), electric em-dashes (—), slant rhymes, occasional capitalized nouns, and sharp domestic metaphors for vast states.",
  },
  whitman: {
    name: "Walt Whitman",
    era: "1819–1892",
    style:
      "Sweeping unrhymed free verse, long breath-driven lines, anaphora, vivid sensory catalogs of ordinary life, and an expansive democratic voice.",
  },
  poe: {
    name: "Edgar Allan Poe",
    era: "1809–1849",
    style:
      "Driving trochaic/anapestic pulse, lush internal and end rhymes, haunting refrains, dense alliteration, and nocturnal gothic atmosphere.",
  },
  blake: {
    name: "William Blake",
    era: "1757–1827",
    style:
      "Taut incantatory tetrameter quatrains with crisp AABB/ABAB rhyme, mythic light-and-shadow binaries, and prophetic simplicity.",
  },
  keats: {
    name: "John Keats",
    era: "1795–1821",
    style:
      "Rich tactile iambic pentameter with flowing enjambment, lush seasonal imagery, and meditative ache of impermanence.",
  },
  rossetti: {
    name: "Christina Rossetti",
    era: "1830–1894",
    style:
      "Crystalline lyric restraint, musical short-long pairings, clean end-rhyme, spare natural emblems, and quiet emotional weight.",
  },
};

interface ComposeBody {
  topic?: string;
  poets?: Record<string, number>;
  form?: string;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as ComposeBody;
  const topic = String(body.topic ?? "").trim();
  const rawPoets = body.poets ?? {};
  const form = String(body.form ?? "auto").trim();

  if (!topic) {
    return NextResponse.json({ error: "Please enter a topic or image." }, { status: 400 });
  }

  const active = Object.entries(rawPoets)
    .filter(([slug, w]) => slug in POET_PROFILES && Number(w) > 0)
    .map(([slug, w]) => ({ slug, weight: Number(w), ...POET_PROFILES[slug] }));

  if (active.length === 0) {
    return NextResponse.json(
      { error: "Select at least one poet influence." },
      { status: 400 }
    );
  }

  const total = active.reduce((s, p) => s + p.weight, 0);
  const blend = active.map((p) => ({
    ...p,
    pct: Math.round((p.weight / total) * 100),
  }));

  const blendSummary = blend.map((p) => `${p.pct}% ${p.name}`).join(" + ");
  const styleBlock = blend
    .map((p) => `- ${p.pct}% ${p.name}: ${p.style}`)
    .join("\n");

  const systemPrompt =
    "You are Bard, a literary poet who composes original poems by blending historical poetic voices with genuine prosodic craft. Output ONLY the finished poem (no title preamble, no commentary, no markdown fences).";
  const userPrompt = `Write an original poem (12 to 20 lines) about: "${topic}".
Form preference: ${form === "auto" ? "choose the form that best fits the blend" : form}.
Blend these literary influences by weight:
${styleBlock}

Keep the imagery sharp, concrete, and musically disciplined.`;

  // Try OpenAI or Anthropic if configured in Vercel env vars
  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();

  try {
    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.85,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const poem = data.choices?.[0]?.message?.content?.trim();
        if (poem) {
          return NextResponse.json({ poem, blendSummary, engine: "openai" });
        }
      }
    }

    if (anthropicKey) {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": anthropicKey,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-3-5-haiku-latest",
          max_tokens: 512,
          system: systemPrompt,
          messages: [{ role: "user", content: userPrompt }],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          content?: Array<{ text?: string }>;
        };
        const poem = data.content?.[0]?.text?.trim();
        if (poem) {
          return NextResponse.json({ poem, blendSummary, engine: "anthropic" });
        }
      }
    }
  } catch {
    // Fall through to informative response
  }

  return NextResponse.json(
    {
      error:
        "Add OPENAI_API_KEY or ANTHROPIC_API_KEY in Vercel → Settings → Environment Variables to enable live poem generation on omsuchak.com/bard.",
      blendSummary,
    },
    { status: 503 }
  );
}
