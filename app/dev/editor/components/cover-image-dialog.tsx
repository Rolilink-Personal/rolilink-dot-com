"use client"

import { useState, useCallback, useRef } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Upload, ImagePlus, Loader2, CheckCircle } from "lucide-react"

interface CoverImageDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSetCover: (path: string) => void
  currentImage?: string | null
}

interface UploadResult {
  path: string
  originalSize: number
  optimizedSize: number
}

export function CoverImageDialog({ open, onOpenChange, onSetCover, currentImage }: CoverImageDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState<UploadResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)

  const reset = () => {
    setUploading(false)
    setResult(null)
    setError(null)
    setDragOver(false)
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) reset()
    onOpenChange(open)
  }

  const uploadFile = useCallback(async (file: File) => {
    setUploading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append("image", file)

      const res = await fetch("/api/dev/blog/upload-image", {
        method: "POST",
        headers: { "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "" },
        body: formData,
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "Upload failed")
        return
      }

      const data: UploadResult = await res.json()
      setResult(data)
    } catch {
      setError("Failed to upload image")
    } finally {
      setUploading(false)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) uploadFile(file)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) uploadFile(file)
  }, [uploadFile])

  const handleSetCover = () => {
    if (!result) return
    onSetCover(result.path)
    handleOpenChange(false)
  }

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-gray-900 border-gray-700 text-white">
        <DialogHeader>
          <DialogTitle className="text-white">Set Cover Image</DialogTitle>
          <DialogDescription className="text-gray-400">
            Upload an image to use as the post cover. This sets the frontmatter <code className="text-gray-300">image</code> field.
          </DialogDescription>
        </DialogHeader>

        {result ? (
          <div className="space-y-4">
            {/* Success */}
            <div className="flex items-center gap-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Image uploaded and optimized</span>
            </div>

            {/* Preview */}
            <div className="rounded-lg overflow-hidden border border-gray-700">
              <img
                src={result.path}
                alt="Cover preview"
                className="w-full h-40 object-cover"
              />
            </div>

            {/* Stats */}
            <div className="text-xs text-gray-400 space-y-1">
              <p>Original: {formatBytes(result.originalSize)}</p>
              <p>Optimized: {formatBytes(result.optimizedSize)}</p>
              <p className="text-green-400">
                Saved {Math.round((1 - result.optimizedSize / result.originalSize) * 100)}%
              </p>
            </div>

            {/* Path preview */}
            <div className="text-xs text-gray-500 font-mono bg-gray-800 rounded p-2">
              image: &quot;{result.path}&quot;
            </div>

            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleSetCover}
            >
              {currentImage ? "Replace Cover" : "Set as Cover"}
            </Button>
          </div>
        ) : currentImage ? (
          <div className="space-y-4">
            {/* Current image preview */}
            <div className="rounded-lg overflow-hidden border border-gray-700">
              <img
                src={currentImage}
                alt="Current cover"
                className="w-full h-40 object-cover"
              />
            </div>

            <div className="text-xs text-gray-500 font-mono bg-gray-800 rounded p-2">
              image: &quot;{currentImage}&quot;
            </div>

            {/* Smaller upload zone to replace */}
            <div
              className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
                dragOver
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-gray-600 hover:border-gray-500"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              {uploading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
                  <span className="text-sm text-gray-400">Uploading and optimizing...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <span className="text-sm text-gray-400">
                    Drop a new image to replace
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-gray-300 hover:text-white hover:bg-gray-700"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-4 h-4 mr-1" />
                    Browse Files
                  </Button>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={handleFileSelect}
            />

            {error && (
              <div className="p-3 bg-red-900/30 rounded-lg border border-red-800">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Drop zone */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragOver
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-gray-600 hover:border-gray-500"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              {uploading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
                  <span className="text-sm text-gray-400">Uploading and optimizing...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <ImagePlus className="w-8 h-8 text-gray-500" />
                  <span className="text-sm text-gray-400">
                    Drag and drop an image, or click to browse
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-gray-300 hover:text-white hover:bg-gray-700 mt-2"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-4 h-4 mr-1" />
                    Browse Files
                  </Button>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={handleFileSelect}
            />

            {error && (
              <div className="p-3 bg-red-900/30 rounded-lg border border-red-800">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
