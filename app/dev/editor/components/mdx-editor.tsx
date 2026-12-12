"use client"
import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowUpRight,
  ImagePlus,
  ImageIcon,
  ChevronDown,
  Code2,
  Table2,
  Workflow,
  Heading2,
  Quote,
  Bold,
  Italic,
  Link2,
  List,
  Download,
} from "lucide-react"
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror"
import { markdown } from "@codemirror/lang-markdown"
import { EditorView } from "@codemirror/view"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable-panels"
import { MdxPreview } from "./mdx-preview"
import { ImageUploadDialog } from "./image-upload-dialog"
import { CoverImageDialog } from "./cover-image-dialog"
import { BLOG_CATEGORIES, generateSlug, VALID_SLUG } from "@/lib/slug"
import type { BlogPostFrontmatter } from "@/lib/blog"
import "./editor.css"

type Initial = BlogPostFrontmatter & { content: string; slug?: string; readTime?: string }
const extensions = [markdown(), EditorView.lineWrapping]
const commands = [
  ["Heading", Heading2, "## ", "Heading", "", true],
  ["Bold", Bold, "**", "strong text", "**", false],
  ["Italic", Italic, "*", "emphasis", "*", false],
  ["Link", Link2, "[", "link text", "](https://example.com)", false],
  ["Quote", Quote, "> ", "Quote", "", true],
  ["List", List, "- ", "First item", "\n- Second item", true],
  ["Code", Code2, "```typescript\n", 'const message = "Hello, world"', "\n```", true],
  ["Table", Table2, "", "| Name | Value |\n| --- | --- |\n| Item | 42 |", "", true],
  ["Diagram", Workflow, "```mermaid\n", "graph LR\n  A[Draft] --> B[Review] --> C[Publish]", "\n```", true],
] as const

function serialize(meta: BlogPostFrontmatter, content: string) {
  const fields = Object.entries(meta).filter(([, value]) => value !== undefined && value !== "")
  return (
    "---\n" +
    fields.map(([key, value]) => key + ": " + JSON.stringify(value)).join("\n") +
    "\n---\n\n" +
    content
  )
}

export function MdxEditor({ initial }: { initial: Initial }) {
  const router = useRouter()
  const { content, slug: original, readTime, ...fields } = initial
  const editor = useRef<ReactCodeMirrorRef>(null)
  const [body, setBody] = useState(content.replace(/^\r?\n/, ""))
  const [meta, setMeta] = useState<BlogPostFrontmatter>(fields)
  const [tags, setTags] = useState(fields.tags?.join(", ") ?? "")
  const [custom, setCustom] = useState(original)
  const slug = custom ?? generateSlug(meta.title)
  const [view, setView] = useState("Split")
  const [details, toggle] = useState(!original)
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
  const canSave =
    VALID_SLUG.test(slug) &&
    slug !== "new" &&
    meta.title.trim() &&
    meta.excerpt.trim() &&
    meta.date &&
    body.trim() &&
    !saving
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
      if (phone.matches) setView((last) => last === "Split" ? "Write" : last)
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
  function insert(before: string, sample: string, after: string, block: boolean, replace = false) {
    const cm = editor.current?.view
    if (!cm) return
    const { from, to } = cm.state.selection.main
    const value = replace ? sample : cm.state.sliceDoc(from, to) || sample
    const prefix = block && from ? "\n\n" : ""
    const start = from + prefix.length + before.length
    const end = start + value.length
    cm.dispatch({
      changes: { from, to, insert: prefix + before + value + after + (block ? "\n\n" : "") },
      selection: block ? { anchor: end + after.length + 2 } : { anchor: start, head: end },
      scrollIntoView: true,
    })
    cm.focus()
  }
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
  const writer = (
    <CodeMirror
      ref={editor}
      height="100%"
      className="h-full"
      theme="dark"
      value={body}
      extensions={extensions}
      basicSetup={{ foldGutter: false, highlightActiveLine: false, lineNumbers: false }}
      placeholder="Start writing in Markdown or insert a block above…"
      onChange={(value) => {
        setBody(value)
        changed()
      }}
      editable={!saving}
    />
  )
  const preview = <MdxPreview body={body} meta={meta} />
  return (
    <main className="editor">
      <header className="editor-bar">
        <button
          onClick={() => {
            if (!dirty || confirm("Discard unsaved changes?")) router.push("/dev/editor")
          }}
        >
          <ArrowLeft /> Posts
        </button>
        <h1>{original ? "Edit post" : "New post"}</h1>
        <span className="muted mr-auto">{dirty ? "Unsaved" : status || "Local only"}</span>
        {original && (
          <a href={"/blog/" + slug} target="_blank" rel="noopener noreferrer">
            View <ArrowUpRight />
          </a>
        )}
        <button title="Download MDX" aria-label="Download MDX" onClick={download}>
          <Download /> MDX
        </button>
        <button disabled={!canSave} onClick={() => save(true)}>
          Save draft
        </button>
        <button
          className="publish"
          title="Write the MDX post locally for the next build"
          disabled={!canSave}
          onClick={() => save(false)}
        >
          {meta.draft ? "Publish" : "Save changes"}
        </button>
      </header>
      <fieldset disabled={saving} className="details">
        <input
          aria-label="Post title"
          className="post-title"
          placeholder="Post title"
          value={meta.title}
          onChange={(e) => update({ title: e.target.value })}
        />
        <button aria-expanded={details} onClick={() => toggle(!details)}>
          Details <ChevronDown />
        </button>
        {details && (
          <div className="fields">
            <label className="col-span-full">
              Excerpt
              <textarea
                rows={2}
                value={meta.excerpt}
                placeholder="A short summary for the article list"
                onChange={(e) => update({ excerpt: e.target.value })}
              />
            </label>
            <label>
              Slug
              <input
                disabled={!!original}
                value={slug}
                placeholder="post-slug"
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
            <div className="col-span-full flex flex-wrap items-center gap-4">
              <button onClick={() => open("cover")}>
                <ImageIcon />
                {meta.image ? "Replace cover" : "Add cover"}
              </button>
              {meta.image && <button onClick={() => update({ image: undefined })}>Remove cover</button>}
              <small>
                {slug && (!VALID_SLUG.test(slug) || slug === "new")
                  ? "Choose a valid slug other than “new”."
                  : "Title, excerpt, date, slug and body are required. Publishing saves locally for your next build."}
              </small>
            </div>
          </div>
        )}
      </fieldset>
      <div className="toolbar">
        <div className="modes">
          {["Write", "Split", "Preview"].map((v) => (
            <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>
              {v}
            </button>
          ))}
        </div>
        {view !== "Preview" && (
          <div className="tools">
            {commands.map(([label, Icon, before, sample, after, block], i) => (
              <button
                key={label}
                title={label}
                aria-label={label}
                onClick={() => insert(before, sample, after, block)}
              >
                <Icon />
                {i >= 6 && label}
              </button>
            ))}
            <button onClick={() => open("image")}>
              <ImagePlus /> Image
            </button>
          </div>
        )}
      </div>
      {error && (
        <div role="alert" className="bg-rose-950 p-3 text-rose-200 max-h-28 overflow-auto">
          {error}
        </div>
      )}
      <div className="panes">
        {view === "Split" ? (
          <ResizablePanelGroup orientation="horizontal">
            <ResizablePanel defaultSize="50%" minSize="25%">
              {writer}
            </ResizablePanel>
            <ResizableHandle className="w-1 bg-slate-700 hover:bg-blue-500" />
            <ResizablePanel defaultSize="50%" minSize="25%">
              {preview}
            </ResizablePanel>
          </ResizablePanelGroup>
        ) : view === "Write" ? (
          writer
        ) : (
          preview
        )}
      </div>
      <ImageUploadDialog
        open={dialog === "image"}
        onOpenChange={() => open("")}
        onInsert={(md) => insert("", md, "", true, true)}
      />
      <CoverImageDialog
        open={dialog === "cover"}
        onOpenChange={() => open("")}
        currentImage={meta.image}
        onSetCover={(image) => update({ image })}
      />
    </main>
  )
}
