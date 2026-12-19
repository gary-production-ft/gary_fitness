# Gary Fitness — Local Photography Asset Guide

Replace the Unsplash placeholder URLs in `src/data/site.ts` (marked `[REPLACE WITH REAL PHOTO]`) with your real gym photographs stored in `/public/images/`.

## Recommended Folder Structure

```
public/images/
  hero/          -> hero-main.jpg (1920x1080, 16:9 landscape, dark moody lighting)
  about/         -> philosophy.jpg (1200x1500, 4:5 portrait)
  programs/      -> strength.jpg, cardio.jpg, crossfit.jpg, pt.jpg, weight-loss.jpg, muscle-gain.jpg, yoga.jpg, nutrition.jpg (1200x800, 3:2)
  trainers/      -> gary.jpg, coach-2.jpg, coach-3.jpg, coach-4.jpg (900x1100, 4:5 portrait)
  gallery/       -> floor-01.jpg ... floor-06.jpg (1200x800, 3:2)
```

## Photography & Compression Guidelines
- **Lighting:** Low-key, directional rim light, dark backgrounds, minimal glare.
- **Format:** `.webp` or `.jpg` optimized under `250 KB` per image (`1920px` max width for hero, `1200px` max for cards).
- **Color Grade:** The site applies a subtle unified CSS dark-editorial grade (`contrast` + slight `desaturation`) automatically via `.gary-photo`.
