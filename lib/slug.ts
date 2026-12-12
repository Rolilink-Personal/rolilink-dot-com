import { interests } from "./interests"
import { z } from "zod"

/**
 * Single source of truth for blog slug format.
 * Rejects path traversal and any character outside lowercase slugs.
 */
export const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Categories offered by the public blog listing. */
export const BLOG_CATEGORIES = [
  ...interests,
  "Remote Work",
  "Insights",
  "AI Powered Coding",
  "Frontend Engineering",
  "Backend Engineering",
  "Others",
] as const

/**
 * Frontmatter contract for blog posts.
 * YAML turns unquoted `date: YYYY-MM-DD` into a Date object, so dates are
 * normalised back to their ISO day before validation.
 */
const yamlDate = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.iso.date(),
)

export const frontmatterSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1),
  date: yamlDate,
  category: z.enum(BLOG_CATEGORIES),
  image: z.string().optional(),
  featured: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  draft: z.boolean().optional(),
})

/**
 * Client-safe slug generation utility.
 * No `fs` imports so it can be used from both server and client code.
 */
export function generateSlug(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}
