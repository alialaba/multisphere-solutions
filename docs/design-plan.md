# Multisphere Solutions — Phase 1 Design Plan

Status: draft for review · 27 Nov 2026

---

## 1. Reference study

I opened both sites in a browser at 1280px and 375px and checked their computed styles.

### olaprep.com
| What works | What I'll adapt | What I'll avoid |
|---|---|---|
| A big, confident hero with one clear call to action and very little else above the fold | One primary action in the hero ("Discuss a project"), with a quieter secondary link | Its sky photo background, the floating pill nav, and a word in the headline set in a different style (a tell named in the brief) |
| FAQ split: the heading and a "Still have questions?" contact box stay on the left while the questions run on the right | The same split for the Contact page and the Careers FAQ: a sticky left column with an accordion beside it | Section-wide scroll reveals that keep content hidden until you scroll (it renders blank with JS slow or off) |
| Hairline rule under section headings, generous vertical rhythm (~120px between sections) | Ruled section heads with fluid spacing | 01/02/03 process markers and arrows on every button |
| Footer: a short closing prompt plus two buttons | A closing band on navy with real contact details | Very tight negative letter-spacing on body text (−0.8px on 18px hurts readability) |

### researchenterprisesystems.org (RES)
| What works | What I'll adapt | What I'll avoid |
|---|---|---|
| A serif + sans pairing (Source Serif / IBM Plex) on a warm paper background, with navy text. It reads as institutional and trustworthy. This is the closest match to our audience | The same register: Newsreader + Public Sans on cool paper, navy text | Justified body copy (it leaves uneven gaps between words, especially on mobile) |
| Mission and vision side by side with thin coloured left rules, not boxed cards | Thin rules to separate content instead of cards; card treatment only for insight and project listings | Six identical icon cards on a navy band, all with the same radius and border |
| Plain, solid buttons with a 10px radius: a filled primary and an outlined secondary | Filled green primary, outlined navy secondary | A carousel hero. On mobile the slider pushes the h1 below the fold |
| Insights grid with type label + date + title: clear for a publishing organisation | Insight cards with type tag, date and title, filterable by type | A floating "Get in Touch" button plus a mobile bottom tab bar (too much chrome) |
| Rich footer: address, phone, hours, links | Same, plus a link to the sitemap | |

**Takeaway:** RES sets the tone (credible, research-led, serif). Olaprep shows the pacing (one bold hero, generous space, FAQ split). Neither has a signature visual. Our spheres diagram fills that gap.

---

## 2. Design principles

1. **One loud thing.** The spheres are the only expressive element. Everything else is set in quiet type, rules and white space.
2. **Typography carries hierarchy.** Size, weight and serif/sans contrast create the structure, not colour blocks, icons or badges.
3. **Rules before boxes.** Content is separated with hairlines and spacing. Cards appear only where the content is a collection of comparable items (insights, projects, roles, team).
4. **Evidence visible.** Dates, publication types, client sectors, project status and sources are shown plainly because this audience checks them.
5. **Equal services.** The five areas are peers. They are never numbered. Their order is fixed only for consistency, and layouts give them the same weight.
6. **Works without JS.** Every page is complete as static HTML. JS only adds the menu, the dropdown, the spheres' reveal and form handling.

---

## 3. Colour

### Scales (derived from the brand hexes, hue held constant)
| Step | Navy | Green |
|---|---|---|
| 50 | `#EEF2F7` | `#EEF8F2` |
| 100 | `#D9E1EC` | `#D6EDE0` ← mist |
| 200 | `#B3C2D6` | `#AFDAC2` |
| 300 | `#8299B8` | `#7FC19D` |
| 400 | `#6B819E` | `#4FA477` |
| 500 | `#3D5878` | `#2E8A5B` |
| 600 | `#1D3A60` | `#1E7A4C` ← brand green |
| 700 | `#12294A` | `#17633D` |
| 800 | `#0C2340` ← brand navy | `#124D30` |
| 900 | `#081830` | `#0D3823` |

Neutrals: white `#FFFFFF`, paper `#F3F6F5`, line `#D3DCE3`.

### Semantic tokens
| Token | Value | Use |
|---|---|---|
| `--color-text` | navy-800 | body and headings |
| `--color-text-muted` | navy-500 | metadata, captions |
| `--color-surface` | white | default page |
| `--color-surface-alt` | paper | alternating sections |
| `--color-surface-accent` | mist | approach section, the selected sphere |
| `--color-surface-inverse` | navy-800 | closing contact band, footer |
| `--color-text-inverse` / `-muted` | white / navy-200 | on navy |
| `--color-border` | line | decorative rules only |
| `--color-border-strong` | navy-400 | form inputs, outlined buttons (≥3:1) |
| `--color-action` / `-hover` | green-600 / green-700 | primary buttons, links |
| `--color-action-on-dark` | green-300 | links and accents on navy |
| `--color-focus` | green-600 on light; amber `#F2B33D` on navy | focus rings |
| `--color-success` / `warning` / `error` | `#17633D` / `#8A5A00` / `#B42318` | form states (always with icon + text, never colour alone) |

### Contrast checks (computed)
| Pair | Ratio | Result |
|---|---|---|
| navy text on white / paper | 15.8 / 14.5 | AAA |
| muted navy-500 on white / paper | 7.3 / 6.7 | AAA |
| green-600 link on white / paper | 5.3 / 4.9 | AA |
| **green-600 on mist** | **4.32** | **Fails.** On mist, text and links use green-700 |
| white on green-600 button / green-700 hover | 5.3 / 7.3 | AA / AAA |
| green-300 and navy-200 on navy | 7.5 / 8.7 | AAA |
| line `#D3DCE3` on white | 1.39 | Decorative only, never used to mark a control |
| input border navy-400 on white | 4.0 | Meets 3:1 for UI components |
| amber focus ring on navy | 8.5 | Pass |
| error / warning on white | 6.6 / 5.9 | AA |

Colour budget per screen: about 80% white/paper, 15% navy (text and one dark band), 5% green (actions and the spheres). Green is reserved for actions and the spheres, so it keeps its meaning.

---

## 4. Typography

- **Newsreader** (variable, `opsz` 6–72, weights 400–600) for headings, pull quotes and the large numbers on the Impact page. Use `font-optical-sizing: auto` so display sizes get the tighter, high-contrast cut and small headings stay sturdy. Use regular weight (400–500) at large sizes. Heavy serif display text looks dated.
- **Public Sans** (variable, 400–700) for body, UI, nav, buttons, forms and metadata.
- Both self-hosted via `@fontsource-variable/*`, latin subset only, `font-display: swap`, with the hero heading font preloaded.
- Fallbacks: `Newsreader, "Iowan Old Style", "Palatino Linotype", Georgia, serif` · `"Public Sans", system-ui, "Segoe UI", Roboto, sans-serif`. I'll add `size-adjust` metric overrides on the fallback faces to limit layout shift.

### Fluid scale (320 → 1440px viewport)
The ratio grows with the viewport: 1.2 at mobile to 1.3 at desktop. Base size is 17 → 19px.

| Token | Mobile → desktop | Use |
|---|---|---|
| `--step-xs` | 14 → 15px (fixed floor) | metadata, tags, captions |
| `--step-base` | 17 → 19px | body |
| `--step-md` | 20 → 25px | lede, h4 |
| `--step-lg` | 24 → 32px | h3 |
| `--step-xl` | 29 → 42px | h2 |
| `--step-2xl` | 35 → 54px | page h1 (inner pages) |
| `--step-3xl` | 42 → 70px | homepage h1 |

Each token is a single `clamp()` value, so there are no breakpoint jumps. Smaller steps have a fixed floor so they never get smaller on large screens.

Line height: 1.6 for body, 1.15–1.05 for headings (tighter as size grows), 1.3 for UI. Letter-spacing is normal for body, and −0.01 to −0.02em on display serif only. Prose measure is `max-width: 68ch`. Headings get `text-wrap: balance` and paragraphs get `text-wrap: pretty`. Body text is never justified.

No uppercase eyebrows. Where a page needs context above a heading (e.g. "Policy brief · March 2026"), it's set as sentence-case metadata at `--step-xs` in muted colour. Not every heading gets one.

---

## 5. Space, shape, depth, motion

- **Spacing:** fluid scale `--space-3xs` … `--space-3xl` (4px → 170px). Sections use `--space-2xl` (68→114px) and the hero uses `--space-3xl`. Paired tokens (`--space-s-l` etc.) let gaps grow faster than type on wide screens.
- **Containers:** narrow 42rem (prose), default 72rem, wide 88rem (hero, galleries). Gutters use `clamp(1rem, 5vw, 3rem)`.
- **Breakpoints** (for media queries only; components use container queries): 30em, 48em, 64em, 80em, 96em. These cover 480, 768, 1024, 1280 and 1536px.
- **Radius varies by hierarchy:** 2px for tags, 4px for inputs, 6px for buttons, 12px for media and cards, 24px for the large closing band, and a full circle for the spheres. Circles are the brand shape, so everything else stays nearly square.
- **Borders:** 1px rules for structure, 2px on inputs and outlined buttons, and a 3px focus outline with 2px offset.
- **Shadow:** only one, for things that float (dropdown, mobile menu). Cards use a border, not a shadow.
- **Motion:** a single orchestrated moment in the hero (§6), lasting about 1.1s. Everywhere else, only state transitions (150–200ms for colour/underline). No scroll-triggered reveals. All motion sits behind `prefers-reduced-motion: no-preference`.

---

## 6. Signature: the spheres

**Concept.** Five circles of equal size sit at the points of a pentagon. Each one overlaps its two neighbours and a smaller central circle, the shared core labelled *Knowledge*. The overlaps show the idea of the business: multidisciplinary work, built on shared expertise.

**Drawing.** Inline SVG, `viewBox="0 0 600 600"`.
- Each sphere: navy-800 stroke at 1.5px with a translucent mist fill (`mix-blend-mode: multiply`). Areas where circles overlap get darker on their own, so the intersections are visible without extra artwork.
- Core: solid navy disc with white serif text.
- Each sphere carries a short label in Public Sans: *Education*, *Research & Policy*, *Training*, *People & Organisations*, *Digital & Comms*.

**Interaction.**
- Each sphere is a real `<a href="/services/[slug]">` in the SVG, so it is keyboard-focusable, has an accessible name with the full service title, and a description through `aria-describedby`.
- **Hover/focus:** the sphere fills green-600 with a white label, its neighbours dim slightly, and the core text crossfades from "Knowledge" to that service's one-line description.
- **Tap:** goes straight to the service page. Touch has no hover, so there's no "tap once to reveal" trap. On coarse pointers, the five one-liners also appear as a plain list under the diagram.
- **No JS:** it still works. JS only syncs the core text. The hover fill is pure CSS (`:hover`, `:focus-visible`).

**Hero motion (the one moment).** The core appears first. Then the five spheres grow out from the centre to their positions, staggered 70ms each, with a slight ease-out overshoot. The labels fade in last. Total time is about 1.1s, and it runs once. With reduced motion, it renders in its final state.

**Echoes elsewhere (quiet, monochrome):**
- **Logo mark:** a 24px glyph of five rings around a dot, next to the wordmark. It also becomes the favicon.
- **Service detail pages:** a 160px version of the diagram in the sidebar, with the current service filled green ("you are here"). The other four link to their pages.
- **Section divider:** used at most once per page, before the closing band. It's a hairline with the 5-ring glyph at its centre.
- **Insights:** a 5-dot tag shows which service area each piece relates to.

---

## 7. Homepage wireframes

### Desktop (≥1024px)
```
┌──────────────────────────────────────────────────────────────────────┐
│ [◎] Multisphere Solutions   About▾ Services Projects Impact Insights │
│                             Media Careers           [ Contact us ]   │  sticky, white, 1px rule on scroll
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  H1 (serif, step-3xl, ~12 words max)          ╭───╮   ╭───╮          │
│  TODO: statement of what Multisphere          │Edu│╭─╮│Res│          │
│  does and for whom                            ╰─╭─┴┤K├┴─╮─╯          │  spheres ~560px
│                                            ╭──┤   ╰┬╯   ├──╮         │
│  Lede (step-md, muted, 2–3 lines)          │Dig│ ╭─┴─╮ │Trn│         │
│                                            ╰───╯ │HR │ ╰───╯         │
│  [ Discuss a project ]  Our services             ╰───╯               │
│                                                                      │
│  ─────────────────────────────────────────────────────────────────── │
│  Working with  Government · Education · NGOs · Development partners  │  plain text, no logo wall
│                · Business                                            │
├──────────────────────────────────────────────────────────────────────┤ paper
│  H2 Who we are                  │  Short company statement (2 paras) │
│                                 │  Read our company profile (link)   │
│  ── CREST ─────────────────────────────────────────────────────────  │
│  C  Credibility    R  Responsibility   E  Excellence                 │  serif initials as an acrostic,
│  S  Sustainability T  Teamwork                                       │  one line each, no icons
├──────────────────────────────────────────────────────────────────────┤ white
│  H2 What we do                                                       │
│  ──────────────────────────────────────────────────────────────────  │
│  ◎ Educational Consultancy          one-line summary          View   │  ruled rows, not cards
│  ──────────────────────────────────────────────────────────────────  │  (◎ = mini sphere glyph,
│  ◎ Research, Data and Policy Support                          View   │   its own slot lit)
│  ── … five rows ────────────────────────────────────────────────── │
├──────────────────────────────────────────────────────────────────────┤ mist
│  H2 How we work                                                      │
│  Evidence-informed ………… definition │ Context-sensitive ……… definition│  2-col <dl>, no numbers
│  Collaborative ……………… definition   │ Impact-oriented ……… definition  │
│  Communication-driven ……… definition                                 │
├──────────────────────────────────────────────────────────────────────┤ white
│  H2 Selected projects                                  All projects  │
│  ┌───────────────────────┐ ┌──────────┐ ┌──────────┐                 │  1 large + 2 small,
│  │ image                 │ │ image    │ │ image    │                 │  status tag (Current /
│  │ Current · Client type │ │ …        │ │ …        │                 │  Completed)
│  │ H3 Title              │ │          │ │          │                 │
│  └───────────────────────┘ └──────────┘ └──────────┘                 │
├──────────────────────────────────────────────────────────────────────┤ paper
│  “Large serif pull quote from a client, 2–3 lines.”                  │  one testimonial,
│   — Name, Role, Organisation                                         │  not a carousel
├──────────────────────────────────────────────────────────────────────┤ white
│  H2 Latest insights                                    All insights  │
│  Policy brief · Mar 2026   Article · Feb 2026   Research · Jan 2026  │  3 cols, text-led,
│  H3 Title                  H3 Title             H3 Title             │  image optional
│  Summary line              Summary line         Summary line         │
│                ─────────────── ◎ ───────────────                     │  the one divider
├──────────────────────────────────────────────────────────────────────┤ navy, radius 24 inset
│  H2 Have a project in mind?            Email · Phone · Office address│
│  One sentence.  [ Contact us ]                                       │
├──────────────────────────────────────────────────────────────────────┤ navy footer
│ [◎] Multisphere   About   Services(5)   Insights   Contact           │
│ Tagline           links   links         links      address/socials   │
│ © 2026 Multisphere Solutions Ltd. · RC number TODO · Privacy        │
└──────────────────────────────────────────────────────────────────────┘
```

### Mobile (320–767px)
```
┌─────────────────────────┐
│ [◎] Multisphere    [≡]  │  44×44 menu button
├─────────────────────────┤
│ H1 (step-3xl → 42px)    │  h1 comes FIRST, above the fold
│ Lede                    │
│ [ Discuss a project  ]  │  full-width primary
│ Our services            │
│                         │
│     ╭──╮  ╭──╮          │  spheres at 100% width (max 360px)
│   ╭─┤  ╭─╮  ├─╮         │  labels stay visible
│   ╰─┤  ╰┬╯  ├─╯         │
│     ╰──╯╰──╯            │
│ • Educational … — line  │  one-liner list (coarse pointers)
│ • Research … — line     │
├─────────────────────────┤
│ Working with: sectors   │  wraps naturally
├─────────────────────────┤
│ Who we are + CREST      │  acrostic stacks to 1 column
├─────────────────────────┤
│ What we do: ruled rows  │  name + summary stack, whole row tappable
├─────────────────────────┤
│ How we work: single col │
│ Projects: 1 col         │
│ Quote · Insights · CTA  │
│ Footer: stacked link    │  no accordions; all links
│ lists                   │  visible
└─────────────────────────┘
```
Mobile menu is a full-height panel. "About" expands in place as a disclosure, not a hover dropdown. Focus is trapped while it's open, Escape closes it and returns focus to the button, and the page behind is made `inert`.

### Inner page template
Every inner page uses the same pattern. The page header is a breadcrumb, an h1 and an optional lede on paper, with a rule underneath. Then the content runs in the default container, and the page ends with the same closing band. Service detail pages use a sidebar layout (content + sticky mini-spheres and contact prompt). Insight detail pages use the narrow container for prose (68ch), with metadata and a related-service tag above.

---

## 8. Review against the brief, with revisions

I checked the first draft against the brief and changed these things that read as generic:

| First draft | Problem | Revised to |
|---|---|---|
| Services as five icon cards in a grid | Identical cards = AI tell; icons say nothing | Ruled list rows with the mini sphere glyph as the only marker |
| "WHO WE ARE" eyebrows over each section | Explicitly banned | Plain h2s. Sentence-case metadata appears only where there's real metadata (type, date) |
| Hero headline with "Sustainable *Impact*" in green | Single-word accent, banned | Single-colour headline. Colour lives in the spheres |
| Stats band "500+ trained, 50+ projects" | Invented numbers damage credibility | Removed from the homepage. The Impact page shows figures only once you supply them |
| Testimonial carousel | Hides content, motion everywhere | One static quote |
| Spheres need tap-to-reveal on mobile | Two-tap links confuse people | Tap navigates; the one-liners are shown as a list on touch screens |
| CREST as five numbered cards | Not a sequence | Acrostic with serif initials. The letters spell the word, so they aren't sequence markers |
| Approach as 01–05 steps | Not a sequence | Definition list |
| Logo wall of partners | We have no confirmed logos; fake logos are a risk | A text list of sectors until you confirm partners and permission to show them |
| Mist green section with green text | 4.32:1 fails AA | green-700 for any text or link on mist |

Brief coverage check: palette + scales + semantic + state ✔ · Newsreader/Public Sans via Fontsource ✔ · fluid modular clamp scale ✔ · <75ch ✔ · spheres as the one bold element + echoes ✔ · one motion moment + reduced motion ✔ · varied radius ✔ · AA verified ✔ · no 01/02/03 ✔ · 44px targets (buttons and nav links have a 44px min-height) ✔.

---

## 9. Build notes for later phases

- Astro (latest stable at scaffold time), `output: 'static'`, `@astrojs/sitemap`, `astro:assets` for images. Cloudflare Pages via static build (`dist/`). The SSR adapter is needed only if Keystatic runs in GitHub mode on the live site. I'll confirm the setup in Phase 5.
- Content collections use the Astro content layer (`glob` loaders) on `src/content/**`, so Keystatic can write the same files later.
- No client JS frameworks. There are three small scripts: header/menu, spheres core text, and contact form enhancement. Each one is loaded only on the pages that need it.
