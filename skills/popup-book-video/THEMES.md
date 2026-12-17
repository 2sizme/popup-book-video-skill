# Theme-Adaptive Design System (Non-Desert Pop-Up Books)

Keep the signature **2.5D Pop-Up Book + White Die-Cut Paper Sticker** craft (`#FFFDF6` / `#FFF8EB` thick cutouts, soft layered cast shadows, subtle paper fiber grain), while **automatically adapting the book cover, desk surface, backdrop props, and page palettes to match the vocabulary topic**.

Never reuse desert sand, terracotta pyramids, or Ancient Egyptian motifs unless the lesson topic is explicitly Ancient Egypt or archaeology.

---

## Topic-to-Theme Presets

Pick the closest preset below—or synthesize a custom `theme` object using the same token structure—and write it into `data/lesson.json`.

| Topic Domain | Desk & Cover | `backdropVariant` | Page Sky & Hills Rotation (Sample Hexes) | Accent & Ink |
|---|---|---|---|---|
| **Business, Work & Office** | Slate-walnut desk (`#3A322D`), Navy-teal cloth cover (`#1F4E5F`) | `skyline` (cut-paper city towers, geometric clouds, potted plant) | Slate-mint (`#3F7A84` → `#A5C7C4`), Warm cream (`#E3B678` → `#F7E8C8`), Sage (`#5D9482` → `#EFE5C7`) | Accent `#C84A21` or `#1F4E5F`, Ink `#222930` |
| **Nature, Weather & Environment** | Birch wood desk (`#8E6C48`), Forest green linen (`#2F5D46`) | `botanical` (cut-paper monstera leaves, ferns, warm sun) | Meadow green (`#5E9C76` → `#E8F1D4`), Sky blue (`#5698B9` → `#E3F3F7`), Sunset blush (`#DF8A6B` → `#FCE7D8`) | Accent `#2F6B4F`, Ink `#233329` |
| **Travel, City & Culture** | Cork/oak travel desk (`#7A5638`), Passport indigo cover (`#2B3E63`) | `ocean-wave` (layered paper sea waves, bunting flags, compass sun) | Coastal teal (`#3E8999` → `#DCF0EF`), Apricot (`#E48A5A` → `#FCE8CE`), Lavender mist (`#7D77A8` → `#ECEAF6`) | Accent `#D15338`, Ink `#232B3B` |
| **Tech, Coding & Science** | Dark matte slate (`#232834`), Charcoal-violet cover (`#2D3250`) | `night-cosmos` (paper planets, crescent moon, dotted constellations, blueprint grid) | Midnight indigo (`#2C3A67` → `#B5C7E8`), Cyber teal (`#246A73` → `#C6ECE7`), Plum glow (`#58427C` → `#DFD3F2`) | Accent `#E06D3B` or `#2AA198`, Ink `#1E2433` |
| **Food, Cooking & Café** | Warm butcher-block (`#9C6B3F`), Berry-burgundy cover (`#7E2E3B`) | `warm-cafe` (striped awning top edge, steam curls, gingham hills) | Buttercream (`#E8A849` → `#FFF3D1`), Sage-herb (`#7A9E6B` → `#EEF3D8`), Berry cream (`#C96868` → `#FCE5E3`) | Accent `#A63446`, Ink `#3B201A` |
| **Daily Life, Emotions & Kids** | Soft pastel desk (`#6B5A6E`), Coral-rose linen (`#B8534E`) | `pastel-sky` (soft scalloped clouds, rainbow paper arc, rounded hills) | Periwinkle (`#6E85B7` → `#E8EEF9`), Peach (`#EE9972` → `#FDE8DC`), Mint (`#6FB39B` → `#E6F6EE`) | Accent `#C94C4C`, Ink `#2D2638` |
| **Academic, Study & Exam** | Mahogany library desk (`#4E2E1E`), Oxford green cover (`#234F3E`) | `studio-desk` (geometric triangles, ruler/bookmarks, soft paper sun) | Parchment (`#C99E5C` → `#FBF2DA`), Dusty blue (`#4D708A` → `#E4EDF3`), Olive (`#758958` → `#EEF2DC`) | Accent `#9B321B`, Ink `#2C1F16` |

---

## Required `theme` Schema in `data/lesson.json`

```json
{
  "theme": {
    "name": "nature-botanical",
    "deskTop": "#8E6C48",
    "deskMid": "#6D4F32",
    "deskBottom": "#422D1B",
    "coverTop": "#356B50",
    "coverBottom": "#214734",
    "coverShadow": "#153022",
    "railTop": "#DFC99B",
    "railBottom": "#C2A46D",
    "inkColor": "#233329",
    "pillActiveBg": "#2F6B4F",
    "pillPastBg": "#669E81",
    "backdropVariant": "botanical",
    "cardBg": "#FFFDF6"
  }
}
```

## Per-Item Palette Variety

Rotate `item.palette` (`skyTop`, `skyMid`, `skyBottom`, `hillBack`, `hillFront`, `accent`) across adjacent items (`1, 2, 3...`) using 3–4 harmonious variations within the chosen topic theme so every page turn reveals a fresh, distinct spread!
