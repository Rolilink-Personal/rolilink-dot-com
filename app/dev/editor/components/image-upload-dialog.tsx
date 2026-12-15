"use client"

import { uploadImage, formatBytes } from "./upload"
import { useState, useCallback, useRef } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Upload, ImagePlus, Loader2, CheckCircle } from "lucide-react"

interface ImageUploadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onInsert: (path: string, alt: string) => void
}

export function ImageUploadDialog({ open, onOpenChange, onInsert }: ImageUploadDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [altText, setAltText] = useState("")
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState<Awaited<ReturnType<typeof uploadImage>> | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)

  const reset = () => {
    setAltText("")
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

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      const file = e.dataTransfer.files[0]
      if (file) uploadFile(file)
    },
    [uploadFile],
  )

  const handleInsert = () => {
    if (!result) return
    onInsert(result.path, altText)
    handleOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-white border-blue-100 text-[#102044] max-h-[90dvh] overflow-auto">
        <DialogHeader>
          <DialogTitle>Upload Image</DialogTitle>
          <DialogDescription className="text-slate-600">
            Upload an image to optimize and insert into your post.
          </DialogDescription>
        </DialogHeader>

        {!result ? (
          <div className="space-y-4">
            {/* Drop zone */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragOver ? "border-blue-500 bg-blue-500/10" : "border-blue-200 hover:border-blue-500"
              }`}
              onDragOver={(e) => {
                e.preventDefault()
                setDragOver(true)
              }}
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
                  <span className="text-sm text-slate-600">Drag and drop an image, or click to browse</span>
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
        ) : (
          <div className="space-y-4">
            {/* Success */}
            <div className="flex items-center gap-2 text-emerald-700">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Image uploaded and optimized</span>
            </div>

            {/* Stats */}
            <div className="text-xs text-slate-600 space-y-1">
              <p>Original: {formatBytes(result.originalSize)}</p>
              <p>Optimized: {formatBytes(result.optimizedSize)}</p>
              <p className="text-emerald-700">
                Saved {Math.round((1 - result.optimizedSize / result.originalSize) * 100)}%
              </p>
            </div>

            {/* Alt text */}
            <div>
              <label htmlFor="alt-text" className="text-xs text-slate-600 font-medium block mb-1">
                Alt text
              </label>
              <input
                type="text"
                id="alt-text"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                className="w-full bg-white text-slate-800 text-sm px-3 py-2 rounded border border-blue-200 focus:border-blue-500 focus:outline-none"
                placeholder="Describe the image..."
              />
            </div>

            {/* Preview of markdown */}
            <div className="text-xs text-slate-600 font-mono bg-blue-50 break-all rounded p-2">
              ![{altText}]({result.path})
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" onClick={handleInsert}>
              Insert Image
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
