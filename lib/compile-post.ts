import { serialize } from "next-mdx-remote/serialize"
import remarkGfm from "remark-gfm"

// Use the same GFM and default JS restrictions as the public RSC renderer.
export function compilePost(content: string) {
  return serialize(content, { mdxOptions: { remarkPlugins: [remarkGfm] } })
}
