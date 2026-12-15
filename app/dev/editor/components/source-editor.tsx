"use client"

import { useRef, useState } from "react"
import { ImagePlus, Code2, Table2, Workflow, Heading2, Quote, Bold, Italic, Link2, List } from "lucide-react"
import { ImageUploadDialog } from "./image-upload-dialog"
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror"
import { markdown } from "@codemirror/lang-markdown"
import { EditorView } from "@codemirror/view"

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

export function SourceEditor({
  body,
  saving,
  onChange,
}: {
  body: string
  saving: boolean
  onChange: (value: string) => void
}) {
  const editor = useRef<ReactCodeMirrorRef>(null)
  const [upload, setUpload] = useState(false)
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
  return (
    <div className="source-pane">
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
        <button onClick={() => setUpload(true)}>
          <ImagePlus /> Image
        </button>
      </div>
      <CodeMirror
        ref={editor}
        height="100%"
        className="source-code"
        theme="light"
        value={body}
        extensions={extensions}
        basicSetup={{ foldGutter: false, highlightActiveLine: false, lineNumbers: false }}
        placeholder="Start writing in Markdown or insert a block above…"
        onChange={onChange}
        editable={!saving}
      />
      <ImageUploadDialog
        open={upload}
        onOpenChange={setUpload}
        onInsert={(path, alt) => {
          const safeAlt = alt.replace(/[\\[\]{}<>]/g, "\\$&")
          insert("", `![${safeAlt}](${path})`, "", true, true)
        }}
      />
    </div>
  )
}
