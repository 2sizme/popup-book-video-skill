---
name: popup-book-video
description: Create topic-adaptive 2.5D Pop-Up Book and Paper-Cutout Diorama vocabulary/idiom videos using HyperFrames (GSAP + SVG) and Remotion (double-sided 3D page turns, bilingual cards, TTS voiceover, and SFX). Use when the user asks to generate an illustrated pop-up book video, paper-cutout explainer, or animated vocabulary/idiom lesson from a word list, lesson notes, or topic.
---

# Pop-Up Book Video Studio

End-to-end workflow for turning vocabulary lists, idioms, phrasal verbs, or short lessons into **1920×1080 2.5D Pop-Up Book** videos. Preserves the tactile die-cut paper-cutout craft while **automatically adapting colors, backdrop props, and spread layout to fit the lesson topic** (never lock into a desert/Egyptian motif unless the topic itself is Ancient Egypt).

## Hard Rules

1. **Adapt theme & layout to the topic first** — pick a matching palette + `backdropVariant` from [THEMES.md](THEMES.md) and spread layout from [LAYOUTS.md](LAYOUTS.md) before writing any code.
2. **Double-sided page turns only** — keep `BookShell` (cover + footer progress rail) outside `BookPageTurn` so footer pills never slice or flicker; fold the left 3D diorama flat in the last 10 frames before turning.
3. **HyperFrames GSAP rules** — drive diorama motion exclusively via `gsap.timeline({ paused: true })` registered on `window.__timelines["root"]` (no CSS `transition` or `@keyframes`), using local `vendor/gsap.min.js`.
4. **Hold final clip frame** — wrap `<Video>` inside Remotion `<Freeze frame={148} active={(f) => f >= 148}>` (no `loop`) so completed illustrations never reset mid-explanation.
5. **Inspect multi-frame QA stills before full render** — verify intro, page-turn (`25% / 50% / 75%`), late clip hold, and diacritics via rendered PNGs before running full MP4 render.

## Workflow

### Phase 1 — Content, Theme & Layout Selection
1. Parse the user's vocabulary/lesson into `data/lesson.json` (`lessonTitle`, `subtitle`, `layout`, `theme`, `items[]` with `id`, `term`, `breakdown`, `explanation`, `exampleEn`, `exampleVi`, `nuanceTag`, and per-page `palette`). If any item is incomplete, fill it cleanly and mark `"autoCompleted": true`.
2. Choose **1 cohesive topic theme** from [THEMES.md](THEMES.md) (or synthesize custom tokens) — set `deskStyle`, `coverColor`, `railColor`, and `backdropVariant` (`"botanical" | "skyline" | "studio-desk" | "ocean-wave" | "pastel-sky" | "night-cosmos" | "warm-cafe"`).
3. Choose **1 spread layout** from [LAYOUTS.md](LAYOUTS.md) (`"diorama-left-cards-right"`, `"center-stage-pop"`, `"cards-left-diorama-right"`, or `"dual-compare-spread"`) that best fits the vocabulary type.

### Phase 2 — HyperFrames Paper-Cutout Dioramas (`760×480`, 5s)
1. Copy [templates/paper-cutout.css](templates/paper-cutout.css) and local `gsap.min.js` into `hyperframes-scenes/`.
2. Author one HTML+SVG+GSAP diorama per item (`compositions/item-<id>.html`) matching the chosen `theme` colors (white die-cut `#FFF8EB` sticker outline + ink border + layered paper floor).
3. Render sequentially with [scripts/render_hyperframes.mjs](scripts/render_hyperframes.mjs) (`--fps 30 --low-memory-mode`) into `remotion-video/public/clips/`.

### Phase 3 — Voiceover, SFX & Timing
1. Run `python scripts/generate_audio.py --lesson data/lesson.json --audio-dir remotion-video/public/audio --timing-out remotion-video/src/data/timing.json`.
2. Generates bilingual Edge TTS (`en-GB-OliverNeural` / `vi-VN-NamMinhNeural`, with automatic per-part reading-pause fallback if throttled), procedural SFX (`sfx-page-flip.mp3`, `sfx-popup.mp3`, `sfx-ding.mp3`), and soft loopable `bgm.mp3`.

### Phase 4 — Remotion 2.5D Book Assembly
1. Scaffold with `npx create-video@latest --yes --blank --no-tailwind remotion-video` and add `@remotion/media` + `@remotion/google-fonts` (`Baloo2` + `Nunito` with `subsets: ["vietnamese", "latin"]` or target language).
2. Copy the theme-ready components from `templates/remotion-components/` (`BookShell.tsx`, `BookPageSpread.tsx`, `BookPageTurn.tsx`, `PaperCard.tsx`, `WoodDeskBackdrop.tsx`) and wire the selected layout from [LAYOUTS.md](LAYOUTS.md).
3. Run `npx tsc --noEmit`.

### Phase 5 — Filmstrip QA & Final Render
1. Render 5–6 stills (`intro`, `turn-25%`, `turn-50%`, `turn-75%`, `late-clip-hold`, `outro`) via `npx remotion still` and inspect them visually for font diacritics, zero clipping, clean spine seams, and crisp HyperFrames freeze.
2. Render final MP4: `npx remotion render LessonPopUpBook ../out/lesson-popup-book.mp4 --codec=h264 --crf=18 --concurrency=2`.
3. Verify streams and duration with `ffprobe`.
