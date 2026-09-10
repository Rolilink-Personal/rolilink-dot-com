"use client"

import { useEffect, useState } from "react"

interface MermaidDiagramProps {
  chart: string
  caption?: string
  theme?: string
}

export function MermaidDiagram({ chart, caption, theme = "default" }: MermaidDiagramProps) {
  const [svg, setSvg] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function render() {
      try {
        const { renderMermaid, THEMES } = await import("beautiful-mermaid")
        // 0.1.x dropped the `theme` render option in favour of explicit DiagramColors;
        // resolve the requested name against THEMES (names it doesn't ship, e.g.
        // "default", fall through to the library's own defaults as before).
        const result = await renderMermaid(chart, THEMES[theme])
        if (!cancelled) {
          setSvg(result)
          setLoading(false)
        }
      } catch {
        if (!cancelled) {
          setError("Failed to render diagram")
          setLoading(false)
        }
      }
    }

    render()

    return () => {
      cancelled = true
    }
  }, [chart, theme])

  if (loading) {
    return (
      <div className="my-8 flex items-center justify-center p-12 bg-gray-50 rounded-lg border border-gray-200">
        <div className="text-gray-400 text-sm">Rendering diagram...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="my-8 p-6 bg-red-50 rounded-lg border border-red-200">
        <p className="text-red-600 text-sm">{error}</p>
        <pre className="mt-2 text-xs text-gray-600 overflow-x-auto">{chart}</pre>
      </div>
    )
  }

  return (
    <div className="my-8">
      <div
        className="flex justify-center bg-white rounded-lg border border-gray-200 p-6 overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {caption && (
        <p className="text-sm text-gray-500 text-center mt-3 italic">{caption}</p>
      )}
    </div>
  )
}
