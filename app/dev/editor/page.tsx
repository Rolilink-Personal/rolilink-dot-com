import { redirect } from "next/navigation"
import EditorClient from "./editor-client"

export default function DevEditorPage() {
  if (process.env.NODE_ENV !== "development") {
    redirect("/")
  }

  return <EditorClient />
}
