# AGENTS.md

Single-page marketing site for SultiAI (TanStack Start + Tailwind 4 on Netlify). No backend, no database.

## Structure

```
public/images/sulti-icon.png   App icon (served via /.netlify/images for <img>)
src/data/sultiai.ts            ALL page content — single source of truth
src/routes/__root.tsx          <head>: title, meta, fonts (DM Sans + Fraunces), favicon
src/routes/index.tsx           Assembles sections; scroll-reveal IntersectionObserver
src/components/Header.tsx      Fixed nav + mobile menu
src/components/Hero.tsx        Hero, Voice Mode phone preview, stats, tagline marquee
src/components/Sections.tsx    SectionHead, WhySultiAI, Features, HowItWorks, Modules, Situations
src/components/Interactive.tsx Dialects explorer, Voices, Progress (XP/levels/achievements)
src/components/More.tsx        Technology, DownloadSection, Team, Faq, Footer
src/styles.css                 Theme tokens (@theme), .btn, .glass, .orb, .reveal, animations
```

## Rules for this project

- **Content must be real.** Every fact comes from https://github.com/Git-coder-err/SultiAI (README.md, AUTHORS.md, app.json, src/utils/*, src/data/pronunciationPhrases.js, src/constants/*, ai-service/*). Don't invent stats, pricing, testimonials, or user counts. Each block in `src/data/sultiai.ts` cites its source file.
- The APK lives on Google Drive (`LINKS.apk`) because it's too large for the repo/site.
- Palette mirrors the app's `src/components/voice/palette.js` (navy `#07101F`, mint `#20D6C7`). Display font is Fraunces italic for accent words.
- Elements with `.reveal` start hidden and fade in when scrolled into view.
- `src/routeTree.gen.ts` is generated at build time.
