"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable-panels"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import {
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Save,
  ArrowLeft,
  ImagePlus,
  Image,
  Loader2,
  ChevronDown,
} from "lucide-react"
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror"
import { markdown } from "@codemirror/lang-markdown"
import { useRouter } from "next/navigation"
import { MdxPreview } from "./mdx-preview"
import { ImageUploadDialog } from "./image-upload-dialog"
import { CoverImageDialog } from "./cover-image-dialog"
import { generateSlug } from "@/lib/slug"

interface PreviewData {
  code: string
  frontmatter: Record<string, unknown>
}

interface MdxEditorProps {
  initialSource: string
  slug: string | null
  mode: "new" | "edit"
}

function updateFrontmatterField(source: string, field: string, value: string | boolean): string {
  const fmMatch = source.match(/^---\n([\s\S]*?)\n---/)
  if (!fmMatch) return source

  const fmContent = fmMatch[1]
  const formatted = typeof value === "string" ? `"${value}"` : String(value)
  const lineRegex = new RegExp(`^${field}:\\s*.*$`, "m")

  if (lineRegex.test(fmContent)) {
    const updatedFm = fmContent.replace(lineRegex, `${field}: ${formatted}`)
    return source.replace(fmMatch[0], `---\n${updatedFm}\n---`)
  }

  const updatedFm = fmContent + `\n${field}: ${formatted}`
  return source.replace(fmMatch[0], `---\n${updatedFm}\n---`)
}

function updateFrontmatterImage(source: string, imagePath: string): string {
  return updateFrontmatterField(source, "image", imagePath)
}

export function MdxEditor({ initialSource, slug: initialSlug, mode }: MdxEditorProps) {
  const router = useRouter()
  const editorRef = useRef<ReactCodeMirrorRef>(null)
  const [source, setSource] = useState(initialSource)
  const [preview, setPreview] = useState<PreviewData | null>(null)
  const [showPreview, setShowPreview] = useState(true)
  const [frontmatterValid, setFrontmatterValid] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  // Slug state (editable in new mode)
  const [slug, setSlug] = useState(initialSlug || "")
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)
  const [slugExists, setSlugExists] = useState(false)
  const [slugChecking, setSlugChecking] = useState(false)
  const slugCheckRef = useRef<NodeJS.Timeout | null>(null)

  // Save state
  const [saving, setSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  // Image upload
  const [imageDialogOpen, setImageDialogOpen] = useState(false)
  const [coverImageDialogOpen, setCoverImageDialogOpen] = useState(false)

  const fetchPreview = useCallback(async (src: string) => {
    try {
      const res = await fetch("/api/dev/preview-mdx", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "",
        },
        body: JSON.stringify({ source: src }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "Failed to compile")
        setFrontmatterValid(false)
        return
      }

      const data = await res.json()
      setPreview(data)
      setError(null)

      const fm = data.frontmatter
      const isValid = fm && fm.title && fm.excerpt && fm.date && fm.category
      setFrontmatterValid(!!isValid)

      // Auto-derive slug from title in new mode if not manually edited
      if (mode === "new" && !slugManuallyEdited && fm?.title) {
        setSlug(generateSlug(String(fm.title)))
      }
    } catch {
      setError("Failed to connect to preview API")
    }
  }, [mode, slugManuallyEdited])

  // Debounced preview
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchPreview(source), 300)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [source, fetchPreview])

  // Debounced slug check (new mode only)
  useEffect(() => {
    if (mode !== "new" || !slug) {
      setSlugExists(false)
      return
    }

    if (slugCheckRef.current) clearTimeout(slugCheckRef.current)
    setSlugChecking(true)

    slugCheckRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/dev/blog/check-slug?slug=${encodeURIComponent(slug)}`, {
          headers: { "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "" },
        })
        const data = await res.json()
        setSlugExists(data.exists)
      } catch {
        // ignore check errors
      } finally {
        setSlugChecking(false)
      }
    }, 300)

    return () => { if (slugCheckRef.current) clearTimeout(slugCheckRef.current) }
  }, [slug, mode])

  const handleSave = async () => {
    if (!slug || (mode === "new" && slugExists)) return

    setSaving(true)
    setSaveSuccess(false)

    try {
      const res = await fetch("/api/dev/blog/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "",
        },
        body: JSON.stringify({ source, slug }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "Failed to save")
        return
      }

      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 2000)

      // Redirect to edit page after first save of new post
      if (mode === "new") {
        router.push(`/dev/editor/${slug}`)
      }
    } catch {
      setError("Failed to save post")
    } finally {
      setSaving(false)
    }
  }

  const isDraft = preview?.frontmatter?.draft !== false

  const handlePublish = async () => {
    if (!slug || (mode === "new" && slugExists)) return

    // Update source to set draft: false
    const view = editorRef.current?.view
    let updatedSource: string
    if (view) {
      const doc = view.state.doc.toString()
      updatedSource = updateFrontmatterField(doc, "draft", false)
      if (updatedSource !== doc) {
        view.dispatch({
          changes: { from: 0, to: doc.length, insert: updatedSource },
        })
      }
    } else {
      updatedSource = updateFrontmatterField(source, "draft", false)
      setSource(updatedSource)
    }

    // Save immediately with the updated source
    setSaving(true)
    setSaveSuccess(false)
    try {
      const res = await fetch("/api/dev/blog/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "",
        },
        body: JSON.stringify({ source: updatedSource, slug }),
      })
      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "Failed to save")
        return
      }
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 2000)
      if (mode === "new") {
        router.push(`/dev/editor/${slug}`)
      }
    } catch {
      setError("Failed to save post")
    } finally {
      setSaving(false)
    }
  }

  const handleImageInsert = (markdownText: string) => {
    const view = editorRef.current?.view
    if (view) {
      const cursor = view.state.selection.main.head
      view.dispatch({
        changes: { from: cursor, insert: markdownText },
      })
    } else {
      // Fallback: append to source
      setSource((prev) => prev + "\n" + markdownText)
    }
  }

  const handleSetCoverImage = (imagePath: string) => {
    const view = editorRef.current?.view
    if (!view) {
      // Fallback: regex replace on source string
      setSource((prev) => updateFrontmatterImage(prev, imagePath))
      return
    }

    const doc = view.state.doc.toString()
    const updated = updateFrontmatterImage(doc, imagePath)
    if (updated !== doc) {
      view.dispatch({
        changes: { from: 0, to: doc.length, insert: updated },
      })
    }
  }

  const canSave = slug && frontmatterValid && !(mode === "new" && slugExists) && !saving

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-4">
          <Button
            size="sm"
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            onClick={() => router.push("/dev/editor")}
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
          <h1 className="text-white font-semibold text-sm">
            {mode === "new" ? "New Post" : "Edit Post"}
          </h1>
          <span className="text-gray-400 text-xs">Dev Only</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Frontmatter status */}
          <div className="flex items-center gap-1.5">
            {frontmatterValid ? (
              <CheckCircle className="w-4 h-4 text-green-400" />
            ) : (
              <AlertCircle className="w-4 h-4 text-yellow-400" />
            )}
            <span className="text-xs text-gray-400">
              {frontmatterValid ? "Valid frontmatter" : "Incomplete frontmatter"}
            </span>
          </div>

          {/* Slug display */}
          {mode === "edit" && slug && (
            <span className="text-xs text-gray-500 font-mono">{slug}</span>
          )}

          <Button
            size="sm"
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            onClick={() => setShowPreview(!showPreview)}
          >
            {showPreview ? <EyeOff className="w-4 h-4 mr-1" /> : <Eye className="w-4 h-4 mr-1" />}
            {showPreview ? "Hide" : "Show"} Preview
          </Button>

          <Button
            size="sm"
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            onClick={() => setImageDialogOpen(true)}
          >
            <ImagePlus className="w-4 h-4 mr-1" />
            Image
          </Button>

          <Button
            size="sm"
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-700"
            onClick={() => setCoverImageDialogOpen(true)}
          >
            <Image className="w-4 h-4 mr-1" />
            Cover
          </Button>

          <div className="flex items-center">
            <Button
              size="sm"
              className={`text-white hover:scale-100 active:scale-100 ${
                saveSuccess
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-blue-600 hover:bg-blue-700"
              } ${isDraft ? "rounded-r-none" : ""}`}
              onClick={handleSave}
              disabled={!canSave}
            >
              {saving ? (
                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
              ) : saveSuccess ? (
                <CheckCircle className="w-4 h-4 mr-1" />
              ) : (
                <Save className="w-4 h-4 mr-1" />
              )}
              {saving ? "Saving..." : saveSuccess ? "Saved!" : isDraft ? "Save Draft" : "Save"}
            </Button>
            {isDraft && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    size="sm"
                    className="text-white bg-blue-600 hover:bg-blue-700 hover:scale-100 active:scale-100 rounded-l-none border-l border-blue-500 px-1.5"
                    disabled={!canSave}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700">
                  <DropdownMenuItem
                    className="text-white focus:bg-gray-700 focus:text-white cursor-pointer"
                    onClick={handlePublish}
                  >
                    Publish
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </div>

      {/* Slug input for new mode */}
      {mode === "new" && (
        <div className="flex items-center gap-3 px-4 py-2 bg-gray-850 border-b border-gray-700 bg-gray-800/50">
          <label className="text-xs text-gray-400 font-medium shrink-0">Slug:</label>
          <input
            type="text"
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
              setSlugManuallyEdited(true)
            }}
            className="flex-1 bg-gray-700 text-white text-sm px-3 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none font-mono"
            placeholder="post-slug"
          />
          {slug && (
            <div className="flex items-center gap-1.5">
              {slugChecking ? (
                <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
              ) : slugExists ? (
                <>
                  <AlertCircle className="w-4 h-4 text-red-400" />
                  <span className="text-xs text-red-400">Slug already exists</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-green-400">Available</span>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* Editor + Preview */}
      <div className="flex-1 overflow-hidden">
        {showPreview ? (
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={50} minSize={30}>
              <div className="h-full">
                <CodeMirror
                  ref={editorRef}
                  value={source}
                  height="100%"
                  theme="dark"
                  extensions={[markdown()]}
                  onChange={(val) => setSource(val)}
                  className="h-full"
                  style={{ height: "100%" }}
                />
              </div>
            </ResizablePanel>
            <ResizableHandle className="w-1 bg-gray-700 hover:bg-blue-500 transition-colors" />
            <ResizablePanel defaultSize={50} minSize={30}>
              <MdxPreview
                code={preview?.code ?? null}
                frontmatter={preview?.frontmatter ?? null}
                error={error}
              />
            </ResizablePanel>
          </ResizablePanelGroup>
        ) : (
          <div className="h-full">
            <CodeMirror
              ref={editorRef}
              value={source}
              height="100%"
              theme="dark"
              extensions={[markdown()]}
              onChange={(val) => setSource(val)}
              className="h-full"
              style={{ height: "100%" }}
            />
          </div>
        )}
      </div>

      {/* Image upload dialog */}
      <ImageUploadDialog
        open={imageDialogOpen}
        onOpenChange={setImageDialogOpen}
        onInsert={handleImageInsert}
      />

      {/* Cover image dialog */}
      <CoverImageDialog
        open={coverImageDialogOpen}
        onOpenChange={setCoverImageDialogOpen}
        onSetCover={handleSetCoverImage}
        currentImage={typeof preview?.frontmatter?.image === "string" ? preview.frontmatter.image : null}
      />
    </div>
  )
}
