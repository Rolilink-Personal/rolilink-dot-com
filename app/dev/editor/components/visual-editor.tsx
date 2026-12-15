"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import {
  realmPlugin,
  addImportVisitor$,
  UnrecognizedMarkdownConstructError,
  MDXEditor,
  BlockTypeSelect,
  UndoRedo,
  Separator,
  ListsToggle,
  GenericJsxEditor,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  linkPlugin,
  linkDialogPlugin,
  imagePlugin,
  tablePlugin,
  thematicBreakPlugin,
  codeBlockPlugin,
  codeMirrorPlugin,
  jsxPlugin,
  markdownShortcutPlugin,
  toolbarPlugin,
  useCellValue,
  usePublisher,
  applyFormat$,
  currentFormat$,
  openLinkEditDialog$,
  insertCodeBlock$,
  insertTable$,
  insertThematicBreak$,
  insertImage$,
  editorInTable$,
  rootEditor$,
  IS_BOLD,
  IS_ITALIC,
  IS_STRIKETHROUGH,
  IS_CODE,
  type JsxComponentDescriptor,
} from "@mdxeditor/editor"
import {
  Bold,
  Italic,
  Strikethrough,
  Link2,
  Code,
  CodeXml,
  ImagePlus,
  Table2,
  Workflow,
  Minus,
  Plus,
} from "lucide-react"
import { DiagramBlock, DiagramComponent } from "./diagram-editor"
import { ImageUploadDialog } from "./image-upload-dialog"
import { uploadImage } from "./upload"
import "@mdxeditor/editor/style.css"

const components: JsxComponentDescriptor[] = [
  ["YouTubeEmbed", "videoId", "title"],
  ["TweetEmbed", "id"],
  ["LinkedInEmbed", "postUrl"],
  ["MermaidDiagram", "chart", "caption", "theme"],
  ["CodeBlock", "language"],
].map(([name, ...attributes]) => ({
  name,
  kind: "flow",
  props: attributes.map((name) => ({ name, type: "string" })),
  hasChildren: name === "CodeBlock",
  Editor: name === "MermaidDiagram" ? DiagramComponent : GenericJsxEditor,
}))

const formats = [
  ["Bold", Bold, "bold", IS_BOLD],
  ["Italic", Italic, "italic", IS_ITALIC],
  ["Strikethrough", Strikethrough, "strikethrough", IS_STRIKETHROUGH],
  ["Inline code", Code, "code", IS_CODE],
] as const

function TextTools() {
  const format = useCellValue(currentFormat$)
  const apply = usePublisher(applyFormat$)
  const link = usePublisher(openLinkEditDialog$)
  return (
    <>
      {formats.map(([label, Icon, name, flag]) => (
        <button
          key={name}
          title={label}
          aria-label={label}
          aria-pressed={!!(format & flag)}
          onPointerDown={(e) => e.preventDefault()}
          onClick={() => apply(name)}
        >
          <Icon />
        </button>
      ))}
      <button title="Link" aria-label="Link" onPointerDown={(e) => e.preventDefault()} onClick={() => link()}>
        <Link2 />
      </button>
    </>
  )
}

function BlockTools({ image }: { image: () => void }) {
  const code = usePublisher(insertCodeBlock$)
  const table = usePublisher(insertTable$)
  const divider = usePublisher(insertThematicBreak$)
  const inTable = useCellValue(editorInTable$)
  const blocks = [
    ["Image", ImagePlus, image],
    ["Code", CodeXml, () => code({ language: "ts", code: "" })],
    ["Table", Table2, () => table({ rows: 3, columns: 2 })],
    [
      "Diagram",
      Workflow,
      () => code({ language: "mermaid", code: "graph LR\n  A[Draft] --> B[Review] --> C[Publish]" }),
    ],
    ["Divider", Minus, () => divider()],
  ] as const
  return blocks.map(([label, Icon, insert]) => (
    <button
      key={label}
      title={label}
      aria-label={label}
      disabled={inTable}
      onPointerDown={(e) => e.preventDefault()}
      onClick={insert}
    >
      <Icon />
    </button>
  ))
}

// Render alongside the writing surface so the tools scroll with the selection.
function ContextTools({ image }: { image: () => void }) {
  const editor = useCellValue(rootEditor$)
  const [editable, setEditable] = useState<HTMLElement | null>(null)
  useEffect(() => editor?.registerRootListener((root) => setEditable(root)), [editor])
  const [position, setPosition] = useState<{ top: number; left: number; empty: boolean }>()
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    if (!editable) return
    function place() {
      const selection = window.getSelection()
      const node = selection?.anchorNode
      setExpanded(false)
      setPosition(undefined)
      if (!editable || !selection?.rangeCount || !node || document.activeElement !== editable) return
      const root = editable.getBoundingClientRect()
      if (selection.isCollapsed) {
        const line = node instanceof Element ? node : node.parentElement
        if (
          line?.matches("p") &&
          line.parentElement === editable &&
          !line.textContent &&
          !line.querySelector("img")
        ) {
          setPosition({ top: line.getBoundingClientRect().top - root.top, left: 0, empty: true })
        }
      } else if (editable.contains(node) && selection.toString().trim()) {
        const rect = selection.getRangeAt(0).getBoundingClientRect()
        const center = rect.left - root.left + rect.width / 2
        const toolbar = editable.closest(".notebook-editor")?.querySelector(".mdxeditor-toolbar")
        const below = rect.top - (toolbar?.getBoundingClientRect().bottom ?? 0) < 54 && rect.height < 100
        setPosition({
          top: (below ? rect.bottom + 58 : rect.top) - root.top,
          left: Math.max(96, Math.min(root.width - 96, center)),
          empty: false,
        })
      }
    }
    function dismiss() {
      setPosition(undefined)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setExpanded(false)
    }
    document.addEventListener("selectionchange", place)
    editable.addEventListener("blur", dismiss)
    editable.addEventListener("keydown", escape)
    window.addEventListener("resize", place)
    return () => {
      document.removeEventListener("selectionchange", place)
      editable.removeEventListener("blur", dismiss)
      editable.removeEventListener("keydown", escape)
      window.removeEventListener("resize", place)
    }
  }, [editable])
  if (!position || !editable?.parentElement) return null
  const { top, left, empty } = position
  return createPortal(
    <div
      className={empty ? "line-tools" : "selection-tools"}
      style={{ top, left }}
      role="group"
      aria-label={empty ? "Insert a block" : "Format selection"}
    >
      {empty ? (
        <>
          <button
            aria-label="Add block"
            aria-expanded={expanded}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => setExpanded(!expanded)}
          >
            <Plus />
          </button>
          {expanded && (
            <div className="block-menu" onClick={() => setExpanded(false)}>
              <BlockTools image={image} />
            </div>
          )}
        </>
      ) : (
        <TextTools />
      )}
    </div>,
    editable.parentElement,
  )
}

function Tools() {
  const [uploading, setUploading] = useState(false)
  const insert = usePublisher(insertImage$)
  const editor = useCellValue(rootEditor$)
  const image = () => setUploading(true)
  return (
    <>
      <UndoRedo />
      <Separator />
      <BlockTypeSelect />
      <Separator />
      <TextTools />
      <Separator />
      <ListsToggle options={["bullet", "number"]} />
      <Separator />
      <BlockTools image={image} />
      <ContextTools image={image} />
      <ImageUploadDialog
        open={uploading}
        onOpenChange={setUploading}
        onInsert={(src, altText) => {
          requestAnimationFrame(() =>
            editor?.focus(() => insert({ src, altText }), { defaultSelection: "rootEnd" }),
          )
        }}
      />
    </>
  )
}

// The default MDX visitor drops standalone module statements during serialization.
const preserveModules = realmPlugin({
  init(realm) {
    realm.pub(addImportVisitor$, {
      testNode: "mdxjsEsm",
      priority: 100,
      visitNode() {
        throw new UnrecognizedMarkdownConstructError("Edit imports and exports in Source.")
      },
    })
  },
})

const plugins = [
  preserveModules(),
  headingsPlugin(),
  listsPlugin(),
  quotePlugin(),
  linkPlugin(),
  linkDialogPlugin(),
  thematicBreakPlugin(),
  tablePlugin(),
  codeBlockPlugin({
    codeBlockEditorDescriptors: [
      { priority: 10, match: (language) => language === "mermaid", Editor: DiagramBlock },
    ],
  }),
  codeMirrorPlugin({
    codeBlockLanguages: {
      "": "Plain text",
      ts: "TypeScript",
      tsx: "TSX",
      js: "JavaScript",
      jsx: "JSX",
      html: "HTML",
      css: "CSS",
      json: "JSON",
      bash: "Bash",
      python: "Python",
      sql: "SQL",
      mermaid: "Mermaid",
    },
  }),
  jsxPlugin({ jsxComponentDescriptors: components }),
  markdownShortcutPlugin(),
  toolbarPlugin({ toolbarContents: () => <Tools /> }),
]

interface Props {
  body: string
  saving: boolean
  onChange: (value: string) => void
  onUnsupported: (message: string) => void
  onError: (message: string) => void
}

export default function VisualEditor({ body, saving, onChange, onUnsupported, onError }: Props) {
  return (
    <MDXEditor
      markdown={body}
      className="notebook-editor"
      contentEditableClassName="reading prose-input"
      placeholder="Tell your story…"
      readOnly={saving}
      translation={(key, fallback, values) =>
        key === "contentArea.editableMarkdown"
          ? "Post body"
          : fallback.replace(/{{(\w+)}}/g, (_, name) => String(values?.[name] ?? ""))
      }
      toMarkdownOptions={{ bullet: "-", listItemIndent: "one", rule: "-" }}
      onChange={(value, initial) => {
        if (!initial) onChange(value)
      }}
      onError={({ error }) => queueMicrotask(() => onUnsupported(error))}
      plugins={[
        ...plugins,
        imagePlugin({
          disableImageResize: true,
          imageUploadHandler: async (file) => {
            try {
              return (await uploadImage(file)).path
            } catch (error) {
              onError(error instanceof Error ? error.message : "Image upload failed")
              throw error
            }
          },
        }),
      ]}
    />
  )
}
