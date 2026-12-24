# InteractUp, reimagined

A redesign of [interactup.in](https://interactup.in/) for the InteractUp NEXUS National Hackathon 2026, Round 1 (Website Reimagination Challenge).

A speech bubble types, says "Hi." and makes way for "Speak up". Five verbs (speak, skill, show, start and link up) organise all 13 initiatives, and a variable typeface widens as things get louder.

## Team

Designed and built by **Anika Jain** and **Krish**.

## Run it

You need Node 22.18 or newer.

```bash
npm install
```

```bash
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm test` | Unit tests for the matcher, speech analysis and streak ladder |
| `npm run typecheck` | TypeScript, no output |
| `npm run build` | Type check, then production build into `dist/` |
| `npm run preview` | Serves the production build locally |

There are no environment variables, API keys or backend.

## Deploy

The build is a static site. On Vercel or Netlify, import the repository and use:

- Build command: `npm run build`
- Output directory: `dist`

The live site is at https://interactup-speak-up.vercel.app and redeploys on every push to `main`. If the address changes, update `og:url` and `og:image` in `index.html`. The Speaker Lab microphone needs HTTPS, which both hosts provide.

## Where things are

```
src/
  data/         All copy, links, initiatives, people and events. Edit content here.
  components/
    ui/         Buttons, headings, photo, modal, icons
    layout/     Header, mobile menu, footer
    sections/   One file for each part of the page
  hooks/        useSpeakerLab: microphone, timer and round state
  lib/          Loader, matching, streak rules, speech analysis, text fitting, scroll and motion setup
  styles/       tokens.css (design tokens), then one file for each area
tests/          Unit tests
public/media/   Optimised images and recordings
docs/           Project documentation and credits
```

Common edits:

- **A link changed:** `src/data/links.ts`
- **New initiative:** add it to `src/data/initiatives.ts`. It joins the explorer and the matcher by itself. Then update the "13" in the copy and in `tests/match.test.ts`.
- **New committee:** `src/data/people.ts`, with cut-out portraits in `public/media/people/`
- **Top section:** verbs and copy in `src/data/ways.ts`, scenes in `src/components/sections/StageArt.tsx`
- **Colours and type:** `src/styles/tokens.css`

## Documentation

- [Project documentation](docs/PROJECT.md)
- [Tools and AI disclosure](docs/TOOLS_AND_AI.md)
- [Image and content credits](docs/CREDITS.md)
