
import type { MDXComponents } from "mdx/types"
import { useImageModal } from "@/components/image-modal-context"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"

export function useMDXComponents(components: MDXComponents): MDXComponents {
  const setModalImage = useImageModal()

  return {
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
      <div className="my-8 text-center">
        <img
          src={src}
          alt={alt}
          className="w-full max-w-4xl h-auto mx-auto rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow aspect-[16/9] object-cover"
          onClick={() => setModalImage({ src, alt })}
        />
        {alt && (
          <div className="text-sm text-gray-600 mt-3 italic font-medium">
            {alt}
          </div>
        )}
      </div>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-blue-500 pl-6 italic my-6 text-gray-700 bg-blue-50 py-4 rounded-r-lg">
        {children}
      </blockquote>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-gray-900">{children}</strong>
    ),
    code: ({ className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || "")
      return match ? (
        <SyntaxHighlighter
          language={match[1]}
          PreTag="div"
          className="rounded-lg my-6"
          {...props}
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      ) : (
        <code
          className="px-2 py-1 rounded text-sm font-mono text-gray-800 bg-gray-100"
          {...props}
        >
          {children}
        </code>
      )
    },
    ...components,
  }
}
