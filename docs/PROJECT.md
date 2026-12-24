# Project documentation

## Concept

InteractUp helps people go from nervous to confident. The redesign makes that visible.

- **It opens on "Speak up".** The loader is a speech bubble that types and says "Hi.", then the first word arrives. UP stays still while the verb, colour and scene change: Speak, Skill, Show, Start, Link, then Interact. Each verb owns a colour and a group of initiatives, and both carry through the page.
- **Then it says what InteractUp is.** A speech bubble opens into a full auditorium with InteractUp's own line, and folds back to explain the community in three beats.
- **Type behaves like a voice.** Anybody is a variable font whose letters run from very narrow to very wide. Headings arrive quiet and get louder. In the Speaker Lab the visitor's own microphone controls the width.
- **The speech bubble is the only shape.** It comes from InteractUp's logo and gives the loader, buttons, photos, slider handles, filters and form fields their one-tailed corner.
- **Artwork from the logo.** InteractUp's logo is a pair of speech bubbles and a podium. Six original animated scenes are built from those parts: a voice at the podium, a bubble climbing steps, a checklist, an idea lighting up, a circle in conversation, and everyone together. Real initiatives pop up beside them as speech bubbles, and each one opens that initiative.

## From the official site to this one

| Section on interactup.in | Here |
| --- | --- |
| Home hero | Speak up scene and auditorium scene |
| Our work promise | "What brings you here?", four doors |
| Impact figures | "Where nervous talkers become national leaders" |
| Everything under one roof | Speech bubbles in the top section, initiative explorer |
| Live projects | Sideways strip of six tracks |
| Circle Matches | Find your circle |
| Speak Booth | Speaker Lab |
| Certificate streak ladder | Staircase demo, using the official rules |
| LinkedIn portfolio builder | "Tell people about it", an editable draft with plainer wording |
| Mind Nutrients, Startup Launch | Two rooms that meet every week |
| Immersion | Day-by-day plan, games, budget estimator, landmarks, stage formats and what follows |
| College chapters | Partner section and enquiry form |
| Event Gallery, competitions | Event archive and open contests |
| National Core Committee and benefits | Team grid, what volunteers receive, closing scene |
| Guide and FAQ | Volume slider and common questions |

## Audiences

| Audience | Where they are served |
| --- | --- |
| Students and young professionals | Top section, volume slider, "What brings you here?", explorer, Find your circle, Speaker Lab, streak ladder |
| Colleges | "What brings you here?", Immersion, Partner (colleges), enquiry form |
| Companies and brands | Live projects, Partner (companies), enquiry form |
| Professionals, founders, communities | "What brings you here?", Startup Launchpad, Mind Nutrients, community |

## Design system

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#101935` | Text, dark sections |
| Chalk | `#F6F8F4` | Base background |
| Emerald | `#006B4C` | Primary accent, from the green on the current site. Speak up. |
| Petal | `#FFB8CF` | Skill up, Find your circle |
| Tangerine | `#FF7340` | Show up, live projects |
| Marigold | `#FFB726` | Start up, main call to action on dark fields |
| Sky | `#A5DBF2` | Link up, committee |

Display type is Anybody (variable width and weight). Body type is Instrument Sans. Both are self-hosted.

## Motion

The reference, daddyyankee.com, informed the technique: chapters, colour-field changes, oversized type and layered scrolling. No layouts, colours, type or media were taken from it.

| Scene | What happens | Why |
| --- | --- | --- |
| Loader | Three dots fill as the app and fonts load, then say "Hi." | Someone is about to speak |
| Speak up | Verb, colour and an animated scene change as you scroll, and initiatives pop up as speech bubbles | Introduces the five groups of initiatives |
| The room | A bubble opens into a full auditorium, then folds back to explain InteractUp | Moves from one voice to a community |
| Live projects | Vertical scroll moves a strip sideways (wide screens only) | Six briefs side by side |
| Finale | The committee lines up with a gap for "You" | The invitation, made literal |

- Scrolling is never hijacked. Sticky positioning does the holding, Lenis only eases the wheel, and touch and keyboard are native.
- With `prefers-reduced-motion` the loader's dots stay still, the first two scenes are still screens, the strip is an ordinary scrolling row, and nothing animates on scroll.

## Features

- **Loader.** Its dots track real loading, with a short hold on the first visit so the bubble can be read. It is inline in the page, gives up after four seconds if something is stuck, clears itself if the script fails, and is skipped on repeat visits.
- **Volume slider.** Pick how loud you feel today and get a first round that fits, from Connect Circle to a national final.
- **Streak ladder.** Win or lose rounds and climb six ranks by the official rules. It is a demo and saves nothing.
- **Mind Nutrients hour.** An hour cut into six ten-minute turns, each with a topic named on the official page.
- **Immersion estimator.** Students and days at the published starting rate of ₹3,000 per student per day. It writes the proposal request for WhatsApp.
- **Find your circle.** Goals, activities, profile and rhythm are scored against tags on each initiative (`src/lib/match.ts`). Results say why they matched. A test proves all 13 initiatives can come first.
- **Speaker Lab.** A 30-second impromptu round. On the device it measures speaking time, pauses and longest pause, with room noise sampled during the countdown. An optional transcript adds pace and a rough filler count; it uses the browser's speech service and says so. If the microphone is refused or missing, the timer and tap counter still work. It never claims to judge quality.
- **Explorer.** All 13 initiatives, filtered by verb, with format, cost and a working link.
- **Enquiry form.** Writes a WhatsApp message to InteractUp's official number. Nothing is stored, and the visitor presses send.
- **Open contests.** Real entry links and closing dates, hidden automatically once they close.
- **LinkedIn draft.** Builds a short post around the visitor's own sentence from fixed templates.
- **Event archive.** 15 posters and two JAM recordings, in a keyboard-friendly viewer.

## Content decisions

Facts come from interactup.in, read on 24 December 2026.

- Only three figures are used: 6,000+ members, 45+ campuses and 13 initiatives.
- Left out: testimonials, the 98% confidence figure, connection counts and event attendance. They sit in the current site's default data with nothing to support them.
- Left out on purpose: the 20-year profit endowment and community fund in the committee charter, "peers online now", and dated news from May 2026.
- Costs are shown for each initiative. The current site says "100% free", but LinkedIn Personal Branding is ₹2,500.
- Speakers' employers are not presented as partners.
- Event posters are labelled as past events. Open contests were checked against Unstop on 24 December 2026. Each shows its closing date and leaves the list when it closes. The Great Debate is left out because its registration has closed, although the official site still lists it.
- The Blueprint Syndicate and startup pitch form asks for a Google sign-in. The page says so, and offers WhatsApp as a second route.
- Streak Arena, certificate checks and the full gallery stay on the official site and are linked.

## Development approach

1. **Research.** Read every view of interactup.in and its Immersion page, listed what each one offers, and tested each link. Watched the motion reference for technique only.
2. **Content first.** Copy, links, people, events and contests live in typed files under `src/data`, apart from the components, so the team can update them without touching layout.
3. **No backend.** The matcher, Speaker Lab, streak ladder, budget estimator and post writer all run in the browser. Enquiries open as WhatsApp messages. There is nothing to host, secure or pay for beyond a static site.
4. **One component per section.** Shared buttons, headings, photos and dialogs sit in `components/ui`. Rules with logic (matching, speech, streaks, post drafts, contest dates) are plain functions with unit tests.
5. **Motion as one system.** GSAP ScrollTrigger drives the scenes and CSS handles small responses. Sticky positioning does the holding, so normal scrolling is never taken over.
6. **Review rounds.** The first version opened on the core team. Feedback moved the team lower, added the loading screen and brought in more sections from the official site. A second round put "Speak up" on top. A third compared everything with the official site and the brief, and closed the gaps found. A fourth replaced the programme images in the top section with real posters from the Event Gallery. A fifth reduced the section headings across the page. A sixth returned the top section to its large type and people, and added the initiatives as speech bubbles. A seventh replaced the people, who looked artificial, with original artwork drawn from the logo.

## Checks

Run on 24 December 2026 in Chrome unless noted:

- Unit tests: 15 of 15 pass.
- Content audit: 85 items from the official site checked against this one, section by section.
- Browser checks: loader (including a stuck photo and a failed script), opening, navigation, deep links, slider, filters, matcher, streak ladder, estimator, form, viewer, mobile menu, Speaker Lab with a simulated microphone and with access refused.
- axe-core (WCAG 2 A and AA, best practice) at 1440 and 390 px: no violations. Automated checks do not cover everything.
- No sideways scrolling at 320, 390, 768, 1024 or 1920 px.
- Safari's engine (WebKit): renders and scrolls without script errors.
- Not tested: Firefox, physical phones, screen readers, live speech transcription with a real voice.

## Known limits

- The browser transcript works in Chrome, Edge and Safari, but not Firefox. The option is hidden where it is missing.
- The initiative illustrations further down come from the official site's own images. They appear to be AI-generated or stock, so the footer calls them illustrative. Real event photographs would be the best upgrade.
