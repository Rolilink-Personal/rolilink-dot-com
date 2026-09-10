"use client"

import { useState, useEffect } from "react"
import * as runtime from "react/jsx-runtime"
import { run } from "@mdx-js/mdx"
import type { MDXComponents } from "mdx/types"
import { mdxComponents } from "@/lib/mdx-components"

interface MdxPreviewProps {
  code: string | null
  frontmatter: Record<string, unknown> | null
  error: string | null
}

// MDX modules compiled with `outputFormat: "function-body"` render through the
// `components` prop; the compiled default export takes exactly that shape.
type MdxContentComponent = React.ComponentType<{ components?: MDXComponents }>

export function MdxPreview({ code, frontmatter, error }: MdxPreviewProps) {
  const [Content, setContent] = useState<MdxContentComponent | null>(null)
  const [runError, setRunError] = useState<string | null>(null)

  useEffect(() => {
    if (!code) {
      setContent(null)
      setRunError(null)
      return
    }

    let cancelled = false

    async function evaluate() {
      try {
        const mod = await run(code!, {
          ...runtime,
          baseUrl: window.location.origin,
        })
        if (!cancelled) {
          setContent(() => mod.default)
          setRunError(null)
        }
      } catch (err) {
        if (!cancelled) {
          setRunError(err instanceof Error ? err.message : "Failed to render MDX")
          setContent(null)
        }
      }
    }

    evaluate()
    return () => { cancelled = true }
  }, [code])

  const displayError = error || runError

  return (
    <div className="h-full overflow-y-auto bg-white">
      {/* Frontmatter display */}
      {frontmatter && Object.keys(frontmatter).length > 0 && (
        <div className="px-8 pt-8 pb-4 border-b border-gray-200">
          <div className="space-y-2">
            {Boolean(frontmatter.title) && (
              <h1 className="text-3xl font-bold text-gray-900">{String(frontmatter.title)}</h1>
            )}
            <div className="flex flex-wrap gap-2 text-sm text-gray-500">
              {Boolean(frontmatter.date) && <span>{String(frontmatter.date)}</span>}
              {Boolean(frontmatter.category) && (
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">
                  {String(frontmatter.category)}
                </span>
              )}
              {Boolean(frontmatter.draft) && (
                <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full text-xs">
                  Draft
                </span>
              )}
            </div>
            {Boolean(frontmatter.excerpt) && (
              <p className="text-gray-600 italic">{String(frontmatter.excerpt)}</p>
            )}
          </div>
        </div>
      )}

      {/* Content preview */}
      <div className="px-8 py-6 prose prose-lg max-w-none">
        {displayError ? (
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <p className="text-red-600 text-sm">{displayError}</p>
          </div>
        ) : Content ? (
          <Content components={mdxComponents} />
        ) : (
          <p className="text-gray-400">Start typing to see preview...</p>
        )}
      </div>
    </div>
  )
}
