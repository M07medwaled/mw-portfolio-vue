# Mohamed Waled — Portfolio (Vue + Bootstrap version)

Same black & gold luxury design as before, rebuilt with **Vue 3 (Options API)**,
**Bootstrap 5**, and plain **JavaScript** — no TypeScript, no Tailwind.

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Structure

```
src/
  components/     Navbar.vue, Footer.vue, ProjectCard.vue, SkillBar.vue,
                   SectionHeading.vue, RoleSwitcher.vue, GoldGlow.vue
  views/           Home.vue, FrontEnd.vue, PowerBI.vue
  data/            frontendData.js, powerbiData.js   <- edit your content here
  router/          index.js  (Vue Router: / , /frontend , /powerbi)
  directives/      reveal.js (simple scroll fade-in animation)
  assets/
    main.css       all the black & gold theme styling
```

## Editing content

- **Text, skills, projects, experience, education, certificates** — all live in
  `src/data/frontendData.js` and `src/data/powerbiData.js`. Change the values there,
  save, and the page updates automatically (no need to touch the `.vue` files).
- **Social links & CV button** — the `#` placeholders are in:
  - `src/components/Footer.vue`
  - the Contact section at the bottom of `src/views/FrontEnd.vue`
  - the Contact section at the bottom of `src/views/PowerBI.vue`
  Replace them with your real LinkedIn/GitHub URLs. For the CV button, put a PDF
  in the `public/` folder (e.g. `public/Mohamed-Waled-CV.pdf`) and point the link
  to `/Mohamed-Waled-CV.pdf`.
- **Project GitHub / Live Demo links** — inside each project object in
  `src/data/frontendData.js` / `powerbiData.js` (the `github` and `live` fields).

## Theme colors

Defined as CSS variables at the top of `src/assets/main.css`:

```css
--bg: #0B0B0B;            /* background */
--bg-secondary: #151515;  /* secondary background */
--gold: #D4AF37;          /* accent */
--ivory: #F5F5F5;         /* primary text */
--muted: #B0B0B0;         /* secondary text */
```

## Notes on the tech used

- **Vue 3 Options API** — every component uses `data()`, `methods`, `computed`,
  the same style you're already using in your shopping-app project.
- **Bootstrap 5** — grid (`row`/`col-*`), utility classes (`d-flex`, `gap-3`...),
  and Bootstrap Icons (`bi bi-*`) for all icons.
- **No Tailwind, no TypeScript** — custom CSS classes (like `.card-luxury`,
  `.btn-gold`, `.gold-text`) are defined once in `assets/main.css` and reused
  across components, so you're not fighting a new utility framework.
- **Animations** — a small custom `v-reveal` directive (in `src/directives/reveal.js`)
  fades sections in as you scroll, using the browser's built-in
  `IntersectionObserver` — no external animation library needed.
