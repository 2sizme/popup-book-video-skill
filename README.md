# Pop-Up Book Video Skill (2.5D Paper-Cutout)

An Agent Skill (for Antigravity, Codex, Claude Code, etc.) that turns any **vocabulary list, idioms, phrasal verbs, or short lesson** into a **2.5D Pop-Up Book / Paper-Cutout Diorama** educational video using **HyperFrames** (GSAP + SVG paper-cutout mini-dioramas) and **Remotion** (theme-adaptive open book shell, double-sided 3D page turns, bilingual cards, TTS voiceover, and SFX).

Unlike fixed-theme templates, this skill **adapts the color palette, backdrop props, and spread layout to match your vocabulary topic** (Business, Nature, Travel, Tech, Daily Life, Food, Academic, etc.) while preserving the tactile die-cut sticker & pop-up book aesthetic.

## Install

```bash
npx skills add 2sizme/popup-book-video-skill -g -y
```

Or copy `skills/popup-book-video` into `~/.agents/skills/popup-book-video` (or `~/.codex/skills/popup-book-video`).

## Prerequisites

- **Node.js 22+** and **npm**
- **FFmpeg & FFprobe** on `PATH`
- **Python 3.10+** with `edge-tts` (`pip install edge-tts`) for free bilingual TTS voiceover (falls back to timed reading pauses automatically if offline/throttled)
- **HyperFrames CLI** (`npx hyperframes`) and **Remotion** (`npx create-video`)

## Included Resources

- `skills/popup-book-video/SKILL.md` — End-to-end 5-phase workflow & hard rules
- `skills/popup-book-video/THEMES.md` — Topic-adaptive color palettes, book covers, desk surfaces, and non-desert SVG backdrop presets
- `skills/popup-book-video/LAYOUTS.md` — 4 distinct 2.5D pop-up spread layouts tailored to different vocabulary types
- `skills/popup-book-video/scripts/generate_audio.py` — Bilingual Edge TTS + procedural SFX (`page-flip`, `popup`, `ding`) + soft marimba BGM + `timing.json`
- `skills/popup-book-video/scripts/render_hyperframes.mjs` — Sequential HyperFrames linter/renderer (`--low-memory-mode`)
- `skills/popup-book-video/templates/` — Theme-aware `BookShell`, `BookPageSpread`, double-sided `BookPageTurn`, `PaperCard`, `WoodDeskBackdrop`, and `paper-cutout.css`
