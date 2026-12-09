# Green Level High School Dance Department

The home page for the dance program at Green Level High School, Cary, NC.

![GLHS Dance home page](docs/featured.jpg)

**[glhsdance.org](https://glhsdance.org)**

In general, remember that editors should focus on .ts files in the data folder, including `src/data/home.ts`, `src/data/classes.ts`, `src/data/schedule.ts`, `src/data/sponsors.ts`, and `src/data/testimonials.ts`. See the customization section below.

## Customization

| What | Where |
|---|---|
| Program name, word mark, tagline, description | `src/config/site.ts` |
| Email, phone, address | `src/config/site.ts` → `contact` |
| Social links | `src/config/site.ts` → `socials` (icons: `camera`, `play`, `chat`, `globe`, …) |
| SEO defaults, social image, theme color | `src/config/site.ts` → `seo` |
| Production URL | `SITE_URL` env var or the fallback in `astro.config.mjs` |
| Navigation & footer links | `src/data/navigation.ts` |
| Hero, teacher, gallery, section titles, CTA | `src/data/home.ts` |
| Classes | `src/data/classes.ts` |
| Events schedule | `src/data/schedule.ts` |
| Sponsors | `src/data/sponsors.ts` |
| Dancer stories | `src/data/testimonials.ts` |
| FAQ | `src/data/faq.ts` |
| Blog posts, resources | `src/content/blog/*.md` |
| Colors, type scale, radii, spacing | `src/styles/tokens.css` |

**Logo.** The flower monogram is the `i-logo` symbol in `src/components/icons/IconSprite.astro`; the word mark comes from `site.logoText`. Update `public/favicon.svg` with the same artwork.

**Colors.** Edit the custom properties in `src/styles/tokens.css` (`--color-ink`, `--color-stone`, `--color-muted`, `--color-line`, `--color-mist`, `--color-sand`, `--color-white`, `--glass`, `--glass-strong`). `--color-muted` is slightly darker than in the original HTML design (`#72706A` instead of `#A3A09A`) so small text meets WCAG AA contrast.

**Typography.** Fonts are declared in `astro.config.mjs` (`fonts`) and used through `--font-sans` / `--font-serif` in `tokens.css`. To switch typefaces, drop new WOFF2 files into `src/assets/fonts/`, update the `fonts` entries, and keep the CSS variable names.

**Hero.** `hero` in `src/data/home.ts`: the headline words (`serif: true` renders a word in italic serif), description, button, image and the member-count badge (remove `proof` to hide it).

**Schedule.** One entry per day; each class needs `time`, `period`, `className`, `instructor`, `duration` and can take an optional `level` and `bookingUrl`. "Reserve" falls back to `site.bookingUrl`.

**Images.** Put files in `public/images/` and reference them as `/images/your-file.webp`. Always write meaningful `alt` text; use `alt: ''` only for decorative images. Recommended sizes: hero 2200×1400, page heroes 2000×1125, class cards 900×720, blog 1600×1000.

**Demo mode.** `site.isDemo` keeps the placeholder address and phone number out of the structured data. Set it to `false` once your real details are in place.

## Adding blog posts

Create a Markdown file in `src/content/blog/`. The file name becomes the URL (`my-post.md` → `/blog/my-post/`).

```md
---
title: My New Post
description: One or two sentences used on cards, in search results and social previews.
pubDate: 2026-10-01
category: Breathwork
image: /images/blog-02.webp
imageAlt: Describe the image
author: Sofia Lindqvist   # optional, defaults to "Yoga Fitness Team"
tags: [breathwork, routine]
readingTime: 5            # optional, calculated automatically
draft: false              # drafts show in `npm run dev` only
---

Your content here…
```

Posts are sorted newest first. The latest post is featured on `/blog`, the newest three appear on the home page and related posts are picked by category and shared tags.

## Project structure

```text
├── astro.config.mjs        Site URL, base path, sitemap, fonts
├── public/
│   ├── favicon.svg         Site favicon
│   ├── og-default.jpg      Default social sharing image (1200×630)
│   └── images/             All photography (WebP)
├── docs/featured.jpg       Featured image for README and the Astro catalog (not used by the site)
└── src/
    ├── assets/fonts/       Inter Tight + Instrument Serif (WOFF2, OFL)
    ├── components/         Section and UI components
    │   └── icons/IconSprite.astro
    ├── config/site.ts      Studio name, contact, hours, socials, forms, SEO
    ├── content/blog/       Blog posts (Markdown)
    ├── content.config.ts   Blog collection schema
    ├── data/               Home-page content: classes, schedule, testimonials, …
    ├── layouts/            BaseLayout, PageLayout, BlogPostLayout
    ├── pages/              /, /contact, /blog, /blog/[slug], 404, rss.xml, robots.txt
    ├── styles/             tokens.css, global.css, components.css, pages.css
    ├── utils/              URL, date, post and structured-data helpers
    └── types.ts            Types for all config and data
```

Only these routes exist: `/`, `/contact`, `/blog`, `/blog/[slug]` and the 404 page. Classes, schedule, sponsors, and FAQ are sections of the home page, linked with `/#classes`, `/#schedule` and so on, so they work from every page.

## Tech stack

|               |                                                                    |
| ------------- | ------------------------------------------------------------------ |
| Framework     | [Astro](https://astro.build) 7 (static output)                     |
| Language      | TypeScript (data, config, scripts)                                 |
| Styling       | Plain CSS with design tokens (no CSS framework)                    |
| Interactivity | Small vanilla TypeScript `<script>`s, bundled and inlined by Astro |
| Integrations  | `@astrojs/sitemap`, `@astrojs/rss`                                 |
| Dev tooling   | `@astrojs/check`, `typescript`                                     |

## Requirements

- **Node.js 22.12.0 or newer** (required by Astro 7). An `.nvmrc` is included.
- npm 9.6.5+ (or pnpm / yarn)

## Images

Images and photographs related to the GLHS Dance and Visual Arts Programs are used here by permission.

Stock photographs were sourced from [pxhere.com](https://pxhere.com), where each photo page states it is released under **CC0 1.0 Public Domain** ("free for personal and commercial use, no attribution required"). The license was checked on every source page before download. Some files were cropped, resized and converted to WebP for this theme.

CC0 covers the photographer's copyright for pxhere images, not GLHS photographs.

## Icons and SVG

The theme ships its own SVG icon sprite (`src/components/icons/IconSprite.astro`), rendered once per page and used through `<Icon name="…" />`. It includes the flower monogram logo plus calendar, bag, menu, close, arrows, clock, level, pin, check, plus, camera, play, chat, globe, mail, phone, focus and lotus icons. No icon library or icon font is used. To add an icon, add a `<symbol id="i-name">` to the sprite and its name to `IconName` in `src/types.ts`.

## License

- **Theme code** — [MIT](LICENSE).
- **Fonts** — Inter Tight and Instrument Serif, [SIL Open Font License 1.1](https://openfontlicense.org). License texts are in `src/assets/fonts/`.
- **Photographs** — CC0 1.0 via pxhere.com (see [Images](#images)).
- **Icons, logo and illustrations** — part of the theme, MIT.

## Credits

- [Astro](https://astro.build) and the official `@astrojs/sitemap` and `@astrojs/rss` packages
- [Inter Tight](https://github.com/rsms/inter-tight) by The Inter Project Authors (OFL 1.1), font files via [Fontsource](https://fontsource.org)
- [Instrument Serif](https://github.com/Instrument/instrument-serif) by The Instrument Serif Project Authors (OFL 1.1), font files via [Fontsource](https://fontsource.org)
- Photography from [pxhere.com](https://pxhere.com) (CC0)
