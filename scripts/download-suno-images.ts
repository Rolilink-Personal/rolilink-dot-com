// Script to download song images from Suno
// Dependencies (install manually):
//   - tsx (for running this TypeScript file) -> npm i -D tsx
// Usage: npx tsx scripts/download-suno-images.ts

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import { songs } from '../content/songs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const imagesDir = path.join(__dirname, '..', 'public', 'images', 'songs')

async function ensureDir(dir: string) {
  await fs.promises.mkdir(dir, { recursive: true })
}

function getExtension(url: string): string {
  const match = url.split('.').pop()
  return match ? match.split('?')[0] : 'jpg'
}

async function download(url: string, filepath: string): Promise<void> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`)
  const buffer = Buffer.from(await res.arrayBuffer())
  await fs.promises.writeFile(filepath, buffer)
}

async function main() {
  await ensureDir(imagesDir)

  for (const song of songs) {
    const url = `https://cdn2.suno.ai/${song.sunoId}.jpeg`
    const ext = getExtension(url)
    const dest = path.join(imagesDir, `${song.sunoId}.${ext}`)

    if (fs.existsSync(dest)) {
      console.log(`✓ ${path.basename(dest)} already exists, skipping`)
      continue
    }

    try {
      await download(url, dest)
      console.log(`✓ downloaded ${path.basename(dest)}`)
      await new Promise(res => setTimeout(res, 500))
    } catch (err) {
      console.error(`✗ failed ${song.sunoId}: ${(err as Error).message}`)
    }
  }
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})

