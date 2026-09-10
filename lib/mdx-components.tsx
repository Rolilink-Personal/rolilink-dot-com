import type { MDXComponents } from "mdx/types"
import { CodeBlock } from "@/components/mdx/code-block"
import { YouTubeEmbed } from "@/components/mdx/youtube-embed"
import { MermaidDiagram } from "@/components/mdx/mermaid-diagram"
import { TweetEmbed } from "@/components/mdx/tweet-embed"
import { LinkedInEmbed } from "@/components/mdx/linkedin-embed"

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-bold text-gray-900 mt-12 mb-6 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mb-4 leading-relaxed text-gray-800">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside mb-4 space-y-2 ml-4">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside mb-4 space-y-2 ml-4">{children}</ol>
  ),
  li: ({ children }) => <li className="text-gray-800">{children}</li>,
  img: ({ src = "/placeholder.svg", alt = "" }) => (
    <span className="block my-8 text-center">
      <img
        src={src}
        alt={alt}
        className="w-full max-w-4xl h-auto mx-auto rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow aspect-[16/9] object-cover"
        data-zoomable="true"
      />
      {alt && (
        <span className="block text-sm text-gray-600 mt-3 italic font-medium">
          {alt}
        </span>
      )}
    </span>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-blue-500 pl-6 italic my-6 text-gray-700 bg-blue-50 py-4 rounded-r-lg">
      {children}
    </blockquote>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-900">{children}</strong>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-blue-500 hover:text-blue-600 underline"
    >
      {children}
    </a>
  ),
  hr: () => <hr className="my-8 border-gray-200" />,
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-200 rounded-lg">
        {children}
      </table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-gray-200 px-4 py-2 bg-gray-50 text-left font-semibold text-gray-900">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-gray-200 px-4 py-2 text-gray-700">
      {children}
    </td>
  ),
  pre: ({ children }) => {
    // Extract props from the code child element
    const codeElement = children as React.ReactElement<{
      className?: string
      children?: string
    }>
    if (codeElement?.props) {
      const className = codeElement.props.className || ""
      const match = /language-(\w+)/.exec(className)
      const code = typeof codeElement.props.children === "string"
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
    return (
      <code className="px-2 py-1 rounded text-sm font-mono text-gray-800 bg-gray-100">
        {children}
      </code>
    )
  },
  // Custom components
  YouTubeEmbed,
  MermaidDiagram,
  TweetEmbed,
  LinkedInEmbed,
  CodeBlock,
}
