# Tools and AI disclosure

## Built with

| Package | Purpose |
| --- | --- |
| React 19, TypeScript | Interface |
| Vite | Development server and build |
| Tailwind CSS 4 | Utility styles and design tokens |
| GSAP with ScrollTrigger, @gsap/react | Scroll scenes |
| Lenis | Wheel smoothing |
| lucide-react | Interface icons |
| Anybody, Instrument Sans (via Fontsource) | Typefaces, SIL Open Font License |

Browser features: Web Audio, MediaDevices, Web Speech API (optional), `<dialog>`.

Used during development only: Playwright and axe-core for checks, Python with Pillow and FFmpeg to prepare images and recordings.

## AI tools

**Claude Code (Anthropic, model Claude Opus 5.6)** was used extensively. Working from a written creative brief by the team, Anika Jain and Krish, it:

- researched the official site and the motion reference
- proposed the concept, visual direction and copy
- wrote the code, tests and this documentation
- drew the animated scenes in the top section as SVG code
- processed images and ran the browser checks

No AI runs inside the website. The matcher and the Speaker Lab use fixed rules written in plain code.

No image generator was used for this project. The animated scenes in the top section are vector drawings that Claude Code wrote as SVG code. Some programme images on InteractUp's current website, reused here, appear to be AI-generated or stock.
