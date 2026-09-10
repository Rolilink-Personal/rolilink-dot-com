"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Loader2, Trash2 } from "lucide-react"

interface DeletePostDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  postTitle: string
  postSlug: string
  onDeleted: (slug: string) => void
}

export function DeletePostDialog({ open, onOpenChange, postTitle, postSlug, onDeleted }: DeletePostDialogProps) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleOpenChange = (open: boolean) => {
    if (!open) setError(null)
    onOpenChange(open)
  }

  const handleDelete = async () => {
    setDeleting(true)
    setError(null)

    try {
      const res = await fetch("/api/dev/blog/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "",
        },
        body: JSON.stringify({ slug: postSlug }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "Failed to delete")
        return
      }

      onDeleted(postSlug)
      handleOpenChange(false)
    } catch {
      setError("Failed to delete post")
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-gray-900 border-gray-700 text-white">
        <DialogHeader>
          <DialogTitle className="text-white">Delete Post</DialogTitle>
          <DialogDescription className="text-gray-400">
            Are you sure you want to delete &ldquo;{postTitle}&rdquo;? This will remove the MDX file and cannot be undone.
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="p-3 bg-red-900/30 rounded-lg border border-red-800">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        <div className="flex justify-end gap-3 mt-2">
          <Button
            size="sm"
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            onClick={() => handleOpenChange(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            className="bg-red-600 hover:bg-red-700 text-white"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? (
              <Loader2 className="w-4 h-4 mr-1 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4 mr-1" />
            )}
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
