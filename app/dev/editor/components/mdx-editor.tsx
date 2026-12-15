"use client"
import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import dynamic from "next/dynamic"
import {
  ArrowLeft,
  ArrowUpRight,
  ImageIcon,
  ChevronDown,
  Download,
  FileCode2,
  PenLine,
  Columns2,
  Eye,
  HardDrive,
  SlidersHorizontal,
  Check,
  X,
} from "lucide-react"
import { SourceEditor } from "./source-editor"
import { DeskSketch } from "./desk-sketch"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable-panels"
import { MdxPreview } from "./mdx-preview"
import { CoverImageDialog } from "./cover-image-dialog"
import { BLOG_CATEGORIES, generateSlug, VALID_SLUG } from "@/lib/slug"
import type { BlogPostFrontmatter } from "@/lib/blog"
import "./editor.css"

type Initial = BlogPostFrontmatter & { content: string; slug?: string; readTime?: string }

const VisualEditor = dynamic(() => import("./visual-editor"), {
  ssr: false,
  loading: () => <p className="muted py-6">Opening your notebook…</p>,
})
const modes = [
  ["Write", PenLine],
  ["Source", FileCode2],
  ["Split", Columns2],
  ["Preview", Eye],
] as const
type Mode = (typeof modes)[number][0]

function serialize(meta: BlogPostFrontmatter, content: string) {
  const fields = Object.entries(meta).filter(([, value]) => value !== undefined && value !== "")
  return (
    "---\n" + fields.map(([key, value]) => key + ": " + JSON.stringify(value)).join("\n") + "\n---\n\n" + content
  )
}

export function MdxEditor({ initial }: { initial: Initial }) {
  const router = useRouter()
  const { content, slug: original, readTime, ...fields } = initial
  const [body, setBody] = useState(content.replace(/^\r?\n/, ""))
  const [meta, setMeta] = useState<BlogPostFrontmatter>(fields)
  const [tags, setTags] = useState(fields.tags?.join(", ") ?? "")
  const [custom, setCustom] = useState(original)
  const slug = custom ?? generateSlug(meta.title)
  const [view, setView] = useState<Exclude<Mode, "Preview">>("Write")
  const [previewing, setPreviewing] = useState(false)
  const [details, toggle] = useState(false)
  const [dialog, open] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState("")
  const [dirty, mark] = useState(false)
  const source = (draft: boolean) =>
    serialize(
      {
        ...meta,
        tags: tags
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        draft,
      },
      body,
    )
  const backupKey = "rolilink:editor:" + (original ?? "new")
  const [backup, setBackup] = useState<{
    body: string
    meta: BlogPostFrontmatter
    tags: string
    custom?: string
  }>()
  const [backupError, setBackupError] = useState(false)
  const [revision, setRevision] = useState(0)
  const words = body.trim() ? body.trim().split(/\s+/).length : 0
  const invalidSlug = !VALID_SLUG.test(slug) || slug === "new"
  const requirement = !meta.title.trim()
    ? "Add a title"
    : invalidSlug
      ? "Check the slug in Details"
      : !meta.excerpt.trim()
        ? "Add an excerpt"
        : !meta.date
          ? "Choose a date in Details"
          : !body.trim()
            ? "Add post content"
            : ""
  const canSave = !requirement && !saving && !backup
  function clearBackup() {
    try {
      localStorage.removeItem(backupKey)
    } catch {
      setBackupError(true)
    }
    setBackup(undefined)
  }
  useEffect(() => {
    try {
      const stored = localStorage.getItem(backupKey)
      if (stored) setBackup(JSON.parse(stored))
    } catch {
      setBackupError(true)
    }
  }, [backupKey])
  useEffect(() => {
    if (!dirty || backup) return
    const persist = () => {
      try {
        localStorage.setItem(backupKey, JSON.stringify({ body, meta, tags, custom }))
        setBackupError(false)
      } catch {
        setBackupError(true)
      }
    }
    const timer = setTimeout(persist, 400)
    window.addEventListener("pagehide", persist)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("pagehide", persist)
    }
  }, [dirty, backup, body, meta, tags, custom, backupKey])
  function edit(value: string) {
    setBody(value)
    changed()
  }
  function changed() {
    mark(true)
    setStatus("")
    setError("")
  }
  function update(fields: Partial<BlogPostFrontmatter>) {
    setMeta((m) => ({ ...m, ...fields }))
    changed()
  }
  useEffect(() => {
    const phone = matchMedia("(max-width: 800px)")
    const adapt = () => {
      if (phone.matches) setView((last) => (last === "Split" ? "Source" : last))
    }
    adapt()
    phone.addEventListener("change", adapt)
    return () => phone.removeEventListener("change", adapt)
  }, [])
  useEffect(() => {
    if (!dirty) return
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault()
      e.returnValue = true
    }
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [dirty])
  async function save(draft: boolean) {
    if (!canSave) return
    setSaving(true)
    setError("")
    try {
      const res = await fetch("/api/dev/blog/save", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "" },
        body: JSON.stringify({ source: source(draft), slug, create: !original }),
      })
      const data = await res.json()
      if (!res.ok) throw Error(data.error)
      setMeta((m) => ({ ...m, draft }))
      mark(false)
      clearBackup()
      setStatus("Saved locally")
      if (!original) router.replace("/dev/editor/" + slug)
      else router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save")
    } finally {
      setSaving(false)
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([source(!!meta.draft)], { type: "text/mdx" }))
    const link = document.createElement("a")
    link.href = url
    link.download = (slug || "post") + ".mdx"
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const sourcePane = <SourceEditor body={body} saving={saving} onChange={edit} />
  const preview = <MdxPreview body={body} meta={meta} />
  const scrolling = useRef<HTMLDivElement>(null)
  const writingPosition = useRef(0)
  function switchView(mode: Mode) {
    if (mode === "Preview" && !previewing) writingPosition.current = scrolling.current?.scrollTop ?? 0
    setPreviewing(mode === "Preview")
    if (mode !== "Preview") setView(mode)
    if (mode !== view || previewing) {
      const top = previewing && mode === view ? writingPosition.current : 0
      requestAnimationFrame(() => scrolling.current?.scrollTo(0, top))
    }
  }
  function unsupported(reason: string) {
    switchView("Source")
    setError("Opened in Source to preserve your MDX. " + reason)
  }
  return (
    <main
      className="editor"
      onKeyDown={(e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
          e.preventDefault()
          if (canSave) save(!!meta.draft)
          else if (requirement) setError(requirement + " to save.")
        }
      }}
    >
      <header className="editor-bar">
        <div className="notebook-nav">
          <span className="brand">Rolilink</span>
          <button
            disabled={saving}
            onClick={() => {
              if (dirty && !confirm("Discard unsaved changes and return to Posts?")) return
              if (dirty) clearBackup()
              router.push("/dev/editor")
            }}
          >
            <ArrowLeft /> Posts
          </button>
        </div>
        <div className="modes" role="group" aria-label="Editor view">
          {modes.map(([mode, Icon]) => (
            <button
              key={mode}
              aria-pressed={(previewing ? "Preview" : view) === mode}
              onClick={() => switchView(mode)}
            >
              <Icon />
              {mode}
            </button>
          ))}
        </div>
        <div className="editor-actions">
          <button title="Download MDX" aria-label="Download MDX" onClick={download}>
            <Download />
            <span>MDX</span>
          </button>
          <button
            className="draft"
            disabled={!canSave}
            title={requirement || "Save as a local draft"}
            onClick={() => save(true)}
          >
            Save draft
          </button>
          <button
            className="publish"
            disabled={!canSave}
            title={requirement || "Write the MDX post locally for the next build"}
            onClick={() => save(false)}
          >
            {meta.draft ? "Publish" : "Save changes"}
          </button>
        </div>
      </header>
      {backup && (
        <div className="editor-notice" role="status">
          Recover unsaved edits to {backup.meta.title || "your new post"}?
          <button
            onClick={() => {
              setMeta(backup.meta)
              setBody(backup.body)
              setTags(backup.tags)
              setCustom(backup.custom)
              setRevision(revision + 1)
              setBackup(undefined)
              changed()
            }}
          >
            Restore
          </button>
          <button onClick={clearBackup}>Discard</button>
        </div>
      )}
      {error && (
        <div role="alert" className="editor-notice">
          {error}
          <button aria-label="Dismiss error" onClick={() => setError("")}>
            <X />
          </button>
        </div>
      )}
      <div className="desk" ref={scrolling} inert={!!backup || saving}>
        {previewing && preview}
        <div className={view === "Write" ? "paper" : "paper source-sheet"} hidden={previewing}>
          <fieldset disabled={saving} className="details">
            <div className="paper-actions">
              <button onClick={() => open("cover")}>
                <ImageIcon />
                {meta.image ? "Replace cover" : "Add cover"}
              </button>
              {meta.image && (
                <button aria-label="Remove cover" onClick={() => update({ image: undefined })}>
                  <X />
                </button>
              )}
              <button aria-expanded={details} onClick={() => toggle(!details)}>
                <SlidersHorizontal /> Details <ChevronDown />
              </button>
              {view === "Write" && <DeskSketch />}
            </div>
            {details && (
              <div className="fields">
                <label>
                  Slug
                  <input
                    disabled={!!original}
                    value={slug}
                    placeholder="post-slug"
                    aria-invalid={invalidSlug}
                    onChange={(e) => {
                      setCustom(e.target.value.toLowerCase() || undefined)
                      changed()
                    }}
                  />
                </label>
                <label>
                  Date
                  <input type="date" value={meta.date} onChange={(e) => update({ date: e.target.value })} />
                </label>
                <label>
                  Category
                  <select value={meta.category} onChange={(e) => update({ category: e.target.value })}>
                    {BLOG_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Tags
                  <input
                    value={tags}
                    onChange={(e) => {
                      setTags(e.target.value)
                      changed()
                    }}
                    placeholder="AI, TypeScript"
                  />
                </label>
                <small className="col-span-full">
                  {slug && invalidSlug
                    ? "Use lowercase letters, numbers and single hyphens. “new” is reserved."
                    : "Publishing saves locally for your next build. Separate tags with commas."}
                </small>
              </div>
            )}
            {meta.image && view === "Write" && <img className="post-cover" src={meta.image} alt="Cover preview" />}
            <textarea
              rows={1}
              aria-label="Post title"
              className="post-title"
              placeholder="Post title"
              value={meta.title}
              onChange={(e) => update({ title: e.target.value.replace(/\n/g, " ") })}
            />
            <textarea
              rows={1}
              aria-label="Excerpt"
              className="excerpt"
              value={meta.excerpt}
              placeholder="Add a short excerpt…"
              onChange={(e) => update({ excerpt: e.target.value })}
            />
          </fieldset>
          {view === "Write" ? (
            <VisualEditor
              key={revision}
              body={body}
              saving={saving}
              onChange={edit}
              onUnsupported={unsupported}
              onError={setError}
            />
          ) : view === "Split" ? (
            <ResizablePanelGroup orientation="horizontal">
              <ResizablePanel defaultSize="50%" minSize="25%">
                {sourcePane}
              </ResizablePanel>
              <ResizableHandle className="w-1 bg-blue-100 hover:bg-blue-500" />
              <ResizablePanel defaultSize="50%" minSize="25%">
                {!previewing && preview}
              </ResizablePanel>
            </ResizablePanelGroup>
          ) : (
            sourcePane
          )}
        </div>
      </div>
      <footer className="editor-status">
        <span role="status">
          {status ? <Check /> : <HardDrive />}
          {saving
            ? "Saving…"
            : dirty
              ? backupError
                ? "Backup unavailable"
                : "Unsaved changes"
              : status || "Local only"}
        </span>
        {original && (
          <a href={"/blog/" + slug} target="_blank" rel="noopener noreferrer">
            View post <ArrowUpRight />
          </a>
        )}
        {dirty && requirement && <small>{requirement} to save</small>}
        <span>
          {words} {words === 1 ? "word" : "words"} · {Math.ceil(words / 200)} min read
        </span>
      </footer>
      <CoverImageDialog
        open={dialog === "cover"}
        onOpenChange={() => open("")}
        currentImage={meta.image}
        onSetCover={(image) => update({ image })}
      />
    </main>
  )
}
