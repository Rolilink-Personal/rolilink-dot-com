import { headers } from "next/headers"
import { redirect } from "next/navigation"

function local(headers: Headers) {
  if (process.env.NODE_ENV !== "development") return false
  const host = headers.get("host") || ""
  if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host)) return false
  const origin = headers.get("origin")
  return !origin || origin === "http://" + host || origin === "https://" + host
}

export async function requireLocalEditor() {
  if (process.env.NODE_ENV !== "development" || !local(await headers())) redirect("/")
}

export function editorAllowed(request: Request) {
  return (
    local(request.headers) &&
    !!process.env.BLOG_DEV_TOKEN &&
    request.headers.get("x-dev-token") === process.env.BLOG_DEV_TOKEN
  )
}
