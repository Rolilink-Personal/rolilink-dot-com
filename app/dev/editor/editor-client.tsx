"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable-panels"
import { Button } from "@/components/ui/button"
import { Download, Eye, EyeOff, CheckCircle, AlertCircle } from "lucide-react"
import CodeMirror from "@uiw/react-codemirror"
import { markdown } from "@codemirror/lang-markdown"
import ReactMarkdown from "react-markdown"

const DEFAULT_TEMPLATE = `---
title: "Your Post Title"
excerpt: "Brief description for cards and SEO"
date: "${new Date().toISOString().split("T")[0]}"
category: "AI Engineering"
image: "/images/blog/cover.jpg"
featured: false
tags: ["AI", "TypeScript"]
draft: true
---

# Your Blog Post

Start writing your content here...

## Section Title

Your content goes here. You can use **bold**, *italic*, and \`inline code\`.

\`\`\`typescript
const hello = "world";
console.log(hello);
\`\`\`

> A blockquote for emphasis

<MermaidDiagram chart={\`graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Action]
    B -->|No| D[End]
\`} caption="Example Diagram" />

<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Example Video" />
`

interface PreviewData {
  content: string
  frontmatter: Record<string, unknown>
}

export default function EditorClient() {
  const [source, setSource] = useState(DEFAULT_TEMPLATE)
  const [preview, setPreview] = useState<PreviewData | null>(null)
  const [showPreview, setShowPreview] = useState(true)
  const [frontmatterValid, setFrontmatterValid] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  const fetchPreview = useCallback(async (src: string) => {
    try {
      const res = await fetch("/api/dev/preview-mdx", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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

      // Validate frontmatter
      const fm = data.frontmatter
      const isValid = fm && fm.title && fm.excerpt && fm.date && fm.category
      setFrontmatterValid(!!isValid)
    } catch {
      setError("Failed to connect to preview API")
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(() => {
      fetchPreview(source)
    }, 300)

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [source, fetchPreview])

  const handleDownload = () => {
    const blob = new Blob([source], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    const fm = preview?.frontmatter
    const filename = fm?.title
      ? `${String(fm.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.mdx`
      : "post.mdx"
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-4">
          <h1 className="text-white font-semibold text-sm">MDX Editor</h1>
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
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleDownload}
          >
            <Download className="w-4 h-4 mr-1" />
            Download .mdx
          </Button>
        </div>
      </div>

      {/* Editor + Preview */}
      <div className="flex-1 overflow-hidden">
        {showPreview ? (
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={50} minSize={30}>
              <div className="h-full">
                <CodeMirror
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
              <div className="h-full overflow-y-auto bg-white">
                {/* Frontmatter display */}
                {preview?.frontmatter && Object.keys(preview.frontmatter).length > 0 && (
                  <div className="px-8 pt-8 pb-4 border-b border-gray-200">
                    <div className="space-y-2">
                      {preview.frontmatter.title && (
                        <h1 className="text-3xl font-bold text-gray-900">{String(preview.frontmatter.title)}</h1>
                      )}
                      <div className="flex flex-wrap gap-2 text-sm text-gray-500">
                        {preview.frontmatter.date && <span>{String(preview.frontmatter.date)}</span>}
                        {preview.frontmatter.category && (
                          <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">
                            {String(preview.frontmatter.category)}
                          </span>
                        )}
                        {preview.frontmatter.draft && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full text-xs">
                            Draft
                          </span>
                        )}
                      </div>
                      {preview.frontmatter.excerpt && (
                        <p className="text-gray-600 italic">{String(preview.frontmatter.excerpt)}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Content preview */}
                <div className="px-8 py-6 prose prose-lg max-w-none">
                  {error ? (
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <p className="text-red-600 text-sm">{error}</p>
                    </div>
                  ) : preview?.content ? (
                    <ReactMarkdown>{preview.content}</ReactMarkdown>
                  ) : (
                    <p className="text-gray-400">Start typing to see preview...</p>
                  )}
                </div>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        ) : (
          <div className="h-full">
            <CodeMirror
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
    </div>
  )
}
