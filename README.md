# ചോറും മീനും — Chorum Meenum

A cinematic, scroll-driven site for a traditional Kerala seafood restaurant.
Built with React (Vite), Tailwind CSS, Framer Motion, Lenis (smooth scroll),
and Swiper (reviews carousel).

## Run it

```bash
npm install
npm run dev
```

`npm run build` produces a production bundle in `dist/`.

## How the hero works

`src/sections/Hero.jsx` is a 600vh scroll "track" with a `sticky` 100vh
viewport inside it (`src/components/SadyaLeaf.jsx` renders what's inside).
Framer Motion's `useScroll` reads how far the user has scrolled through the
track (0 → 1); `useTransform` maps that progress onto every beat:

- **Page load** — the heading (ചോറും മീനും), subheading, and both buttons
  are visible immediately, centered at the top, and stay in place for the
  whole sequence. The backdrop is a warm, neutral-dark cinematic ambience
  (deliberately *not* green — see `BananaLeafBackdrop.jsx`) with soft light
  rays, smoke, and drifting spice particles.
- **0% – 5%** — a single horizontal banana leaf sits empty, with a raindrop
  shimmer.
- **5% – 86%** — 15 sadya items land on the leaf in the exact grouped order
  from the brief (see `src/data/sadya.js`): top row of bowls (payasam,
  sambar, rasam, curd, avial) → right-side items (thoran, pineapple
  pachadi) → center-top small items (upperi, achar) → left-side items
  (manga achar, inji curry, meen achar) → bottom corners (pappadam, meen
  curry) → rice, last, in the center. Each item drops in and settles with a
  soft overshoot "bounce" (three scroll-driven keyframes — drop, slight
  overshoot, settle) and a brief spice-sprinkle flourish right as it lands.
  All of this lives in `src/components/MealItemSprite.jsx`.
- **86% – 93%** — once rice (the last dish) has landed, the whole spread
  gets a slight camera zoom-in.
- **95% – 100%** — the entire hero fades upward and the sticky viewport
  releases into the rest of the page.

No scroll-jacking or wheel-event hijacking is used — the pin-then-release
feel comes entirely from the tall-track + `position: sticky` pattern, which
stays trackpad/touch friendly and accessible.

A note on the optional ambient sound mentioned in the brief: it isn't wired
up. Autoplaying audio is blocked by most browsers until the user interacts
with the page, and unmuted ambience on load is generally poor UX for a
restaurant site. If you'd like it, the cleanest approach is a small
muted-by-default toggle button that starts a looped ambience track on click.

## Placeholder imagery

Every photo is a generated placeholder JPG in `src/assets/images/`, clearly
named for what it should become:

- `hero-banana-leaf.jpg` — the hero's horizontal, rain-dewed banana leaf
- `payasam.jpg`, `sambar.jpg`, `rasam.jpg`, `curd.jpg`, `avial.jpg`,
  `thoran.jpg`, `pineapple-pachadi.jpg`, `upperi.jpg`, `achar.jpg`,
  `manga-achar.jpg`, `inji-curry.jpg`, `meen-achar.jpg`, `pappadam.jpg`,
  `meen-curry.jpg`, `rice.jpg` — the 15 sadya items that land on the leaf in
  the hero, in that order
- `dish-kalanji-fry.jpg` through `dish-meen-moilee.jpg` — the Special Meals
  grid cards (7 dishes)
- `gallery-1.jpg` … `gallery-6.jpg` — the masonry gallery
- `customer-1.jpg` … `customer-4.jpg` — review avatars
- `banana-leaf-texture.jpg` — the subtle texture layer behind dish cards and
  the Contact section

Swap each file in place (same filename) with real photography and everything
picks it up automatically — no code changes needed. For the hero items
specifically, photos shot from directly above the leaf, cropped tight to
each bowl/dish, will read best against the banana leaf background.

## Content language

All copy is in Malayalam per the brief, with WhatsApp/Call Now left in
Latin script as is conventional. Update `RESTAURANT_PHONE` and
`RESTAURANT_WHATSAPP` in `src/sections/Contact.jsx`, and the map query in
the same file, with the real restaurant's details.

## Folder structure

```
src/
  assets/images/  placeholder photography (see above)
  components/     Navbar, MagneticButton, SectionHeading, BananaLeafBackdrop,
                  SadyaLeaf, MealItemSprite, KeralaPattern, ParticleField
  sections/       Hero, SpecialMeals, WhyChooseUs, Gallery, Reviews, Contact, Footer
  hooks/          useLenis (smooth scroll)
  data/           sadya.js, dishes.js, reviews.js, gallery.js
  index.css       Tailwind layers + Kerala theme base treatments
```

## Notes

- `KeralaPattern.jsx` is a small tileable SVG motif (kolam dots + a simple
  paisley curve) used as a subtle background layer — currently applied to
  the Contact section per the brief's "banana leaf with subtle pattern"
  note. It's cheap to reuse elsewhere (e.g. the footer) if you want more of
  it.
- Respects `prefers-reduced-motion` by collapsing animation/transition
  durations globally.
- The Contact form sends its contents to WhatsApp via a `wa.me` link (no
  backend needed); the WhatsApp/Call buttons are plain `tel:`/`wa.me` links.
- Fonts: Noto Serif Malayalam for headings, Noto Sans Malayalam for body —
  both support full Malayalam script rendering.
