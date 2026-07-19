# Nulux Site — Review Checklist

Generated after building the Team page, Gallery page, the site-wide
animation pass, wiring a real video into the homepage hero, integrating
13 real Nulux photos (pulled from Instagram) across Services, Gallery, and
a new homepage "Our Work" carousel, and adding a floating WhatsApp button.
Build (`npm run build`) and lint (`npm run lint`) both pass clean with no
errors or warnings. Browser-tested locally: header transparency/scroll,
page transitions, team card entrances, gallery masonry + lightbox
(open/close/prev/next/real-photo rendering), the services accordion with a
real hair photo, the hero video, the "Our Work" carousel (arrow-button
scroll confirmed working via direct scroll-position checks — smooth-scroll
animation itself couldn't be observed in this backgrounded automation tab,
a known Chromium behavior, not a site defect), and the floating WhatsApp
button (confirmed animating in and visually verified across pages) all
work as expected with no console errors.

**Framer Motion gotcha found and fixed this pass:** a `motion` component's
`initial`/`animate` mount transition silently stalls forever (opacity stuck
at its `initial` value, confirmed via direct computed-style + lifecycle
callback debugging) when rendered as a component that isn't a descendant of
`PageTransition`'s `AnimatePresence`-wrapped content — this affected both
the original `FloatingWhatsApp` placement (as a `layout.tsx`-level sibling)
and an isolated test placed the same way inside `Header`. The fix:
`FloatingWhatsApp` is now rendered from inside `PageTransition.tsx`,
nested alongside `{children}` inside the animated wrapper, where it
reliably completes its entrance animation. Keep any future persistent,
mount-animated UI (toasts, floating CTAs, etc.) in that same location
rather than adding it directly in `layout.tsx`.

---

## 1. Remaining `[UNSPLASH: ...]` placeholders

`/public/source-images/manual` now holds 13 real Nulux photos (pulled from
Instagram this pass) and is used as the primary source across the site.
**Nails and pedicure are the only categories with no real photo yet** —
those two entries stay tagged Unsplash stand-ins.

**Gallery (`src/lib/data/gallery.ts`) — 15 images, 13 real + 2 Unsplash:**

| id | source |
|---|---|
| salon-interior | real — `salon-interior-wide.jpg` |
| blowout-curl-finish | real — `hair-blowout-curl-finish.jpg` |
| blowout-styling-action | real — `hair-blowout-styling-action.jpg` |
| blonde-curls-detail | real — `hair-blonde-curls-detail.jpg` |
| nail-art | **UNSPLASH — swap for Nulux nails photo** |
| pedicure-petals | **UNSPLASH — swap for Nulux pedicure photo** |
| facial-treatment | real — `facial-treatment-session.jpg` |
| massage-hot-stone | real — `massage-hot-stone.jpg` |
| massage-back | real — `massage-back-treatment.jpg` |
| mens-haircut | real — `mens-haircut-side-profile.jpg` |
| color-green-fashion | real — `hair-color-green-fashion.jpg` |
| before-after-balayage | real — `hair-before-after-balayage.jpg` |
| before-after-transformation | real — `hair-before-after-transformation.jpg` |
| before-after-copper-wave | real — `hair-before-after-copper-wave.jpg` |
| skincare-before-after | real — `skincare-before-after-closeup.jpg` |

**Services (`src/lib/data/services.ts`):**

| category | source |
|---|---|
| Hair | real — `hair-blowout-curl-finish.jpg` |
| Nails | **UNSPLASH — swap for Nulux nails photo** |
| Pedicure | **UNSPLASH — swap for Nulux pedicure photo** |

**Action:** the two nail/pedicure gaps are the only remaining Unsplash
placeholders site-wide. Once real nail/pedicure shots are available, drop
them in `/public/source-images/manual`, update those `src` paths, and
delete the `isPlaceholder` / `placeholderTag` fields.

**Two source photos were deliberately excluded from this batch** (of the 15
originally supplied): one before/after with a baked-in "25% off" promo
label (stale/dated for permanent site use — ask if you want it included
anyway), and one photo of a staff member with Mike Tyson at a promotional
event (unrelated to services, third-party celebrity likeness — flagging in
case that was meant for a different purpose, e.g. a press/news page).

---

## 2. `[PHOTO NEEDED: ...]` / `[NEED BIO: ...]` tags

**Team (`src/lib/data/team.ts`) — all 4 members still need real headshots:**

- `[PHOTO NEEDED: Kelsey]`
- `[PHOTO NEEDED: Helena]`
- `[PHOTO NEEDED: Ann]`
- `[PHOTO NEEDED: Anita]`

None of the 13 real photos from this pass are usable here — they're all
work/result shots (salon interior, styling in progress, before/afters),
not posed portraits of an identified stylist, so swapping one in would
misrepresent it as "a photo of Kelsey/Helena/Ann/Anita" without
confirmation. Left as honest placeholders.

**Bio still missing:**

- `[NEED BIO: Anita]` — reviews confirm she's a longtime stylist known for
  high-fashion expertise, warmth, and punctuality, but no bio copy was
  available. Card currently shows name + role ("Stylist") only.

**Action:** get individual headshots + Anita's bio copy directly from Nulux.

---

## 3. Broken links, missing alt text, console warnings

- **Internal links:** every `href` in `Header`, `Footer`, and `Hero`
  (`/`, `/services`, `/team`, `/gallery`, `/contact`) resolves to an
  existing route. The new `Follow @nuluxspa` link
  (`https://www.instagram.com/nuluxspa/`) opens in a new tab with
  `rel="noopener noreferrer"`. No broken links found.
- **Alt text:** every `<Image>` / `<img>` in the codebase has a real,
  descriptive `alt` — verified in `Hero.tsx`, `ServiceAccordion.tsx`,
  `GalleryGrid.tsx`, `Lightbox.tsx`, and the new `OurWork.tsx`. None missing.
- **Console warnings:** none observed on `/`, `/services`, `/team`,
  `/gallery`, or `/contact` in a local browser pass.
- **Build/lint:** `npm run build` and `npm run lint` both clean.

**One remaining gap:**

- `favicon.ico` is still the default Next.js icon, not a Nulux mark.

**Dev note:** running `npm run build` while `npm run dev` is still running
corrupts the shared `.next` cache and serves a broken, unstyled page (404s
on CSS/JS chunks) until the dev server is restarted with a fresh `.next`.
Hit this twice this session — always stop `dev` before `build`, or use
separate checkouts.

---

## What shipped this pass

- **Real Nulux photography** — 13 photos pulled from Instagram, converted
  to optimized JPEGs, and dropped into `/public/source-images/manual`.
  Wired into the Services "Hair" category, 13 of 15 Gallery slots, and a
  new homepage carousel.
- **"Our Work" homepage section** (`/`) — new section below the hero with
  a horizontally scrollable photo carousel (`OurWork.tsx`, CSS scroll-snap
  + arrow buttons, `whileInView` staggered entrances) and a
  `Follow @nuluxspa` button linking to Instagram.
- **Team page** (`/team`) — editorial alternating-image cards for Kelsey,
  Helena, Ann, and Anita, staggered `whileInView` entrances.
- **Gallery page** (`/gallery`) — 15-image masonry grid + custom
  framer-motion lightbox (scale/fade, click-outside, Esc, prev/next arrows
  and keyboard nav, body-scroll lock).
- **Header** — fixed, transparent-over-hero on `/`, fades to a solid
  blurred bar after 50px of scroll on every page.
- **Page transitions** — ~300ms fade between routes via a client-side
  `PageTransition` wrapper.
- **Animation polish** — `whileInView` stagger added to Services and
  Contact intros and the Footer; subtle hover states (scale/underline-grow)
  added to Header, Hero, Footer, and the services accordion.
- **Hero video** (`/`) — real Nulux salon footage (`hero-nulux.mp4`) plays
  full-bleed behind the headline, with an `ffmpeg`-extracted poster frame
  and a top vignette layered in for header-text legibility.
- **Floating WhatsApp button** — persistent bottom-right button on every
  page (`FloatingWhatsApp.tsx`), links to `https://wa.me/923390762724`,
  fades/scales in on load and scales up slightly on hover.
