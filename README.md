# aivillagecommunity

The AI Village website (www.aivillagecommunity.com), rebuilt in code from the Framer site and published
with GitHub Pages. The plan is in `docs/migration-plan.md` and the rules for working on it are in `CLAUDE.md`.

The build history (pull requests #1–#14) is in the earlier private repository `formakkk/ai-village-website`,
kept as an archive. This repository started fresh because the Sentient font file couldn't be made public.

## What is where

| Folder | What it holds |
| --- | --- |
| `src/pages/` | One file per page: `/`, `/goa-edition`, `/bali-edition`, `/contact-us`, `/privacy-policy` |
| `src/components/` | Shared pieces: navbar, footer, logo, icons |
| `src/layouts/` | The frame every page shares (page title, description, navbar, footer) |
| `src/styles/global.css` | Design tokens: brand colours, typefaces, type scale, screen sizes |
| `src/data/site.ts` | Shared details: navigation links, apply form link, email, social links |
| `src/assets/`, `public/images/` | Logo (from Figma) and images |
| `scripts/` | Helpers for the preview link and screenshots |

## Commands (for whoever runs the code)

```
npm install            # first time only
npm run dev            # local version that updates as files change
npm run build          # builds the finished site into dist/
npm run preview:link   # makes the copy used for the private preview link
                       # (set SENTIENT_FONT to a private copy of the font so the preview shows Sentient)
npm run shots          # screenshots at desktop, tablet and phone sizes (needs "npx astro preview" running)
```
