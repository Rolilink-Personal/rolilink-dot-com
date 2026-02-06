/**
 * Client-safe slug generation utility.
 * No `fs` imports so it can be used from both server and client code.
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}
