#!/usr/bin/env node
/**
 * Idempotent, 40,000-credit-capped ElevenLabs static MP3 generator.
 *
 * Usage:
 *   node scripts/generate-audio.mjs               # Dry-run: prints exact credit estimate
 *   ELEVENLABS_API_KEY=... node scripts/generate-audio.mjs --confirm
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const HARD_CREDIT_CAP = 40_000;
const MODEL_ID = process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2";
const CREDITS_PER_CHAR = MODEL_ID === "eleven_flash_v2_5" ? 0.5 : 1.0;

const VOICE_PRESETS = {
  nocturne: "nPczCjzI2devNBz1zQrb", // deep baritone
  lyric: "EXAVITQu4vr4xnSDxMaL",    // intimate soprano
  orator: "JBFqnCBsd6RMkjVDRZzb",   // warm storyteller
};

const VOICE_SETTINGS = {
  stability: 0.45,
  similarity_boost: 0.78,
  style: 0.35,
  use_speaker_boost: true,
};

const ITEMS = [
  {
    id: "welcome",
    filename: "welcome.mp3",
    voice: "orator",
    text: "Welcome to Ohm's desk — yes, pronounced Ohm, like yoga. Look around, or leave Ohm a note on the sticky notes.",
  },
];

const OUT_DIR = path.resolve(process.cwd(), "public/audio");
const USAGE_PATH = path.resolve(process.cwd(), "scripts/elevenlabs-usage.json");

function formatForSpeech(text) {
  return text.trim().replace(/\n\n+/g, "\n...\n");
}

function hashItem(modelId, voiceId, text) {
  return crypto
    .createHash("sha256")
    .update(`${modelId}:${voiceId}:${text}`)
    .digest("hex");
}

function loadUsage() {
  if (!fs.existsSync(USAGE_PATH)) {
    return { totalCreditsUsed: 0, entries: {} };
  }
  return JSON.parse(fs.readFileSync(USAGE_PATH, "utf8"));
}

function saveUsage(usage) {
  fs.mkdirSync(path.dirname(USAGE_PATH), { recursive: true });
  fs.writeFileSync(USAGE_PATH, JSON.stringify(usage, null, 2) + "\n", "utf8");
}

async function main() {
  const confirmed = process.argv.includes("--confirm");
  const usage = loadUsage();
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let estimatedNewCredits = 0;
  const pending = [];

  for (const item of ITEMS) {
    const voiceId = VOICE_PRESETS[item.voice];
    const formatted = formatForSpeech(item.text);
    const hash = hashItem(MODEL_ID, voiceId, formatted);
    const outPath = path.join(OUT_DIR, item.filename);

    if (usage.entries[hash] && fs.existsSync(outPath)) {
      console.log(`[skip] ${item.filename} already generated (0 credits)`);
      continue;
    }

    const credits = Math.ceil(formatted.length * CREDITS_PER_CHAR);
    estimatedNewCredits += credits;
    pending.push({ ...item, voiceId, formatted, hash, outPath, credits });
  }

  console.log("\n=== ElevenLabs Static Audio Estimate ===");
  console.log(`Model:                 ${MODEL_ID} (${CREDITS_PER_CHAR} credit/char)`);
  console.log(`Previously used:       ${usage.totalCreditsUsed} / ${HARD_CREDIT_CAP} credits`);
  console.log(`New items to generate: ${pending.length}`);
  for (const p of pending) {
    console.log(`  - ${p.filename} (${p.voice} / ${p.voiceId}): ${p.formatted.length} chars = ${p.credits} credits`);
  }
  console.log(`Estimated batch cost:  ${estimatedNewCredits} credits`);
  console.log(`Projected total:       ${usage.totalCreditsUsed + estimatedNewCredits} / ${HARD_CREDIT_CAP} credits\n`);

  if (usage.totalCreditsUsed + estimatedNewCredits > HARD_CREDIT_CAP) {
    console.error(`ABORT: Projected usage exceeds hard cap of ${HARD_CREDIT_CAP} credits.`);
    process.exit(1);
  }

  if (!confirmed) {
    console.log("Dry-run complete. Re-run with --confirm (and ELEVENLABS_API_KEY set) to generate.");
    return;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    console.error("ERROR: ELEVENLABS_API_KEY is not set in environment.");
    process.exit(1);
  }

  for (const p of pending) {
    if (usage.totalCreditsUsed + p.credits > HARD_CREDIT_CAP) {
      console.error(`ABORT before ${p.filename}: would exceed ${HARD_CREDIT_CAP} credit cap.`);
      process.exit(1);
    }

    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${p.voiceId}`, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text: p.formatted,
        model_id: MODEL_ID,
        voice_settings: VOICE_SETTINGS,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error(`ElevenLabs API error (${res.status}) for ${p.filename}: ${errText}`);
      process.exit(1);
    }

    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(p.outPath, buf);

    usage.totalCreditsUsed += p.credits;
    usage.entries[p.hash] = {
      filename: p.filename,
      voice: p.voice,
      voiceId: p.voiceId,
      modelId: MODEL_ID,
      chars: p.formatted.length,
      credits: p.credits,
      generatedAt: new Date().toISOString(),
    };
    saveUsage(usage);
    console.log(`[ok] Wrote ${p.outPath} (${p.credits} credits; total ${usage.totalCreditsUsed}/${HARD_CREDIT_CAP})`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
