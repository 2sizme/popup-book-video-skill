# Spread Layouts Guide (Topic-Adaptive Arrangement)

Instead of forcing every lesson into one rigid left-right grid, choose the **2.5D Pop-Up Spread Layout** in `data/lesson.json` (`"layout": "..."`) that matches how the vocabulary is best learned.

All 4 layouts live inside `BookShell` (`1662×812` spread viewport + `70px` fixed bottom progress rail) and support double-sided `BookPageTurn` transitions cleanly.

---

## 1. `diorama-left-cards-right` (Default for Idioms & Abstract Expressions)

- **Best for:** Idioms, proverbs, slang, expressions that have both a **literal image** and **figurative meaning**.
- **Arrangement:**
  - **Top full-width `PaperCard` (`maxWidth: 1320`):** `#ID` badge + Idiom title + nuance tag pill.
  - **Left page (`744×470`):** 2.5D unfolding HyperFrames metaphor diorama (`rotateX(-82° → 0°)`).
  - **Right page (flex column, 3 stacked cards):**
    1. *Bóc tách cụm từ* (term chips = literal meaning)
    2. *Ý nghĩa & Ngữ cảnh* (concise explanation)
    3. *Ví dụ thực tế* (bilingual example + `sfx-ding.mp3` cue)

---

## 2. `center-stage-pop` (Concrete Nouns, Single Words & Kids/Beginner Vocab)

- **Best for:** Standalone words, objects, animals, travel items, food, or tech terms where the **visual illustration is the hero**.
- **Arrangement:**
  - **Center-spine pop-up arch (`840×430`):** Diorama rises directly across the middle crease (`left: 411`), flanked symmetrically.
  - **Top compact header badge:** Word + `/IPA/` phonetic transcription + part-of-speech sticker (`noun` / `verb` / `adj`).
  - **Left & Right side sticker tags:** Synonyms / collocations floating as tilted die-cut tags.
  - **Bottom wide example ribbon (`maxWidth: 1360`):** 1 crisp bilingual example sentence right above the hills.

---

## 3. `cards-left-diorama-right` (Phrasal Verbs, Action Verbs & Processes)

- **Best for:** Phrasal verbs (`look up`, `carry out`), step-by-step verbs, or cause-and-effect actions.
- **Arrangement:**
  - **Left page (`39%` width):** Vertical stack with Big Word Header Card + Phrasal Breakdown (`verb` + `particle`) + Short Meaning & Usage Tip.
  - **Right page (`57%` width, tall `840×580` frame):** Vertical/tall HyperFrames action diorama showing the before → action → result sequence, with the example sentence anchored in a sticker banner at the bottom of the diorama.

---

## 4. `dual-compare-spread` (Antonyms, Confusing Pairs & Formal vs. Casual)

- **Best for:** Word pairs (`affect vs. effect`, `borrow vs. lend`), formal vs. informal phrasing, or dual-meaning idioms (like *"give sb the works"*).
- **Arrangement:**
  - **Top shared title banner:** Pair / contrast title.
  - **Left page:** Context A `PaperCard` + Mini Diorama A (or split HyperFrames clip left half) + Example A.
  - **Center spine badge:** `VS` or `↔` die-cut circular sticker anchored right over the book spine.
  - **Right page:** Context B `PaperCard` + Mini Diorama B + Example B.
