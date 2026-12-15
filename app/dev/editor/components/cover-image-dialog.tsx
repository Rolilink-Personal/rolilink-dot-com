"use client"

import { uploadImage, formatBytes } from "./upload"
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

export function CoverImageDialog({ open, onOpenChange, onSetCover, currentImage }: CoverImageDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState<Awaited<ReturnType<typeof uploadImage>> | null>(null)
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
      setResult(await uploadImage(file))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload image")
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

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-white border-blue-100 text-[#102044] max-h-[90dvh] overflow-auto">
        <DialogHeader>
          <DialogTitle>Set Cover Image</DialogTitle>
          <DialogDescription className="text-slate-600">
            Upload an image to use as the post cover. This sets the frontmatter <code className="text-slate-700">image</code> field.
          </DialogDescription>
        </DialogHeader>

        {result ? (
          <div className="space-y-4">
            {/* Success */}
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Image uploaded and optimized</span>
            </div>

            {/* Preview */}
            <div className="rounded-lg overflow-hidden border border-blue-100">
              <img
                src={result.path}
                alt="Cover preview"
                className="w-full h-40 object-cover"
              />
            </div>

            {/* Stats */}
            <div className="text-xs text-slate-600 space-y-1">
              <p>Original: {formatBytes(result.originalSize)}</p>
              <p>Optimized: {formatBytes(result.optimizedSize)}</p>
              <p className="text-emerald-700">
                Saved {Math.round((1 - result.optimizedSize / result.originalSize) * 100)}%
              </p>
            </div>

            {/* Path preview */}
            <div className="text-xs text-slate-600 font-mono bg-blue-50 break-all rounded p-2">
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
            <div className="rounded-lg overflow-hidden border border-blue-100">
              <img
                src={currentImage}
                alt="Current cover"
                className="w-full h-40 object-cover"
              />
            </div>

            <div className="text-xs text-slate-600 font-mono bg-blue-50 break-all rounded p-2">
              image: &quot;{currentImage}&quot;
            </div>

            {/* Smaller upload zone to replace */}
            <div
              className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
                dragOver
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-blue-200 hover:border-blue-500"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              {uploading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
                  <span className="text-sm text-slate-600">Uploading and optimizing...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <span className="text-sm text-slate-600">
                    Drop a new image to replace
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-blue-700 hover:bg-blue-50"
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
              <div className="p-3 bg-red-50 rounded-lg border border-red-800">
                <p className="text-red-700 text-sm">{error}</p>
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
                  : "border-blue-200 hover:border-blue-500"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              {uploading ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
                  <span className="text-sm text-slate-600">Uploading and optimizing...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <ImagePlus className="w-8 h-8 text-slate-600" />
                  <span className="text-sm text-slate-600">
                    Drag and drop an image, or click to browse
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-blue-700 hover:bg-blue-50 mt-2"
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
              <div className="p-3 bg-red-50 rounded-lg border border-red-800">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
