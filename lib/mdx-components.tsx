import type { MDXComponents } from "mdx/types"
import { CodeBlock } from "@/components/mdx/code-block"
import { YouTubeEmbed } from "@/components/mdx/youtube-embed"
import { MermaidDiagram } from "@/components/mdx/mermaid-diagram"
import { TweetEmbed } from "@/components/mdx/tweet-embed"
import { LinkedInEmbed } from "@/components/mdx/linkedin-embed"

export const mdxComponents: MDXComponents = {
  img: ({ src = "/placeholder.svg", alt = "" }) => (
    <span className="block my-8 text-center">
      <img
        src={src}
        alt={alt}
        className="w-full max-w-4xl h-auto mx-auto rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow object-contain"
        data-zoomable="true"
        role="button"
        tabIndex={0}
      />
      {alt && <span className="block text-sm muted mt-3 italic font-medium">{alt}</span>}
    </span>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto">
      <table className="min-w-full border-collapse border border-slate-200 rounded-lg">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-slate-200 px-4 py-2 bg-blue-50 text-left font-semibold">{children}</th>
  ),
  td: ({ children }) => <td className="border border-slate-200 px-4 py-2 text-slate-700">{children}</td>,
  pre: ({ children }) => {
    // Extract props from the code child element
    const codeElement = children as React.ReactElement<{
      className?: string
      children?: string
    }>
    if (codeElement?.props) {
      const className = codeElement.props.className || ""
      const match = /language-(\w+)/.exec(className)
      const code =
        typeof codeElement.props.children === "string"
          ? codeElement.props.children
          : String(codeElement.props.children || "")

      // Mermaid code blocks → MermaidDiagram component
      if (match?.[1] === "mermaid") {
        return <MermaidDiagram chart={code.trim()} />
      }

      return <CodeBlock language={match?.[1]}>{code}</CodeBlock>
    }
    return <pre className="my-6 rounded-lg overflow-x-auto">{children}</pre>
  },
  code: ({ className, children }) => {
    // Inline code only (block code handled by pre)
    const isBlock = /language-(\w+)/.exec(className || "")
    if (isBlock) {
      // This will be handled by the <pre> override
      return <code className={className}>{children}</code>
    }
    return <code className="px-2 py-1 rounded text-sm font-mono text-blue-800 bg-blue-50">{children}</code>
  },
  // Custom components
  YouTubeEmbed,
  MermaidDiagram,
  TweetEmbed,
  LinkedInEmbed,
  CodeBlock,
}
