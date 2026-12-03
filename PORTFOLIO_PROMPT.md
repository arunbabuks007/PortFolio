# Master prompt — 3D, fully animated developer portfolio

Copy everything inside the box into an AI coding tool (Claude Code, Cursor, etc.).
Replace the `<<…>>` parts with your own facts. Keep the rules — they are what make the result feel premium instead of templated.

---

```
ROLE
You are a senior creative front-end engineer who builds award-level (Awwwards / FWA quality)
portfolio sites. You care equally about visual craft, motion design, performance, accessibility
and security. You write production code, not demos.

GOAL
Build a single-page portfolio for <<NAME>>, <<ROLE>> at <<COMPANY>>. When a recruiter or
hiring manager opens it, the first 3 seconds must feel cinematic and expensive, and within
30 seconds they must understand: who I am, what I've shipped, what stack I use, and how to
contact me. Every visual effect must serve that story — no effect for its own sake.

STACK (use exactly this)
- React 19 + Vite
- three + @react-three/fiber + @react-three/drei for the 3D hero (lazy-loaded chunk)
- framer-motion for all UI motion (variants, whileInView, useScroll, useTransform, useSpring, layoutId)
- lenis for inertia smooth scrolling
- Self-hosted fonts via @fontsource (no Google Fonts CDN): a display grotesk, a clean sans, a mono
- react-icons
- Plain CSS with custom properties (no UI kit, no Bootstrap)

CONTENT SOURCE
All text comes from one data file (profile, experience, projects, skills, services, education).
Never hard-code facts inside components. Never invent metrics, employers or projects.

ART DIRECTION
- Near-black canvas (#05060a), one signature gradient (mint → violet → pink) used sparingly:
  name, accents, progress bars, hover borders. Everything else neutral.
- Big confident type: display headings 70–150px, tight letter-spacing (-0.04em),
  mono "kicker" labels like `01 — ABOUT ME`.
- Depth everywhere: glass panels (backdrop blur), 1px hairline borders that light up with the
  gradient on hover, subtle film grain overlay, perspective grid floor in the hero.
- Generous whitespace, 1200px container, 8px spacing rhythm.

SECTIONS + REQUIRED MOTION
1. Preloader — name letters rise in, gradient progress bar + 000→100 counter, exits with a
   clip-path wipe. ≤1.8s. Skipped entirely for prefers-reduced-motion.
2. Custom cursor (fine pointers only) — dot + lagging ring; ring grows/inverts over links;
   hidden until the first pointer move. Magnetic buttons that drift toward the cursor.
3. Floating glass nav pill — active-section highlight that slides between links (layoutId),
   top scroll-progress bar, mobile burger menu, résumé button.
4. Hero — WebGL scene that tells my story (for me: a "live data core" = liquid distorted
   sphere + wireframe shell + 3 orbit rings carrying glowing packets + additive particle field).
   Scene follows the pointer, camera dollies back as you scroll, render loop pauses when the
   hero is off-screen, falls back to a CSS aurora when WebGL is unavailable.
   Name: per-letter 3D rise (rotateX -90° → 0), second line in gradient. Rotating role ticker,
   two CTAs, social icons, animated count-up stats, bouncing scroll cue. Content parallaxes
   and fades as you scroll.
5. Tech marquee — two infinite rows (solid + outlined), opposite directions, slight skew.
6. About — portrait in a 3D tilt card with pointer-tracked glare and a holographic sheen,
   dashed orbit ring behind, "Open to opportunities" live badge, fact tiles.
7. Experience — vertical timeline whose line draws itself with scroll progress; nodes pop in
   with a spring; cards tilt; bullet points stagger in.
8. Projects — on desktop, a pinned section that scrolls HORIZONTALLY while the user scrolls
   down (sticky + translateX from scroll progress) with a progress bar; on mobile a normal grid.
   Each card: gradient cover, image/monogram that scales in 3D on hover, status pill,
   tech chips, live + store links.
9. Skills — a 3D rotating tag sphere (Fibonacci-distributed, depth-scaled and depth-faded,
   steered by the cursor, paused off-screen) + a bento grid of skill groups.
10. Services — full-width rows with a gradient wipe on hover, title slides, arrow rotates.
    Education cards below.
11. Contact — one-click copy email (icon morphs to a check), working form (web3forms),
    honeypot field, client-side flood guard, clear success/error states.
12. Footer — giant outlined name that fills on hover, back-to-top.

TEXT REVEAL RULE (important bug to avoid)
Split headings into words inside overflow:hidden masks. Put `whileInView` on the PARENT
heading and drive the words with variants. Never put whileInView on the hidden child itself —
it is clipped by its mask, so IntersectionObserver never sees it and the title stays invisible.

IMAGE PROTECTION
- Render portraits and project images on <canvas> (no <img> to save), with a faint watermark.
- Transparent guard layer over every image; block contextmenu + dragstart on media;
  -webkit-touch-callout:none; user-select:none.
- Block Ctrl/⌘+S, Ctrl+P, Ctrl+U; print stylesheet hides the page.
- Be honest in comments: screenshots and phone cameras can't be blocked; this stops casual saving.

SECURITY (Netlify `public/_headers`)
Strict CSP (self-only scripts, no inline scripts, connect/form-action allow only the form API),
frame-ancestors 'none', X-Frame-Options DENY, nosniff, strict Referrer-Policy,
Permissions-Policy denying camera/mic/geo/payment, COOP same-origin, HSTS, immutable caching
for hashed assets. No third-party CDNs. External links use rel="noopener noreferrer".

PERFORMANCE BUDGET
- 3D scene is its own lazy chunk; first paint never waits for WebGL.
- dpr capped at 1.75, frameloop paused when off-screen, instanced meshes for repeated objects.
- Only transform/opacity animations; will-change only on moving layers.
- Lighthouse ≥ 90 performance on desktop, no layout shift from fonts.

ACCESSIBILITY
Semantic landmarks, one h1, skip link, visible focus rings, aria-labels on icon buttons,
aria-hidden on decorative 3D/cursor/marquee. prefers-reduced-motion: no preloader, no smooth
scroll, no tilt/cursor, reveals appear instantly, 3D stays static.

RESPONSIVE
Breakpoints at 980px and 760px. Mobile: burger nav, stacked grids, dimmed 3D background,
horizontal project scroll becomes a vertical grid. Test at 390×844 and 1440×900.

DELIVERABLE + DEFINITION OF DONE
- Clean file structure: hooks, fx (reveal/tilt/magnetic/countup/scramble), protection,
  hero scene, sections, one stylesheet with design tokens.
- `npm run build` passes with zero errors and zero console errors in the browser.
- Screenshot every section on desktop and mobile and fix anything clipped, invisible,
  overlapping or misaligned before calling it done.
```

---

## Tips for using it
- Give the AI your real data file first, then this prompt.
- Ask for one section at a time if the tool loses context; paste the "TEXT REVEAL RULE" every time.
- After it builds, ask: "Screenshot every section at 1440×900 and 390×844 and fix what looks wrong."
