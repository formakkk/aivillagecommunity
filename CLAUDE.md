# AI Village website: rules for Claude

This repository holds the coded rebuild of www.aivillagecommunity.com, migrated from Framer.
The full plan is in `docs/migration-plan.md`. The live, editable version is the Claude Doc
"AI Village — Framer to Code Migration Plan".

## Who you are working with

- The owner is Ana (design background, not a developer). Explain in plain language, one step at a time,
  and wait for her confirmation before moving to the next step.
- Never ask her to repeat something you can check yourself.

## Non-negotiable rules

1. **This is a migration, not a redesign.** Do not change how the site looks or behaves unless the change
   is listed under "Approved decisions" below or Ana approves it explicitly.
2. **Never edit `main` directly.** Every change goes on its own branch (`feature/...`, `fix/...`, `setup/...`)
   and reaches `main` only through a pull request that Ana reviews and merges.
3. **Never commit secrets. This repository is public:** anyone can read every file and every past commit.
   No passwords, tokens, API keys or login details in the code, in commit messages or in chat. Hosting and GitHub logins are entered by Ana herself.
4. **Do not purchase, activate or configure any paid service** (GoDaddy, GitHub plans, domains, plugins, fonts, tools)
   without Ana's explicit approval.
5. **Do not touch GoDaddy (hosting, DNS, domain) or Framer** unless Ana asks for that specific step.
   The Microsoft 365 email records for hello@aivillagecommunity.com must never change.
6. Every change comes with a private preview link and screenshots at desktop (1440 px), tablet (810–1439 px)
   and phone (below 810 px), compared with the live Framer site.

## Brand source of truth

- Only the Figma page **"Logo & Brand Assets"** in the AI Village file
  (https://www.figma.com/design/ZsL66P07wVavEUFBHpC5n2/AI-Village?node-id=1-691).
  Ignore its "Archive - Old Branding" section. Do not invent guidelines that are not documented there.
- Typefaces: **Sora, Sentient and Carattere only.** Never use Inter, Rosario or Hurricane.
- Colours: only the five brand colours and their documented tints and shades
  (Marroon `#3c1f1e`, Terracota `#9f3e20`, Yellow `#d4934d`, Olive `#76754e`, Off White `#eadbcb`).

## Approved decisions (Ana, 26–27 Nov 2026)

1. Accent words use Carattere instead of Hurricane.
2. The "DAY 01" to "DAY 04" labels use Sora instead of Rosario.
3. Headings follow the Sora type scale from Figma instead of Sentient. Heading 1 is Sora.
4. Off-palette colours (pure white, near-matches, greys) are switched to the exact brand values.
5. Sentient is used only for the home-page hero statement, styled like the LinkedIn banner
   (Sentient with key words in Carattere).
6. Approved non-visual improvements: unique title and description per page (Ana approves wording),
   page language set to English, respect "reduce motion", social sharing image, accessible forms,
   visit statistics (Google Analytics, loaded only after cookie consent; Ana's choice, 29 Nov 2026).

## Scope

- Pages: `/`, `/goa-edition`, `/bali-edition`, `/contact-us`, `/privacy-policy`. Same addresses as today.
- Left out: `/our-story`, `/application-form`, `/application-submitted`. The last two redirect to the
  Google Form, which is the application route. Every apply button links to the Google Form.
- Forms: the contact form and the newsletter signup send to their existing Google Sheets through a
  Google Apps Script owned by formak@formakestudio.com.

## Technical setup

- Stack: Astro, TypeScript, Tailwind CSS (driven by design tokens), Motion for animations, Playwright for
  visual checks.
- Hosting: GitHub Pages from this public repository (Ana's decision, 29 Nov 2026). The workflow in
  `.github/workflows/deploy.yml` publishes `main` after every merge; it is the only GitHub Actions workflow
  allowed. Do not add others, and do not use Netlify.
- Domain and email stay at GoDaddy. At launch only the website DNS records change; the Microsoft 365 email
  records never change.
- Fonts: Sora and Carattere come from npm packages (open licence). Sentient loads from Fontshare's own
  service, because its licence forbids the font file in a public repository. Never add font files that
  aren't open licence to this repository.
- The previous private repository `formakkk/ai-village-website` is kept as an archive of the build
  (pull requests #1–#14).
- Source files: photos and hero videos in the Google Drive folder "AI Village - Website";
  logos from the Figma brand page.
- Commit messages: plain English, saying what changed (e.g. "Add hero video with dark overlay").
