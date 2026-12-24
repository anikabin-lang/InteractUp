<p align="center">
  <a href="https://interactup-speak-up.vercel.app">
    <img src="docs/media/banner.webp" width="100%" alt="The InteractUp home screen: SPEAK UP in very large white type on green, beside a podium, a microphone and speech bubbles that name InteractUp's initiatives." />
  </a>
</p>

<h1 align="center">InteractUp, reimagined</h1>

<p align="center">
  <b>InteractUp helps nervous people find their voice. So we gave its website one.</b><br />
  A redesign of <a href="https://interactup.in/">interactup.in</a> for the InteractUp NEXUS National Hackathon 2026, Round 1: Website Reimagination Challenge.
</p>

<p align="center">
  <a href="https://interactup-speak-up.vercel.app"><img src="docs/media/button-live.webp" height="50" alt="Open the live site" /></a>
  &nbsp;
  <a href="https://drive.google.com/file/d/19RbKP-uNn1mY3ohmaypTpfbpetbFLR--/view?usp=sharing"><img src="docs/media/button-film.webp" height="50" alt="Watch the film" /></a>
  &nbsp;
  <a href="docs/PROJECT.md"><img src="docs/media/button-docs.webp" height="50" alt="Read the full notes" /></a>
</p>

<p align="center">
  Designed and built by <b>Anika Jain</b> and <b>Krish</b>
</p>

<p align="center">
  <a href="#the-story">The story</a> ·
  <a href="#why-it-looks-and-moves-like-this">Design</a> ·
  <a href="#what-you-can-do-on-it">Features</a> ·
  <a href="#how-it-is-built">Engineering</a> ·
  <a href="#what-we-left-out-on-purpose">What we left out</a> ·
  <a href="#checks">Checks</a> ·
  <a href="#run-it-yourself">Run it</a>
</p>

---

## If you only have two minutes

| Do this | What to notice |
| --- | --- |
| **[Open the site](https://interactup-speak-up.vercel.app)** and scroll slowly | The verb, the colour and the scene all change. The word **UP** never moves. |
| **[Speak for thirty seconds](https://interactup-speak-up.vercel.app/#speaker-lab)** with your microphone on | The louder you are, the wider the clock gets. |
| **[Find your circle](https://interactup-speak-up.vercel.app/#find-your-circle)**: pick one goal and one activity | The right initiatives move closer to you, and the page says why. |

---

## The story

Most people are afraid of speaking in public. InteractUp exists to change that. It is a volunteer-run youth community where people practise in small, friendly groups until a full room feels normal.

That gave us one question.

<p align="center">
  <a href="https://drive.google.com/file/d/19RbKP-uNn1mY3ohmaypTpfbpetbFLR--/view?usp=sharing">
    <img src="docs/media/film.webp" width="85%" alt="A frame from our walkthrough film that asks: What if their website could speak up too? Select it to watch the film." />
  </a>
  <br />
  <sub>From our two-minute walkthrough film, narrated by Anika. Select the image to watch it.</sub>
</p>

InteractUp takes someone from **nervous to confident**. We decided that a visitor should be able to *see* that journey, and not only read about it. Every design decision comes from that one sentence.

```mermaid
flowchart LR
    A["InteractUp turns<br/>nervous into confident"] --> B{{"What if the website<br/>could speak up too?"}}
    B --> C["It says hello first"] --> C1["A loader that types,<br/>then says Hi."]
    B --> D["It gets louder"] --> D1["Letters that widen<br/>like a voice"]
    B --> E["It talks in bubbles"] --> E1["One shape, taken<br/>from the logo"]
    B --> F["It listens"] --> F1["A Speaker Lab that<br/>hears the visitor"]

    classDef ink fill:#101935,color:#F6F8F4,stroke:#101935
    classDef gold fill:#FFB726,color:#101935,stroke:#FFB726
    classDef green fill:#006B4C,color:#F6F8F4,stroke:#006B4C
    classDef pink fill:#FFB8CF,color:#101935,stroke:#FFB8CF
    class A ink
    class B gold
    class C,D,E,F green
    class C1,D1,E1,F1 pink
```

---

## Why it looks and moves like this

### UP never moves

<p align="center">
  <img src="docs/media/up-never-moves.webp" width="100%" alt="Animation of the top of the site. The verb changes from Speak to Skill, Show, Start, Link and Interact, each with its own colour and scene, while the word UP stays in exactly the same place." />
</p>

Look at the name: Interact**Up**. "Up" is the promise, so it is the one thing on the screen that stays still. Only the verb in front of it changes.

Those verbs also do a job. InteractUp runs **13 initiatives**, which is a lot to take in. Five verbs turn that list into something you can remember, and each verb keeps its colour all the way down the page.

<p align="center">
  <img src="docs/media/five-verbs.webp" width="100%" alt="Five coloured columns. Speak Up: Core Student Community, Fluency and Weekend Sessions, InspireTalk, Theatre Group. Skill Up: InteractUp Professionals, Mind Nutrients, LinkedIn Personal Branding. Show Up: Live Projects. Start Up: Blueprint Syndicate, Start-Up Group. Link Up: Connect Circle, InteractUp Social, InteractUp International." />
</p>

### Type behaves like a voice

The display typeface, **Anybody**, is a variable font that stretches from very narrow to very wide. We used that width as volume. Section headings arrive thin and quiet, then widen as they settle, like someone gaining confidence.

It works hardest on the volume slider. You choose how loud you feel today, and the site suggests a first round that fits:

| Feeling quiet | Feeling loud |
| --- | --- |
| <img src="docs/media/volume-quiet.webp" alt="The slider at Quiet. The words Just listening are thin and narrow, and the suggestion is Connect Circle." /> | <img src="docs/media/volume-loud.webp" alt="The slider at Loud. The words Grand finale are heavy and wide, and the suggestion is National speaking battles." /> |

### The speech bubble is the only shape

InteractUp's logo is a pair of speech bubbles and a podium, so we did not invent a new visual language. Buttons, photos, slider handles, filters and form fields all share the bubble's outline: three round corners and one tail. Point at a button and the tail swaps sides, like a reply. Even the still pictures on this page are cut to the same shape.

The six animated scenes come from the same parts. They are original vector drawings, not stock.

<p align="center">
  <img src="docs/media/logo-to-artwork.webp" width="85%" alt="InteractUp's logo on the left with its speech bubbles outlined. On the right, the podium, microphone and speech bubbles drawn from it." />
</p>

### A palette with a job for every colour

| Colour | Value | Where it leads | Contrast with its text |
| --- | --- | --- | --- |
| Emerald | `#006B4C` | **Speak up.** Taken from the green on the current site | 6.1 : 1 |
| Petal | `#FFB8CF` | **Skill up**, Find your circle | 10.7 : 1 |
| Tangerine | `#FF7340` | **Show up**, live projects | 6.4 : 1 |
| Marigold | `#FFB726` | **Start up**, main call to action on dark fields | 9.9 : 1 |
| Sky | `#A5DBF2` | **Link up**, committee | 11.6 : 1 |
| Ink and Chalk | `#101935` `#F6F8F4` | Text and base backgrounds | 16.2 : 1 |

WCAG AA asks for 4.5 : 1 for normal text. Every pair clears it.

### From one voice to a full room

<p align="center">
  <img src="docs/media/the-room.webp" width="100%" alt="A speaker, seen from behind, facing a full auditorium. The text reads: You don't have to be great to start. You have to start to be great." />
</p>

After "Speak up", a single speech bubble opens into a full auditorium carrying InteractUp's own line. Then it folds back to explain what InteractUp is, in three short beats. We wanted a visitor to move from one voice to a community in one gesture.

### The last row has a gap in it

<p align="center">
  <img src="docs/media/your-turn.webp" width="100%" alt="The closing scene. The words Your turn above a row of committee members, with a marigold bubble in the row that says You." />
</p>

The page ends with InteractUp's committee standing in a line, and an empty place among them. "There is a space in this row. Come and take it." The invitation is made literal.

---

## What you can do on it

Students, colleges, companies and founders want different things from the same site. So the page asks "What brings you here?" and opens four doors, each with its own next step.

```mermaid
flowchart TD
    S["Hi. Speak up.<br/>Five verbs"] --> R["The room<br/>What InteractUp is"] --> Q{"What brings<br/>you here?"}

    Q -->|Student| C["Find your circle"]
    Q -->|College| I["Delhi immersion<br/>and budget"]
    Q -->|Company| L["Live projects"]
    Q -->|Founder or professional| W["City meetups<br/>and startup pitches"]

    I --> P["Partner enquiry"]
    L --> P

    C --> X(["WhatsApp or form,<br/>then a person"])
    P --> X
    W --> X

    classDef green fill:#006B4C,color:#F6F8F4,stroke:#006B4C
    classDef ink fill:#101935,color:#F6F8F4,stroke:#101935
    classDef pink fill:#FFB8CF,color:#101935,stroke:#FFB8CF
    classDef gold fill:#FFB726,color:#101935,stroke:#FFB726
    classDef orange fill:#FF7340,color:#101935,stroke:#FF7340
    classDef sky fill:#A5DBF2,color:#101935,stroke:#A5DBF2
    class S,R green
    class Q,X ink
    class C pink
    class I,P gold
    class L orange
    class W sky
```

### Speaker Lab: the site listens

| Silence | Speech |
| --- | --- |
| <img src="docs/media/clock-quiet.webp" alt="The Speaker Lab countdown showing 30 in narrow digits." /> | <img src="docs/media/clock-loud.webp" alt="The same countdown showing 27, with the digits stretched to more than twice the width." /> |

<sub>Two moments from the same round, captured with recorded speech as the microphone input.</sub>

**Why we built it.** You cannot read your way past stage fear. You have to open your mouth. So the site gives you a topic and thirty seconds, and nobody is watching.

**How it works.** The width of the clock is the loudness of your voice, live. Afterwards you see your speaking time, your pauses and one practical suggestion.

```mermaid
flowchart LR
    T["Get a topic"] --> P{"Microphone<br/>allowed?"}
    P -->|Yes| N["3-second count-in<br/>samples room noise"]
    P -->|No| M["Timer and<br/>um counter only"]
    N --> K["30 seconds<br/>loudness read every 50 ms"]
    K --> W["Clock width<br/>follows the voice"]
    K --> A["Silences of 0.7 s or more<br/>count as pauses"]
    A --> R["Speaking time, pauses,<br/>one next step"]
    M --> R

    classDef gold fill:#FFB726,color:#101935,stroke:#FFB726
    classDef ink fill:#101935,color:#F6F8F4,stroke:#101935
    classDef pink fill:#FFB8CF,color:#101935,stroke:#FFB8CF
    class T,K,W gold
    class P,N,A ink
    class M,R pink
```

**What we decided about trust:**

- Audio is measured on the visitor's device. This site never records or uploads it.
- A transcript is optional and off by default, because the browser's speech service may send audio to its provider. The page says so before you switch it on.
- The bar for "speaking" comes from the noise in *your* room, so it adjusts to a loud hostel or a silent bedroom.
- It never claims to judge how good you were. For that, it sends you to real people.

Code: [`useSpeakerLab.ts`](src/hooks/useSpeakerLab.ts) and [`speech.ts`](src/lib/speech.ts)

### Find your circle: a recommendation you can question

<p align="center">
  <img src="docs/media/find-your-circle.webp" width="100%" alt="Find your circle. Get over stage fear, Make real friends and Small group talks are selected, and Connect Circle, Theatre Group and Fluency have moved close to a bubble marked You." />
</p>

**Why we built it.** Thirteen choices can be a lot, especially for someone who is already nervous. Here you say what you want, and the initiatives that suit you move in closer.

**How it works.** The scoring is short enough to read in full, and there is no AI in it:

| Your answer | Points |
| --- | --- |
| A goal the initiative is *mainly* for | 6 |
| Another goal it supports | 4 |
| Its main activity | 5 |
| Another activity it includes | 3 |
| A rhythm that fits | 2 |
| A profile it suits | 1.5, or 2.25 if it is the main one |

- Nothing you choose ever counts against you.
- Who you are and how often you are free can refine a match, but never create one. What you *want* always leads.
- Every result says which of your answers it matched, and what it costs.
- One test runs all **1,296** combinations of one goal, one activity, a profile and a rhythm, and proves that **every initiative can come first**. None of the 13 is a dead end.

Code: [`match.ts`](src/lib/match.ts) and [its tests](tests/match.test.ts)

### Streak ladder: losing costs you nothing

<p align="center">
  <img src="docs/media/streak-ladder.webp" width="100%" alt="A staircase from Bronze 2 up to Gold 1. A bubble marked You stands on Silver 1, and the message says: You keep Silver 1. Win the next round to pick up where you left off." />
</p>

InteractUp has a kind rule: if you lose a round, your streak pauses but your rank stays. That matters to someone who is scared of losing, and it is easier to believe once you have tried it. So we turned the rule into a staircase with a "Lose a round" button. It is a demo and saves nothing.

### And the rest of the page

| Part | What it does | Why it is there |
| --- | --- | --- |
| **Initiative explorer** | All 13, filtered by verb, with format, cost and a working link | You should know the price before you click. One programme is paid (₹2,500), and the page says so. |
| **Live projects** | Six kinds of brief on a strip that moves sideways as you scroll on wide screens | Companies can compare the work side by side |
| **Immersion estimator** | Students × days × the published starting rate of ₹3,000 | A college sees a starting budget straight away, not after a phone call |
| **Mind Nutrients hour** | A dial that cuts an hour into six ten-minute turns | The format is hard to describe and easy to show |
| **Partner enquiry** | Writes the WhatsApp message for you, and you press send | No account and no database. The visitor stays in control. |
| **LinkedIn draft** | Builds a short post around your own sentence | Your words stay yours. It uses fixed templates, not AI. |
| **Open contests** | Real entry links that disappear after their closing date | A dead link is worse than no link |
| **Event archive** | 15 posters and two recordings of real JAM rounds | Proof that this community exists |

<table>
  <tr>
    <td width="50%"><img src="docs/media/four-doors.webp" alt="The student door open on What brings you here, with doors for colleges, companies and professionals beside it." /></td>
    <td width="50%"><img src="docs/media/immersion.webp" alt="The Delhi immersion plan beside a budget estimator showing 2,40,000 rupees for 40 students over 2 days." /></td>
  </tr>
  <tr>
    <td align="center"><sub>Four doors for four kinds of visitor</sub></td>
    <td align="center"><sub>A day-by-day plan with a live budget</sub></td>
  </tr>
</table>

---

## How it is built

**React 19, TypeScript, Vite, Tailwind CSS 4, GSAP ScrollTrigger and Lenis.** There is no backend, API key or environment variable. A volunteer-run community should not have to host, secure or pay for anything beyond a static site.

```mermaid
flowchart LR
    D["<b>src/data</b><br/>Copy, links,<br/>people, events"]
    L["<b>src/lib</b><br/>Matching, speech,<br/>streaks, motion"]
    K["<b>src/hooks</b><br/>Microphone<br/>and timer"]
    S["<b>src/components</b><br/>One file for<br/>each section"]
    O["<b>Outside</b><br/>WhatsApp, forms,<br/>Unstop"]
    T["<b>tests</b><br/>15 unit tests"]

    D --> S
    D --> L
    L --> S
    L --> K
    K --> S
    S -->|visitor taps| O
    T -.-> L
    T -.-> D

    classDef green fill:#006B4C,color:#F6F8F4,stroke:#006B4C
    classDef pink fill:#FFB8CF,color:#101935,stroke:#FFB8CF
    classDef gold fill:#FFB726,color:#101935,stroke:#FFB726
    classDef ink fill:#101935,color:#F6F8F4,stroke:#101935
    classDef sky fill:#A5DBF2,color:#101935,stroke:#A5DBF2
    class D green
    class L,K gold
    class S pink
    class O ink
    class T sky
```

### Decisions, and what we gave up for them

| We chose | Because | The cost |
| --- | --- | --- |
| **No backend** | Nothing to maintain, and no visitor data to protect | Enquiries need WhatsApp |
| **Content apart from layout** | The InteractUp team can change a link or a contest without touching a component | One more place to look |
| **Fixed rules, not an AI model** | Results can be explained, tested and trusted | It cannot understand free text |
| **Sticky scenes, not scroll-jacking** | Touch, keyboard and scrollbar keep working as people expect. Lenis only eases the wheel. | Less control over the pace |
| **Self-hosted fonts** | The main effect depends on one typeface, so it cannot rely on another server | A little more to download |

### Details worth opening

- **Every verb fills the same space.** "Link" and "Interact" are very different lengths. [`fitText.ts`](src/lib/fitText.ts) measures each word and searches the font's width axis for the value that fills the line.
- **The loader tells the truth.** Its three dots track the app and the two fonts. It sits in [`index.html`](index.html), so it appears before any script. It gives up after four seconds if something is stuck, and clears itself if the script fails.
- **Your voice never re-renders React.** The Speaker Lab writes loudness to one CSS variable, `--level`, and the stylesheet does the stretching.
- **Phone toolbars do not make the type jump.** Mobile browsers hide their toolbars as you scroll, which changes the height of the screen. [`viewport.ts`](src/lib/viewport.ts) sizes the type from the height that stays the same.
- **Headings widen without moving the page.** [`VoiceHeading.tsx`](src/components/ui/VoiceHeading.tsx) locks each heading's final height before it animates.
- **Motion is optional.** With `prefers-reduced-motion`, the opening scenes become still screens and nothing animates on scroll.

<p align="center">
  <img src="docs/media/phones.webp" width="55%" alt="The top of the site on two phones: Speak up in green and Start up in marigold." />
</p>

---

## What we left out on purpose

A site about confidence has to be believable. We read every view of the official site and tested its links. If we could not support a claim, we did not repeat it.

- **Only three figures appear:** 6,000+ members, 45+ campuses and 13 initiatives, all as published by InteractUp.
- **Left out:** testimonials, a 98% confidence figure, connection counts and event attendance. We found nothing to support them.
- **"100% free" became real prices**, because one programme costs ₹2,500.
- **Speakers' employers are not shown as partners.** Giving a talk is not a partnership.
- **Past events are labelled as past events.**
- **Stock photographs are called illustrative**, on the page itself.

Facts were read from interactup.in on 24 December 2026. The [project notes](docs/PROJECT.md) show where each section of the official site went.

---

## Seven rounds of changing our minds

The first version opened on the core team. This is how it became "Speak up".

1. **Moved the team lower**, added the loading screen and brought in more of the official site.
2. **Put "Speak up" on top.** The idea finally came first.
3. **Compared everything** with the official site and the brief, and closed the gaps.
4. **Tried real event posters** in the top section.
5. **Reduced the section headings** across the page.
6. **Went back to very large type and people**, and added the initiatives as speech bubbles.
7. **Replaced the people**, who looked artificial, with artwork drawn from the logo.

---

## Checks

Run on 24 December 2026, in Chrome unless noted.

| Check | Result |
| --- | --- |
| Unit tests | 15 of 15 pass |
| TypeScript, strict mode | No errors |
| Production build | Passes. About 157 kB of JavaScript, gzipped |
| axe-core, WCAG 2.0 A and AA rules, at 390 and 1440 px | No violations |
| Sideways scrolling at 320, 390, 768, 1024, 1440 and 1920 px | None |
| "UP never moves" | Same position for all six verbs, to the pixel, at 1280 × 720 |
| Speaker Lab | Works with a simulated microphone, and with access refused |
| Safari's engine (WebKit) | Renders and scrolls without script errors |
| Official site audit | 85 items compared, section by section |

**Known limits**

- Not tested: Firefox, physical phones, screen readers, or live transcription with a real voice.
- The optional transcript is not available in Firefox, so the option is hidden there.
- axe-core's newer WCAG 2.1 rules flag one thing: the six numbers on the Mind Nutrients dial are missing from their spoken labels.
- Some initiative pictures come from the official site and appear to be AI-generated or stock. Real event photographs would be the best upgrade.

---

## Run it yourself

You need Node 22.18 or newer.

```bash
git clone https://github.com/anikabin-lang/InteractUp.git
```

```bash
cd InteractUp
```

```bash
npm install
```

```bash
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm test` | Unit tests for matching, speech, streaks, post drafts and contest dates |
| `npm run typecheck` | TypeScript, no output |
| `npm run build` | Type check, then production build into `dist/` |
| `npm run preview` | Serves the production build locally |

**To deploy,** import the repository into Vercel or Netlify with build command `npm run build` and output directory `dist`. The live site redeploys on every push to `main`. If the address changes, update `og:url` and `og:image` in `index.html`. The Speaker Lab microphone needs HTTPS, which both hosts provide.

<details>
<summary><b>Where things are, and how to edit them</b></summary>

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
docs/           Project documentation, credits and the images on this page
```

- **A link changed:** `src/data/links.ts`
- **New initiative:** add it to `src/data/initiatives.ts`. It joins the explorer and the matcher by itself. Then update the "13" in the copy and in `tests/match.test.ts`.
- **New committee:** `src/data/people.ts`, with cut-out portraits in `public/media/people/`
- **Top section:** verbs and copy in `src/data/ways.ts`, scenes in `src/components/sections/StageArt.tsx`
- **Colours and type:** `src/styles/tokens.css`

</details>

---

## Made by

**Anika Jain** and **Krish**, with **Claude Code** as our AI engineering partner.

Claude Code worked from our written creative brief. It researched the official site, proposed the concept, visual direction and copy, wrote the code and documentation, and drew the scenes as SVG code. We reviewed and redirected that work over the seven rounds above. No AI runs inside the website, and no image generator was used. The [full disclosure](docs/TOOLS_AND_AI.md) has the details.

The logo, portraits, posters, recordings and programme descriptions belong to InteractUp and the people shown. The larger scene photographs are from Unsplash. The [credits](docs/CREDITS.md) list every source. Our motion reference was daddyyankee.com, for technique only.

<p align="center">
  <br />
  <b>InteractUp has always told people to speak up.<br />Now their website does too.</b>
  <br /><br />
  <a href="https://interactup-speak-up.vercel.app"><img src="docs/media/button-live.webp" height="50" alt="Open the live site" /></a>
</p>
