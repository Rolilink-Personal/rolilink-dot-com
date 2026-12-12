# Rolilink.com

Personal site of Rolando Perez (rolilink.com) — Next.js 16 (App Router) with a
file-based MDX blog, deployed on Vercel.

## Requirements

- Node.js 24 recommended (tested with 24.20.0)
- Yarn 1.22 (`corepack enable` if you don't have it; the repo pins
  `packageManager: yarn@1.22.x`)

## Setup

```bash
yarn install
yarn dev      # dev server at http://127.0.0.1:3000
yarn build    # production build
yarn start    # serve the production build
```

## Blog

Posts are plain MDX files in `content/blog/` (one file per post, e.g.
`content/blog/hello-world.mdx`). They are read at build time by `lib/blog.ts`
(frontmatter: `title`, `excerpt`, `date` as `YYYY-MM-DD`, `category`, plus
optional `image`, `featured`, `tags`, `draft`) and rendered through
`next-mdx-remote` with the component map in `lib/mdx-components.tsx` (code
highlighting, GFM tables, mermaid, Tweet/YouTube/LinkedIn embeds, zoomable
images).

Machine-readable feeds: `/robots.txt`, `/sitemap.xml`, `/rss.xml`.

## Homepage

The desk scene includes an animated SVG blueprint. The home videos are muted,
load when visible, and show WebP posters for visitors who prefer reduced motion.
The collection pages have individual video controls.

## Music page

The music library reads the track list from `content/songs.ts`. Place an authorized MP3
in `public/music/<sunoId>.mp3` and rebuild to include it in the background queue.
Songs without local audio open in a Suno player above the bottom bar. Opening Suno
pauses the queue. Press Play in the bar to close Suno and resume the queue.
Background music stops when visitors leave the page. If autoplay is unavailable,
use Play in the bottom bar.

## Local blog editor

1. Run `yarn dev` and open [Blog Posts](http://127.0.0.1:3000/dev/editor).
2. Choose **New Post**, add a title and excerpt, and check the generated slug.
   Use **Details** to set the date, category, tags, and optional cover.
3. Write Markdown or MDX in the editor. Insert a table, a fenced code block
   (edit the language after the opening fence), a Mermaid diagram or an
   image with the toolbar. Use **Split** on desktop or **Preview** on mobile.
4. **Save draft** writes a local file that production ignores. **Publish**
   writes `draft: false` for the next site build. **MDX** downloads a copy.
   Neither action deploys the site.

Posts live in `content/blog/`. Images are optimized to WebP and written to
`public/images/blog/` when uploaded. Include the relevant files in the
deployment. Images in the public folder are public if deployed, even for
drafts. Deleting a post leaves the images in place.

The dev server binds to loopback. Editor pages check development mode and
the local host. The APIs also check the origin when present and an
`x-dev-token` header supplied by the UI. Keep the server local. Only author
MDX from trusted sources.

## Verification

Run `yarn playwright install chromium` once. With a production build running,
use `yarn playwright test`. For the editor tests, start `yarn dev` with a
`BLOG_DEV_TOKEN` environment variable, and set the same value in the test
shell before running `E2E_MODE=dev PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 yarn playwright test e2e/dev.spec.ts e2e/editor.spec.ts`.

## Deployment

Vercel (see `vercel.json`; install command is `yarn install`). Set
`NEXT_PUBLIC_SITE_URL` to the canonical origin (e.g. `https://rolilink.com`)
for correct sitemap/RSS/robots URLs; local builds fall back to
`https://rolilink.com`.
