interface UploadResult {
  path: string
  originalSize: number
  optimizedSize: number
}

export async function uploadImage(file: File): Promise<UploadResult> {
  const formData = new FormData()
  formData.append("image", file)
  const res = await fetch("/api/dev/blog/upload-image", {
    method: "POST",
    headers: { "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "" },
    body: formData,
  })
  const data = await res.json()
  if (!res.ok) throw Error(data.error || "Upload failed")
  return data
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
