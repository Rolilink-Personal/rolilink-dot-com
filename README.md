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

## Languages

English routes live in `app/(en)/` and Spanish routes in `app/es/`.
Spanish URLs start with `/es` and keep `es-PA` in the language links.
Older `/panama` links redirect permanently to the corresponding Spanish page.
They use the same page components, menus and responsive layout. The switch
preserves the page and slide number. Supply the English path to `pageMetadata`
and pass `lang: "es"` for a Spanish page. Include any new pair in the sitemap.

The Spanish work history in `content/work-experience.es.ts` uses the job order,
links, skills and dates in `content/work-experience.ts`. The original résumé
download is shared by both versions.

## Blog

Posts are plain MDX files in `content/blog/` (one file per post, e.g.
`content/blog/hello-world.mdx`). They are read at build time by `lib/blog.ts`
(frontmatter: `title`, `excerpt`, `date` as `YYYY-MM-DD`, `category`, plus
optional `image`, `featured`, `tags`, `draft`) and rendered through
`next-mdx-remote` with the component map in `lib/mdx-components.tsx` (code
highlighting, GFM tables, mermaid, Tweet/YouTube/LinkedIn embeds, zoomable
images).

For a Spanish translation, add the same filename in `content/blog/es/` with a
translated `title`, `excerpt` and MDX body. The English file supplies the rest
of the metadata and controls publication. If the translation is missing, the
English post is shown. The local editor manages the English file.

Both languages use the same 1440 × 864 studio portrait in
`public/images/blog/hello-world.webp` for the article cards, the “Hello, World”
cover and the author byline.

## Search and social previews

`/robots.txt` points to `/sitemap.xml`, which includes both languages.
`/llms.txt` gives agents a short guide to the portfolio, articles and talks.
The article feed is available at `/rss.xml`.

Open Graph and X Cards use `public/images/rolando-perez.jpg` as the default
sharing image. Keep the face centered for square thumbnails. The JPEG is
1200 × 630 and under 600 KB. New posts can supply a different cover.
The standalone interactive deck includes the same tags in `player.html`.

## Homepage

The desk scene includes an animated SVG blueprint. The home videos are muted,
load when visible, and show WebP posters for visitors who prefer reduced motion.
The collection pages have individual video controls.

The homepage and Articles use the same 16:9 desk loop. The player accounts for
the crop and screen density when choosing a file. To update it, export the
same cut at 1280, 1920, 2880 and 3840 pixels wide as silent H.264 MP4s with
fast start. Keep the matching first frames in `public/images` as WebP files.
The basenames in `components/motion.tsx` pair each clip with its poster.

Talks and Articles show one featured entry above a two-column grid. The grid
stacks on phones and shows six regular entries per page. Search and category
filters show only matching cards.

## Talks and course materials

Edit `content/talks.ts` to pair a recording with its slides. The homepage draws
from dated entries. Both homepages link to examples inside the local decks.

- `/talks/harness-engineering#19` opens slide 19 directly. The build combines
  the player and slide HTML in `app/talks/harness-engineering/`. The fonts,
  diagrams and animation code live in `public/decks/harness-engineering/`.
  Use the arrow keys or swipe to navigate, **P** to pause, **R** to replay,
  **Z** to zoom and **F** for full screen.
- `/talks/fundamentos-de-ia#152` opens the first slide of chapter five.
  The same viewer lives at `/es/talks/fundamentos-de-ia`. Search in Spanish,
  enter a page number, swipe or use the arrow keys. **Z** zooms and **F** starts
  presentation mode. The PDF has all six chapters for offline use.

### Updating the course

Keep both PowerPoint originals outside the repository. They contain private
speaker notes. Put the corresponding public print export at
`public/decks/fundamentos-de-ia.pdf`. To rebuild the 194-slide viewer, run these
commands from the repository root in a Python 3 environment.

```bash
python3 -m pip install pypdfium2 Pillow
python3 scripts/prepare-course.py /path/to/slides-1-123.pptx /path/to/slides-124-194.pptx
```

The script reads visible slide text in presentation order into
`content/course-slides.json`. It renders the print layouts into separate WebP
files and one thumbnail sheet under `public/decks/fundamentos-de-ia/`. The site
serves these files directly. No external slide host or Python installation is
needed in production. When replacing slides, check the Spanish descriptions
for image-only slides in `content/course-diagrams.ts`, the chapter breaks in
`app/talks/fundamentos-de-ia/slides.ts` and the six chapter previews under
`public/images/talks/fundamentos/`.

## Music page

The music library reads the track list from `content/songs.ts`. Place an authorized MP3
in `public/music/<sunoId>.mp3` and rebuild to include it in the background queue.
Songs without local audio open in a Suno player above the bottom bar. Opening Suno
pauses the queue. Press Play in the bar to close Suno and resume the queue.
Background music stops when visitors leave the page. If autoplay is unavailable,
use Play in the bottom bar.

## Local blog editor

1. Run `yarn dev` and open [Blog posts](http://127.0.0.1:3000/dev/editor).
   Choose **New post** or open an existing article.
2. Enter a title, an excerpt and the body. **Details** lets you change the
   generated slug before the first save, date, category and tags. **Add cover**
   sets the cover image.
3. **Write** is the visual editor. Select text to format it or add a link.
   Use the toolbar for headings, quotes, lists, images, code, tables, Mermaid
   diagrams and dividers. On desktop, click **+** on an empty paragraph to
   insert a block. Markdown shortcuts such as `## ` and `- ` work as you type.
4. **Preview** renders the post with the site's MDX components. **Source**
   edits the MDX directly. **Split** shows source and preview together on
   desktop. Use Source for custom JSX and module statements. Visual edits may
   normalize Markdown spacing and punctuation. Unsupported syntax opens in Source.
5. **Save draft** writes a local file that production ignores. **Publish**
   writes `draft: false` for the next site build. Neither action deploys the
   site. Cmd/Ctrl+S saves with the current draft status. **Download MDX**
   exports a copy with frontmatter. Images remain separate files.
6. Unsaved changes are backed up in this browser on this local origin.
   Reopen the same post or **New post** to restore them. There is one recovery
   slot per post and one for a new post. Save a draft before starting another.

Posts live in `content/blog/`. Images are optimized to WebP and written to
`public/images/blog/` when uploaded. Include the relevant files in the
deployment. Images in the public folder are public if deployed, even for
drafts. Deleting a post leaves the images in place.

### Visual Mermaid diagrams

In **Write**, click **Diagram** to insert an editable flowchart. Click a node
to rename it or change its shape. **Add step** connects a new node to the
selection. **Add node** creates a separate node. Drag between nodes or use
**Connect** to link them. Select a line to label, restyle or remove it.
Mermaid automatically arranges nodes in the chosen direction.

The **Mermaid source** button switches between the canvas and the generated
code. Flowcharts export as ordinary fenced Mermaid blocks in MDX. Diagrams
with advanced syntax such as subgraphs, custom styles, or other diagram types
stay in source mode with a live preview.

### Local access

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

Vercel runs `yarn install` as configured in `vercel.json`. The canonical site,
sharing metadata, sitemap, RSS feed and robots file default to
`https://www.rolilink.com`. Set `NEXT_PUBLIC_SITE_URL` to use a different origin.
