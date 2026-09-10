"use client"

import { MdxEditor } from "../components/mdx-editor"

interface EditPostClientProps {
  initialSource: string
  slug: string
}

export function EditPostClient({ initialSource, slug }: EditPostClientProps) {
  return <MdxEditor initialSource={initialSource} slug={slug} mode="edit" />
}
