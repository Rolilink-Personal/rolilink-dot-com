import { redirect } from "next/navigation"
import { NewPostClient } from "./new-post-client"

export default function NewPostPage() {
  if (process.env.NODE_ENV !== "development") {
    redirect("/")
  }

  return <NewPostClient />
}
