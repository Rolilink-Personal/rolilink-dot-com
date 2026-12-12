import { requireLocalEditor } from "@/lib/local-editor"
import { MdxEditor } from "../components/mdx-editor"

export default async function NewPostPage() {
  await requireLocalEditor()
  return (
    <MdxEditor
      initial={{
        title: "",
        excerpt: "",
        date: new Date().toLocaleDateString("sv-SE", { timeZone: "America/Panama" }),
        category: "AI Engineering",
        draft: true,
        content: "",
      }}
    />
  )
}
