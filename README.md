
# raymundo.dev

Personal website for **Matthew Riley Chun Raymundo**, built around an interactive, flippable business-card stack over a custom single-pass WebGL Bayer dither backdrop.

Live at **[raymundo.dev](https://raymundo.dev)** (hosted on Vercel).

## Features

- **Interactive Card Deck**: Drag/swipe cards, click or press `Space` to flip between front and back faces, and navigate with `←` / `→` arrow keys.
- **Dock & Deep Linking**: Floating dock with section jump shortcuts (`Home`, `Experience`, `Projects`, `Skills`), hover tooltips, deck counter, and URL hash sync (`#experience`, `#projects`, `#skills`).
- **Optimized Media & Lazy Loading**: WebP gallery assets, compressed H.264 video loop, deferred back-face mounting, and dynamically imported image/video lightbox.
- **Lightweight WebGL Backdrop**: Zero-dependency single-pass GLSL shader combining 3-octave FBM noise waves with an 8×8 Bayer dither matrix; automatically pauses when the tab is hidden or reduced motion is enabled.
- **Accessibility & SEO**: `prefers-reduced-motion` support, touch-device tilt guard, focus isolation (`inert`) on hidden card faces, OpenGraph/Twitter metadata, JSON-LD `Person` schema, and generated `robots.txt` / `sitemap.xml`.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Animation**: Tailwind CSS v4, Motion (`motion/react`), `react-parallax-tilt`
- **Graphics & Media**: Raw WebGL GLSL shader, `yet-another-react-lightbox`, `react-icons`
- **Hosting & Telemetry**: Vercel, `@vercel/analytics`, `@vercel/speed-insights`

## Project Structure

```text
app/
├── layout.tsx          # Fonts, SEO metadata, JSON-LD, Vercel Analytics
├── page.tsx            # Entry page
├── robots.ts           # Generated /robots.txt
└── sitemap.ts          # Generated /sitemap.xml
components/
├── HomeContent.tsx     # Deck state, URL hash sync, layout frame
├── DockNavigation.tsx  # Floating dock, tooltips, deck counter
├── DitherBackground.tsx
├── stack/              # CardStack, FlippableCard, CardFrame, CardShell
├── cards/              # Home, Work, Projects, Skills, and card templates
└── ui/                 # Dither (WebGL), Dock, Button, Card, Badge, animations
public/                 # Optimized WebP gallery, logos, CV PDF, OpenGraph image
```

## Development

```bash
npm install
npm run dev
```

### Checks

```bash
npm run format:check    # Prettier
npm run lint            # ESLint
npx tsc --noEmit        # TypeScript
npm run build           # Production build
```

CI runs all four checks via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## License

See [LICENSE](LICENSE).
