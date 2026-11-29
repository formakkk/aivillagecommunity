# AI Village — Framer to Code Migration Plan

Copy of the Claude Doc "AI Village — Framer to Code Migration Plan" as of 27 Nov 2026, updated 29 Nov 2026 (hosting moved to GitHub Pages).
The Claude Doc is the live version; this copy is kept in the repository for reference.

## Summary

We rebuild www.aivillagecommunity.com as a coded site that looks and behaves the same as today's Framer site, hosted on GitHub Pages from the public repository `formakkk/aivillagecommunity`. This is a migration, not a redesign: no visual change ships without Ana's approval.

**In scope:** 5 pages (Home, Past Edition, Upcoming Edition, Contact Us, Privacy Policy), their content, design, animations, responsive behaviour, the contact and newsletter forms, and the domain switch.

**Out of scope:** the draft page `/our-story`, /application-form and /application-submitted (their old addresses redirect to the Google Form), Framer's site search index and its on-page editor (neither is used).

**Decisions made so far**

- Code lives in the GitHub account `formakkk`, a personal account on the GitHub Free plan (checked 27 Nov 2026). The team works through this single login; no separate collaborator accounts (Ana's decision, 27 Nov 2026).
- GitHub stays on the free plan with one shared login, formakkk.
- Hosting is on GitHub Pages, free, from the public repository `formakkk/aivillagecommunity` (Ana's decision, 29 Nov 2026). The domain and the Microsoft 365 email stay at GoDaddy; at launch only the website DNS records change.
- GitHub stays the source of truth: one GitHub Actions workflow publishes `main` after every merge. It's the only workflow allowed.
- The build history lives in the earlier private repository `formakkk/ai-village-website` (pull requests #1–#14), kept as an archive. The public repository starts fresh because the Sentient font licence doesn't allow the font file in a public repository; Sentient now loads from Fontshare's own service.
- Applications go through the existing Google Form, linked from every apply button. /application-form and /application-submitted are left out; their old addresses redirect to the Google Form.
- `/our-story` is left out.
- The domain being moved is www.aivillagecommunity.com.
- The Framer site stays live until the new site is approved and the domain is switched.
- Nothing is purchased or activated without Ana's approval.

## Audit findings

The live site has 7 static pages (5 are migrated) with no CMS, no custom code and one Google Sheets integration, which makes it a good fit for a lightweight coded site. Findings come from the live site and the Framer project "AI Village - Bali" (branch `main`), both inspected on 26 Nov 2026.

**Pages (addresses stay identical)**

| Address | Nav label | Notes |
| --- | --- | --- |
| `/` | Home | 13 sections: Navbar, Hero, Partners, The Why, Our Next Villages, Why Now, Quote 1, Speakers, Take away, Quote 2, Beyond the village, Join Bali Edition, Footer |
| `/goa-edition` | Past Edition | Photo-heavy recap of the Goa edition |
| `/bali-edition` | Upcoming Edition | Bali 25–28 Feb 2027 |
| `/contact-us` | Contact Us | Contact form |
| `/application-form` | Apply Now | Left out of the migration; the old address redirects to the Google Form |
| `/application-submitted` | none | Left out of the migration; the old address redirects to the Google Form |
| `/privacy-policy` | Footer link | Legal text |

**Design system**

- Brand source of truth: the Figma page "Logo & Brand Assets" (see Brand reference below). The "Brand Colours" frame in the Framer project is no longer the reference.
- Brand typefaces: Sora, Sentient and Carattere only. Inter, Rosario and Hurricane are not part of the system.
- Breakpoints: desktop 1440 px and up, tablet 810–1439 px, phone below 810 px.
- Base font size 16 px on the live site.

**Animations and interactions**

- Fixed, semi-transparent navigation bar with a blurred background
- Hero background video under a dark overlay
- Scroll-triggered fade-in reveals on most sections
- Destination cards appearing one after another
- Partner logos in a continuous scrolling strip (the "Ticker" component)
- Hover states on buttons and links

Exact durations, delays and easing are recorded per component during the build, from the Framer editor and the published site's code.

Sample read from Framer: the footer newsletter form fades in from 150 px below (opacity 0 to 1) when its section scrolls into view, using a spring (stiffness 100, damping 30, mass 4) after a 0.4 s delay, and plays once.

**Forms**

- Application form (left out of the migration): 12 required fields, two sets of commitment checkboxes and an edition choice. Sends to a Google Sheet through a Google account connected in Framer, with a fallback alert to a formak@ address. Redirects to `/application-submitted`. Framer "Basic" spam protection.
- Contact form and footer newsletter signup (checked 27 Nov 2026): both send to a Google Sheet through the same connected Google account, with Framer "Basic" spam protection. Neither redirects; the confirmation shows on the same page.
- A Google Form (forms.gle) is the application route and is kept as an external link (confirmed by Ana, 27 Nov 2026). Every apply button on the site opens it: "Apply Now" in the navigation, "Join Bali Edition" on Home, and the "Join The Bali Cohort" / "Apply Now" buttons in the Join sections. Ana removed the only button that led to /application-form; checked on the live site on 27 Nov 2026, no page links to /application-form any more.

**Settings and SEO**

- Published to www.aivillagecommunity.com (also sparkling-employee-911436.framer.app). Canonical address is the `www` version.
- No site-wide custom scripts, no redirects, no Google Analytics. The project does contain three code files used inside the design (Examples.tsx, Reset_Form.tsx, CircleExpandCard.tsx) and 22 of its own components, plus some from shared libraries; their behaviour is reproduced during the build.
- Page language not set in Framer (the live site reports `en-US`).
- All 7 pages share one title and one description.
- The "reduce motion" accessibility setting is off.

**GoDaddy account (checked 26 Nov 2026)**

| Product | Status | What it means for the migration |
| --- | --- | --- |
| Domain aivillagecommunity.com | Active, DNS managed at GoDaddy | We switch the site by editing DNS records here. Auto-renewal is off. |
| Microsoft 365 Email Essentials | Active for hello@aivillagecommunity.com | Its DNS records must stay untouched during the switch, or email stops. |
| Websites + Marketing (free) | Builder site at aivillagecommunity.godaddysites.com | Cannot host custom code. Not used. |
| Managed WordPress | Free trial offered, not active | WordPress-only. Not suitable. |
| Web Hosting (cPanel) | Not visible in the account checked | Not needed: the website is hosted on GitHub Pages (decision 29 Nov 2026). |

The domain's main records currently point to Framer (two A records: 31.43.160.6 and 31.43.161.6). The DNS zone holds 25 records in total.

**Source files (checked 27 Nov 2026)**

Originals are in the Google Drive folder "AI Village - Website", owned by formak@formakestudio.com. Logos come from the Figma brand page as vectors.

| Folder | Contents | Use in the rebuild |
| --- | --- | --- |
| Assets | Hero video in two versions (Web and Mobile, about 19 MB each) | Source for the hero; compressed for the web during the build |
| Assets | About 62 JPEG photos (many full-resolution, up to 23 MB) and 28 PNGs | Source for all site imagery; resized and compressed during the build |
| Assets | 5 SVG interface icons (menu, close, back and forward arrows) | Navigation and carousel controls |
| Assets | Privacy policy PDF | Reference for the Privacy Policy page text |
| Linked Docs | Sheets: "Contact Us Form \| Framer", "Newsletter Subscribers \| Framer", "Application Form \| Framer", "Application Form \| Old", "test doc"; a doc "Form"; a Google Form "Sample Project Contribution Form" | The contact and newsletter Sheets receive the rebuilt forms' submissions |

## Brand reference

The Figma page "Logo & Brand Assets" in the AI Village file is the only brand source of truth for the rebuild. Everything below is taken from that page as it stood on 26 Nov 2026; the "Archive - Old Branding" section on the same page is treated as superseded and not used.

**Logo**

| Version | What it is | Tones |
| --- | --- | --- |
| Primary | Logomark beside the "AI Village" wordmark, horizontal | "White" (light logo on a dark background) and "Black" (dark logo on a light background) |
| Logomark | The flower-like mark on its own | White and Black |
| Secondary | Logomark above the wordmark, stacked | White and Black |

- Ten "Logo Suite" boards show the same six logos in different colourways from the palette. The board linked as the reference uses Terracota `#9f3e20` with Off White `#eadbcb`.
- One board swaps the logomark tones and holds three unlabelled wide frames.
- A wide Primary logo banner (4587 × 1000) also sits on the page.
- The wordmark is outlined artwork; its typeface is not stated.

**Brand colours**

| Name in Figma | Base | Shades (darker) | Tints (lighter) |
| --- | --- | --- | --- |
| Marroon | `#3c1f1e` | `#301918` `#241312` `#180c0c` `#0c0606` | `#634c4b` `#8a7978` `#b1a5a5` `#d8d2d2` |
| Terracota | `#9f3e20` | `#7f321a` `#5f2513` `#40190d` `#200c06` | `#b2654d` `#c58b79` `#d9b2a6` `#ecd8d2` |
| Yellow | `#d4934d` | `#aa763e` `#7f582e` `#553b1f` `#2a1d0f` | `#dda971` `#e5be94` `#eed4b8` `#f6e9db` |
| Olive | `#76754e` | `#5e5e3e` `#47462f` `#2f2f1f` `#181710` | `#919171` `#adac95` `#c8c8b8` `#e4e3dc` |
| Off White | `#eadbcb` | `#bbafa2` `#8c837a` `#5e5851` `#2f2c29` | `#eee2d5` `#f2e9e0` `#f7f1ea` `#fbf8f5` |

**Typography** (brand typefaces: Sora, Sentient and Carattere only)

The "Brand Typefaces" section sets a scale with a 1.618 ratio, in points:

| Role | Typeface | Weight | Size | Note in Figma |
| --- | --- | --- | --- | --- |
| Eyebrow | Sora | Medium | 12 pt | "Same as body copy" |
| Heading 1 | Not shown | Not shown | 50 pt | "31pts\*1.618 = 50pts"; the sample text is empty |
| Heading 2 | Sora | SemiBold | 31 pt | "19pts\*1.618 = 31pts" |
| Subheading | Sora | Medium | 19 pt | "12pts\*1.618 = 19pts" |
| Body copy | Sora | Regular | 12 pt | "12pts (Base)" |
| Caption | Sora | Regular | 8 pt | "8pts (Adjusted)" |
| Accent | Carattere | Regular | 31 pt sample | "Not below heading 2" |

- **Sentient** does not appear in the Brand Typefaces section. On this page it is used only in the LinkedIn banners: the line "What you arrive with is a Question / What you leave with is Clarity & a Village to build with" is set in Sentient Regular, with "Question", "Clarity", "& a" and "Village" in Carattere.

**Design elements**

- **Icons:** four petal and flower shapes, shown in Off White on Terracota. Unnamed.
- **Pattern 1:** a repeating four-petal motif in Terracota on Off White.
- **Pattern 2:** the logomark outline repeated in Off White on Olive.
- **Wax seal ("AV Seal 1"):** terracotta wax pressed with the logomark.
- **LinkedIn banners (4200 × 700):** a photo under a terracotta overlay, the Sentient and Carattere headline, and the logomark in the top-right corner.
- **Photography:** one stock photo sits on the page, with no stated photography guidance.

## Live site vs brand reference

The live site's colours, logo and wax seal match the brand reference closely, but its typography does not. All 7 pages were checked on 26 Nov 2026 by reading the fonts and colours of every visible element.

**Inconsistencies**

| Area | Brand reference | Live site | Decision needed |
| --- | --- | --- | --- |
| Accent typeface | Carattere | Carattere is not used anywhere. Hurricane is used instead: "Bali Edition" on /bali-edition, 4 accents on /goa-edition (e.g. "Clearer paths"), "Until then, stay curious…" on /application-submitted | Swap Hurricane for Carattere in the rebuild? |
| Rosario | Not a brand typeface | "DAY 01" to "DAY 04" labels on /bali-edition | Which brand typeface replaces it? |
| Headings | Sora SemiBold (Heading 2), Sora Medium (Subheading); Heading 1 typeface not shown | Page headings are set in Sentient on every page | Keep Sentient headings as live, or follow the Sora scale? |
| Form fields | Sora for all text | /application-form inputs use the browser's default font in black on grey (that page is now left out; the contact form fields are checked during the build) | Restyle fields in Sora and palette colours? |
| White | Lightest brand colour is `#fbf8f5` | Pure white `#ffffff` used for several section backgrounds and for text on photos | Map white to `#fbf8f5` or keep it? |
| Near-matches | `#f6e9db`, `#9f3e20`, `#7f321a` | `#f5e8da` (navigation bar), `#9f3e21`, `#803119` (contact page) | Snap to the exact brand values (invisible change)? |
| Other off-palette colours | Not in the palette | `#717070`, `#999999` (application form), `#fff7ed`, `#d9d9d9` (Goa page text), `#fafafa` (Bali page background); black photo overlays at 48–74% | Map each to the nearest brand colour? |

**Approved by Ana on 26 Nov 2026** (these are deliberate visual changes from the live site):

1. Accent words use **Carattere** instead of Hurricane.
2. The "DAY 01" to "DAY 04" labels use **Sora** instead of Rosario.
3. Headings follow the **Sora** type scale from Figma instead of Sentient.
4. Off-palette colours, including pure white and the near-matches, are switched to the **exact brand values**.
5. Sentient is used only for the hero statement on the home page, styled like the LinkedIn banner (Sentient with key words in Carattere). Heading 1 is set in Sora. (Approved 26 Nov 2026.)

The "Inter" seen earlier comes only from Framer's own "Edit Content" button, which appears to signed-in editors; it is not part of the site.

**Consistent with the brand**

- Navigation and footer use the Primary logo (horizontal), in Terracota on the light bar and Off White on the dark footer.
- The footer shows the wax seal from the brand page.
- Most text and background colours are exact palette values, e.g. `#7f321a`, `#2f2c29`, `#f7f1ea`, `#b2654d`.
- Sora is used for body text, navigation and buttons.

**Missing from the brand page**

- [ ] Sentient's intended use (it appears only in the LinkedIn banner)
- [ ] Heading 1 typeface and sample (the specimen is empty)
- [ ] Colour usage rules: which colours are for backgrounds, text, buttons and links, and approved contrast pairs
- [ ] Logo clear space, minimum size and incorrect uses
- [ ] Line height and letter spacing for each text style
- [ ] How the point sizes translate to the website, including mobile sizes
- [ ] Names and usage guidance for the icons and patterns
- [ ] The wordmark's typeface, and labels for the ten logo colourway boards
- [ ] Favicon: the site uses three PNG files that have not been compared with the logomark yet

## Reuse vs rebuild

Content, brand and structure carry over unchanged; everything Framer generated (layout code, animations, form handling) is rebuilt.

| Item | Approach | How |
| --- | --- | --- |
| Text content | Reuse | Copied page by page from Framer |
| Photos, logos, hero video | Reuse | From the originals in the Google Drive folder "AI Village - Website"; logos from the Figma brand page |
| Colour palette | Reuse | Taken from the Figma brand page into design tokens |
| Fonts | Reuse | Sora, Sentient and Carattere only, self-hosted; Sentient licence checked on Fontshare |
| Page addresses | Reuse | Same addresses for the 5 migrated pages; /application-form and /application-submitted redirect to the Google Form, so no old link breaks |
| Breakpoints | Reuse | 1440 / 810 thresholds reproduced |
| Section structure | Reuse | One code component per Framer section, same names |
| Layouts and components | Rebuild | Framer has no code export |
| Animations and hover states | Rebuild | Matched to Framer's recorded timing values |
| Partner logo ticker | Rebuild | Lightweight CSS animation |
| Forms | Rebuild | New submission handler writing to the same Google Sheet |
| Framer search index, on-page editor | Drop | Not used by the site |
| `/our-story` draft | Drop | Ana's decision |

## Recommended tech stack

Astro with TypeScript, Tailwind CSS and Motion, hosted on GitHub Pages and tested with Playwright. Astro turns the site into plain files, which any standard hosting can serve, so no special server is needed.

| Layer | Choice | Why this fits AI Village |
| --- | --- | --- |
| Framework | Astro | Built for content sites. Pages ship as plain HTML with no JavaScript unless a component needs it, so they load faster than the Framer version. Simple file-per-page structure that Claude and the team can follow. |
| Language | TypeScript | Catches mistakes before they reach the live site. Invisible to non-developers. |
| Styling | Tailwind CSS, driven by design tokens | The brand colours, fonts, spacing and breakpoints are defined once as tokens and reused everywhere. |
| Animation | Motion (motion.dev) | Framer's own animation engine comes from the same team, so Framer's spring and easing values carry over almost one-to-one. |
| Ticker, hovers | Plain CSS | No library needed. |
| Forms | Google Apps Script attached to the Sheet | A small script inside the existing Sheet receives submissions. No server code, no extra service, no keys to store. |
| Hosting | GitHub Pages (free) | The site builds to plain files, which GitHub Pages serves over HTTPS on the custom domain. Soft limit of 100 GB of traffic a month. Domain and email stay at GoDaddy. |
| Publishing from GitHub | One GitHub Actions workflow | Each merge into `main` is built and published automatically. |
| Testing | Playwright | Screenshots of every page at desktop, tablet and phone sizes, compared with the Framer site and earlier versions. |

**Considered and not chosen**

- **GoDaddy Websites + Marketing:** a page builder; it cannot host our own code.
- **GoDaddy Managed WordPress:** built for WordPress sites only.
- **Next.js / React app:** designed for web apps with logins and live data. Unneeded weight here.

## Project structure and GitHub workflow

GitHub's `main` branch is the live website; all work happens on separate branches and reaches `main` only through a reviewed pull request.

**Folder structure**

```
ai-village-website/
  src/
    pages/          one file per page (index, goa-edition, bali-edition, ...)
    sections/       one component per Framer section (Hero, TheWhy, Speakers, ...)
    components/     shared pieces (Navbar, Footer, Ticker, Button, FormField)
    content/        page text kept apart from layout, so text edits never touch design
    styles/         design tokens (colours, fonts, spacing, breakpoints)
    lib/            animation helpers
  public/           images, video, fonts, favicon
  apps-script/      copy of the Google Sheet form script, for reference
  tests/            Playwright visual checks
  docs/             this plan, decisions log, how-to for the team
  CLAUDE.md         rules Claude follows in this repository
  .env.example      names of the secrets needed, never their values
```

**How a change reaches the live site**

1. Claude works in the "AI Village - Website" Claude project, connected to the repository. No local installs on Ana's Mac.
2. Each change gets its own branch, named after the change, for example `feature/hero-section` or `fix/footer-links`.
3. Claude builds and tests the change, then shares a private preview link and screenshots at desktop, tablet and phone sizes, next to the Framer site.
4. Claude saves the work with a plain message saying what changed ("Add hero video with dark overlay"), uploads the branch to GitHub and opens a pull request.
5. Ana reviews on github.com in the browser and merges into `main` only when it looks right.
6. GitHub publishes `main` automatically after each merge. If something goes wrong, the change is reverted on GitHub and published again.

**Safety rules**

- Nobody edits `main` directly. `formakkk` is on GitHub Free, where branch protection is not available for private repositories, so this is a team rule rather than something GitHub enforces.
- Hosting and GitHub logins are never shared in chat or stored in the code.
- Any hosting login needed later is entered by Ana herself; Claude never sees it.
- `CLAUDE.md` tells Claude: never change visuals without approval, always work on a branch, never commit secrets.
- The team signs in with the single formakkk login; its password and two-factor codes are kept out of the code and out of chat.

## Forms

Applications go through the existing Google Form, linked from every apply button, so nothing changes for applicants or for the team. The contact form and the newsletter signup keep sending to their Google Sheets.

**How the contact and newsletter forms work**

1. A visitor submits the form on the new site.
2. The page sends the answers to a small Google Apps Script attached to the form's Sheet.
3. The script checks the submission (required fields, spam checks) and adds a row to the Sheet.
4. The visitor sees a confirmation on the same page, as today.
5. If writing to the Sheet fails, the script emails the team, so no message is lost.

**Old application pages:** /application-form and /application-submitted are not rebuilt; their old addresses redirect to the Google Form.

**Why Apps Script**

- It runs inside Google, under the Sheet owner's account. Nothing to install or pay for.
- No robot accounts or secret keys: the Sheet owner authorises it once in Google's own screens.
- The Sheet owner sets it up with Claude's step-by-step help; Claude writes the script.

**Spam protection** (at least equal to Framer's "Basic")

- A hidden field that only bots fill in
- A minimum time on the page before a submission counts
- Checks in the script on field lengths and formats

**Cutover:** the Framer forms keep working until the domain switches, so there is no gap in submissions. A test contact message and newsletter signup are sent from a private preview link and checked in their Sheets before launch.

## Phases and gates

The work runs in six phases, and each ends at a check Ana signs off before the next one starts.

| Phase | Work | Gate to move on |
| --- | --- | --- |
| 0 · Finish setup | Connect this Claude project to the GitHub repository; Claude reads and edits files in the repository | Claude edits on a branch; preview link works |
| 1 · Foundations | Astro project, design tokens, fonts, breakpoints; navbar, footer and empty page shells | Tokens match the palette; page shells on a preview link |
| 2 · Pages | Sections rebuilt page by page, Home first; then Bali, Goa, Contact, Privacy | Ana approves each page on desktop, tablet and phone |
| 3 · Animations and forms | Fade-ins, logo ticker, hovers, hero video; contact and newsletter forms writing to their Google Sheets | Test messages reach Sheets; animations signed off |
| 4 · Quality checks | Screenshot comparison with the Framer site at 3 sizes; accessibility, SEO, speed, broken links | All checks pass; final sign-off from Ana |
| 5 · Launch | DNS pointed to GitHub Pages, email untouched; Framer stays published as a fallback | Live checks pass; unpublish Framer after 2 weeks |

Every phase happens on branches, previewed on private preview links, so the live Framer site is untouched until phase 5.

## Domain cutover without downtime

The domain and email stay at GoDaddy; only the website records change, so the Framer site stays online until that moment and remains a fallback for two weeks after. The exact values come from GitHub's GitHub Pages documentation at the time of the switch.

1. **Before the switch:** the site is set up on GitHub Pages and checked on a temporary address, with HTTPS covering both `www` and the bare domain. Save a copy of all 25 current DNS records.
2. **Leave email alone:** every Microsoft 365 record (MX, autodiscover, email, the verification and DKIM records) stays exactly as it is.
3. **Switch, at a quiet time:** replace the two Framer A records (31.43.160.6 and 31.43.161.6) and the `www` record with the GitHub Pages values. Keep `www` as the main address, as today.
4. **Check within the hour:** every page loads on the real domain over HTTPS, a test contact message and newsletter signup reach their Sheets, and an email to hello@aivillagecommunity.com still arrives.
5. **Keep Framer published for two weeks** on its `framer.app` address. Switching back means restoring the saved records.
6. **Then** unpublish the Framer site and review the Framer subscription.

Nothing changes for visitors: same addresses, same content, same forms, same email.

## Approved improvements

All six were approved by Ana on 27 Nov 2026; none changes how the site looks to a typical visitor.

- **Unique title and description per page.** Today all pages share one, so Google can't tell them apart. Claude drafts them; Ana approves the wording.
- **Page language set to English** in the page code, which helps screen readers and search engines.
- **Respect "reduce motion".** Visitors who have asked their device for less movement see the content without fade-ins. Everyone else sees the animations unchanged.
- **Social sharing image** (the preview card shown when the link is posted on LinkedIn or WhatsApp), using an existing photo.
- **Accessible forms:** clear error messages, labels read by screen readers, keyboard navigation.
- **Privacy-friendly visit statistics** (none exist today). Can be added at launch or shortly after.

## Risks and open questions

The biggest risks are losing form submissions and small visual drift; both are covered by testing before the domain switch.

| Risk | Mitigation |
| --- | --- |
| Email to hello@ stops during the switch | Only the website records change; all Microsoft 365 records are saved and left untouched; email tested right after |
| Domain expires (auto-renewal is off) | Ana decides whether to turn auto-renewal on in GoDaddy |
| Contact or newsletter submissions lost during the switch | Framer forms stay live until DNS changes; test submission checked in the Sheet before launch; email fallback if the Sheet write fails |
| Something private ends up in the public repository | Rule in `CLAUDE.md`; no secrets are needed anywhere; history checked before going public |
| Small visual differences from the Framer site | Playwright screenshot comparison at desktop, tablet and phone sizes; Ana signs off page by page |
| Animation timing feels different | Values read from the Framer editor; side-by-side review on private preview links |
| Lower image quality | Use original files rather than Framer's compressed copies |
| Font licence issue | Sentient loads from Fontshare's own service (its licence forbids the file in a public repository); Sora and Carattere are open licence |
| Someone edits the live branch by mistake | Pull-request-only rule, `CLAUDE.md` instructions, changes reverted on GitHub |
| Hosting login exposed | Ana enters hosting logins herself; never stored in the code or shared in chat |
| Shared GitHub login: GitHub's terms allow one person per login, and changes can't be traced to an individual | GitHub keeps the full history of every change; teammates can switch to their own accounts later at no cost if needed |

**Open questions**

- [x] Hosting: GitHub Pages from a public repository (Ana's decision, 29 Nov 2026); no GoDaddy hosting needed.
- [ ] Turn on auto-renewal for aivillagecommunity.com?
- [x] Original files: photos and hero video in Google Drive ("AI Village - Website"), logos in Figma (confirmed 27 Nov 2026).
- [x] Sheet owner: formak@formakestudio.com owns the contact and newsletter Sheets, so the Apps Script is set up from that account.
- [x] Contact form and newsletter destinations: both go to a Google Sheet (checked 27 Nov 2026).
- [x] Google Form (forms.gle): still in use; kept as an external link.
- [x] Apply buttons: all point to the Google Form (Ana's decision, 27 Nov 2026).
- [x] /application-form and /application-submitted: left out of the migration, old addresses redirect to the Google Form (Ana's decision, 27 Nov 2026).
- [x] GitHub plan: `formakkk` is a personal account on GitHub Free (checked 27 Nov 2026).
- [x] Team access: one shared formakkk login on GitHub Free (Ana's decision, 27 Nov 2026).
