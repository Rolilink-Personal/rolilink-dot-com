# Rolilink.com

Personal site of Rolando Perez (rolilink.com) — Next.js 16 (App Router) with a
file-based MDX blog, deployed on Vercel.

## Requirements

- Node.js 18+
- Yarn 1.22 (`corepack enable` if you don't have it; the repo pins
  `packageManager: yarn@1.22.x`)

## Setup

```bash
yarn install
yarn dev      # dev server at http://localhost:3000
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

## Local blog editor

`/dev/editor` provides a browser UI for creating, editing, and deleting posts,
uploading cover images, and live MDX preview.

It is development-only: the underlying APIs under `/api/dev/*` require
`NODE_ENV=development` **and** an `x-dev-token` request header. The token is
printed to the console when `yarn dev` boots — use it as:

```bash
curl -H "x-dev-token: <token-from-dev-boot>" http://localhost:3000/api/dev/blog/save
```

## Deployment

Vercel (see `vercel.json`; install command is `yarn install`). Set
`NEXT_PUBLIC_SITE_URL` to the canonical origin (e.g. `https://rolilink.com`)
for correct sitemap/RSS/robots URLs; local builds fall back to
`https://rolilink.com`.
