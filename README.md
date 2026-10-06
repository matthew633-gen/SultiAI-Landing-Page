# SultiAI — Landing Page

The official landing page for **SultiAI**, an AI Language Companion for Context-Aware Communication that helps non-native speakers talk naturally and confidently in Cebuano, Hiligaynon, and Waray.

All copy, phrases, modules, situations, levels, and team details come straight from the original project repository: <https://github.com/Git-coder-err/SultiAI>. The Android APK is downloaded from Google Drive.

## What's on the page

- **Hero** with a recreation of the app's Voice Mode screen ("Hi! I'm SULTI") cycling through real dictionary phrases
- **Why SultiAI** — translator vs. context-aware flow and the learner journey
- **Features** — the eight features from the project README
- **How it works** — the Speak → Analyze → Understand → Recommend → Respond → Learn loop
- **Modules** — the 13 modules from the app's Learn tab
- **Scenario practice** — the 12 roleplay situations
- **Dialect explorer** — interactive Pronunciation Lab phrases for all three dialects
- **Character voices**, **XP levels & achievements**
- **AI technology** — conversation pipeline, acoustic pronunciation engine, stack, local/cloud modes
- **Download** — APK link, install steps, permissions
- **Team, roadmap, FAQ**

## Tech

- TanStack Start (React 19, Vite 7) deployed on Netlify
- Tailwind CSS 4, lucide-react icons
- Netlify Image CDN for the logo

## Run locally

```bash
pnpm install
netlify dev   # or: pnpm dev
```

## Updating content

Everything lives in `src/data/sultiai.ts`, with a comment above each block naming the source file in the SultiAI repo. Change the APK link in `LINKS.apk`.
