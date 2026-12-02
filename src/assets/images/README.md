# Image assets

Professional photography has not yet been supplied. The site currently uses
art-directed placeholder compositions (`PhotoPlaceholder.astro`) that are
clearly labeled and easy to swap.

## Shot list needed before launch

| Slot | Page / section | Suggested format |
| --- | --- | --- |
| Hero photo — Southern home with architectural asphalt shingles | Homepage hero (`src/components/sections/Hero.astro`) | 2400×1350 landscape |
| Southern home exterior | Homepage intro (`Intro.astro`) | 1600×1280 |
| Rejuvenation treatment being applied | Roof Rejuvenation page | 1200×1500 portrait |
| Roof replacement in progress | Homepage services (`ServicesSplit.astro`) | 1600×900 |
| Macro photography — aged asphalt shingles | Homepage aging section (`RoofAging.astro`) | 1600×1200 |
| Roof at end of service life | Roof Replacement page | 1600×1200 |
| Tommy Alberson portrait | About page + homepage about section | 1200×1500 portrait |
| Company service vehicle | About page | 1600×900 |
| Real before/after project pairs | `BeforeAfterSection.astro` | matched pairs, same angle |

## How to swap in real photos

1. Place the image file in this folder.
2. Import it in the component: `import heroPhoto from '../../assets/images/hero.jpg';`
3. Replace the `<PhotoPlaceholder …/>` (or the hero background layer) with
   `<Image src={heroPhoto} alt="…" />` from `astro:assets` — Astro will
   generate optimized responsive WebP/AVIF output automatically.
4. Keep meaningful `alt` text describing the photo.

**Never** present stock or generated imagery as completed customer projects.
