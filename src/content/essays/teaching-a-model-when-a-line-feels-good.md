---
title: "Teaching a Language Model When a Line Feels Good"
date: "2026-12-14"
readTime: "4 min read"
excerpt: "Notes from building Bard: why single-shot generation fails at poetry, and how blending per-poet LoRA weights with deterministic prosody critiques changes the output."
tags: ["AI", "Poetry", "Bard"]
---

Ask a frontier language model to write a poem and you almost always get the same recognizable cadence: tidy quatrains, safe metaphors about *whispers* and *shadows*, and an ending that summarizes its own thesis like a five-paragraph essay.

When I built **Bard**, I wanted to see what happens if you take two things poets actually do — absorbing distinct voices and revising drafts — and make them first-class mechanics in the system.

### Blending voices in weight space

Instead of stuffing a system prompt with *"write like Emily Dickinson meets Walt Whitman"*, Bard fine-tunes small, focused LoRA adapters on public-domain corpora for individual poets. At inference time, you can linearly merge those adapters — say, 60% Dickinson's compressed em-dash cadence with 40% Whitman's expansive breath — and interpolate their quantitative prosodic targets.

### The editorial loop

The bigger leap comes after Draft 1. A deterministic prosody analyzer checks syllable rhythm, rhyme density, enjambment, and overused clichés using CMUdict, then hands line-specific notes back to the model for two to four rounds of revision.

Watching a poem tighten across rounds — dropping an extra adjective, breaking a line one word earlier so the image lands harder — feels far closer to how real creative work happens.
