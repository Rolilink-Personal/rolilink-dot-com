"use client"

import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, Clock, ArrowLeft, X, Linkedin, Link as LinkIcon } from "lucide-react"
import { siX, siFacebook } from "simple-icons"
import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { useState, use } from "react"

// Simple Icons Components
function XIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siX.path} />
    </svg>
  )
}



function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siFacebook.path} />
    </svg>
  )
}

// Image Modal Component
function ImageModal({ src, alt, isOpen, onClose }: { src: string; alt: string; isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="relative max-w-4xl max-h-full">
        <button onClick={onClose} className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors">
          <X className="w-8 h-8" />
        </button>
        <img
          src={src || "/placeholder.svg"}
          alt={alt}
          className="max-w-full max-h-full object-contain rounded-lg"
          onClick={(e) => e.stopPropagation()}
        />
        {alt && <div className="absolute -bottom-10 left-0 right-0 text-white text-center text-sm">{alt}</div>}
      </div>
    </div>
  )
}

// Sample article data - in a real app, this would come from a CMS or database
const articles = {
  "building-ai-powered-coding-tools": {
    id: 1,
    title: "Building AI-Powered Coding Tools: A Developer's Journey",
    excerpt:
      "Exploring the transition from traditional web development to AI engineering and the tools that are shaping the future of software development.",
    content: `# Introduction

The world of software development is rapidly evolving, and artificial intelligence is at the forefront of this transformation. As a developer with over 12 years of experience in traditional web development, I've recently embarked on an exciting journey into AI engineering, specifically focusing on building AI-powered coding tools.

![AI Development Workflow](/placeholder.svg?height=300&width=600&text=AI+Development+Workflow)
*Figure 1: Modern AI-powered development workflow showing the integration of traditional coding with AI assistance*

## The Shift from Traditional Development

For years, I've been working with React, TypeScript, and Node.js, building everything from small startup MVPs to enterprise-level applications. However, the emergence of powerful AI models like GPT-4, Claude, and specialized coding models has opened up entirely new possibilities for how we approach software development.

### Why AI-Powered Coding Tools Matter

AI-powered coding tools are not just about automating repetitive tasks—they're about fundamentally changing how we think about problem-solving in software development:

- **Enhanced Productivity**: AI can help generate boilerplate code, suggest optimizations, and even write entire functions based on natural language descriptions.
- **Learning Acceleration**: These tools can explain complex code, suggest best practices, and help developers learn new technologies faster.
- **Code Quality**: AI can identify potential bugs, security vulnerabilities, and performance issues before they make it to production.

![AI Tools Comparison](/placeholder.svg?height=400&width=700&text=AI+Tools+Comparison+Chart)
*Figure 2: Comparison of different AI coding tools and their capabilities*

## My Learning Journey

### Starting with the Basics

My journey began with understanding the fundamentals of AI and machine learning. Coming from a web development background, I had to familiarize myself with:

1. **Large Language Models (LLMs)**: Understanding how models like GPT-4 and Claude work
2. **Prompt Engineering**: Learning how to craft effective prompts to get desired outputs
3. **AI APIs**: Working with OpenAI, Anthropic, and other AI service providers

### Building My First AI Tool

My first project was a simple code review assistant that could:
- Analyze code for potential improvements
- Suggest better variable names and function structures
- Identify potential security vulnerabilities
- Provide explanations for complex code sections

\`\`\`typescript
// Example of AI-powered code analysis
async function analyzeCode(codeSnippet: string) {
  const prompt = \`
    Analyze the following code and provide suggestions for improvement:
    
    \${codeSnippet}
    
    Focus on:
    - Code quality and readability
    - Performance optimizations
    - Security considerations
    - Best practices
  \`;
  
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
  });
  
  return response.choices[0].message.content;
}
\`\`\`

## Key Technologies and Tools

### AI Frameworks and Libraries

- **LangChain**: For building complex AI applications with multiple components
- **LangGraph**: For creating stateful, multi-actor applications with LLMs
- **OpenAI API**: For accessing GPT models
- **Anthropic Claude**: For more nuanced and safer AI interactions

![Technology Stack](/placeholder.svg?height=350&width=650&text=AI+Technology+Stack)
*Figure 3: The technology stack used in modern AI-powered development tools*

### Development Stack

- **TypeScript**: For type-safe AI application development
- **Node.js**: For building AI-powered backend services
- **React**: For creating intuitive user interfaces for AI tools
- **Vector Databases**: For implementing RAG (Retrieval-Augmented Generation) systems

## Challenges and Solutions

### Challenge 1: Context Management

One of the biggest challenges in building AI coding tools is managing context effectively. Code files can be large, and AI models have token limits.

**Solution**: Implemented intelligent code chunking and context selection algorithms that identify the most relevant code sections for analysis.

### Challenge 2: Accuracy and Reliability

AI models can sometimes provide incorrect or suboptimal suggestions.

**Solution**: Built validation layers and feedback mechanisms to improve accuracy over time, and always provide explanations for AI suggestions.

### Challenge 3: Integration with Existing Workflows

Developers have established workflows and tools they're comfortable with.

**Solution**: Created plugins and extensions for popular IDEs like VS Code, and built CLI tools that integrate seamlessly with existing development processes.

![Integration Architecture](/placeholder.svg?height=300&width=600&text=IDE+Integration+Architecture)
*Figure 4: Architecture showing how AI tools integrate with existing development environments*

## Real-World Applications

### Code Generation Assistant

I built a tool that can generate entire React components based on natural language descriptions:

\`\`\`typescript
// Input: "Create a responsive card component with image, title, description, and action button"
// Output: Fully functional React component with TypeScript types and Tailwind CSS styling
\`\`\`

### Automated Code Review

Developed a system that automatically reviews pull requests and provides detailed feedback on:
- Code quality and maintainability
- Performance implications
- Security considerations
- Adherence to team coding standards

### Documentation Generator

Created a tool that automatically generates comprehensive documentation for codebases, including:
- API documentation
- Component usage examples
- Architecture diagrams
- Setup and deployment guides

## Lessons Learned

### 1. Start Small and Iterate

Don't try to build the ultimate AI coding tool from day one. Start with simple, focused tools that solve specific problems, then gradually expand their capabilities.

### 2. Human-AI Collaboration is Key

The best AI coding tools don't replace developers—they augment human capabilities. Focus on building tools that enhance developer productivity rather than trying to automate everything.

### 3. Context is Everything

The quality of AI-generated code heavily depends on the context provided. Invest time in building systems that can understand and maintain context effectively.

### 4. Continuous Learning

The AI field is evolving rapidly. Stay updated with the latest models, techniques, and best practices. What works today might be outdated in six months.

## Future Directions

### Advanced Code Understanding

Working on tools that can understand entire codebases and their architectural patterns, enabling more sophisticated refactoring and optimization suggestions.

### Personalized AI Assistants

Developing AI assistants that learn from individual developer preferences and coding styles to provide more personalized suggestions.

### Multi-Modal Development

Exploring tools that can work with not just code, but also design mockups, documentation, and other development artifacts.

![Future Vision](/placeholder.svg?height=400&width=700&text=Future+of+AI+Development)
*Figure 5: Vision of future AI-powered development environments with multi-modal capabilities*

## Conclusion

The transition from traditional web development to AI engineering has been challenging but incredibly rewarding. AI-powered coding tools have the potential to revolutionize how we build software, making development more efficient, accessible, and enjoyable.

For developers considering this journey, my advice is simple: start experimenting. Build small tools, learn from the process, and gradually expand your AI toolkit. The future of software development is being written now, and there's never been a better time to be part of it.

The key is to remember that AI is not here to replace developers—it's here to make us better at what we do. By embracing these tools and learning to work alongside AI, we can focus on what we do best: solving complex problems and building amazing software that makes a difference in people's lives.`,
    date: "2024-12-14",
    readTime: "8 min read",
    category: "AI Powered Coding",
    featured: true,
    slug: "building-ai-powered-coding-tools",
  },
  "evolution-of-frontend-architecture": {
    id: 2,
    title: "The Evolution of Frontend Architecture: From jQuery to Modern React",
    excerpt:
      "A retrospective look at how frontend development has evolved over the past 12 years, from the jQuery era to modern React applications.",
    content: `# The Evolution of Frontend Architecture

Frontend development has undergone a dramatic transformation over the past decade. As someone who has been building web applications for over 12 years, I've witnessed firsthand the evolution from simple jQuery-powered websites to complex, state-managed React applications.

![Frontend Evolution Timeline](/placeholder.svg?height=300&width=700&text=Frontend+Evolution+Timeline)
*Figure 1: Timeline showing the evolution of frontend frameworks from 2010 to 2024*

## The jQuery Era (2010-2015)

When I started my career, jQuery was the king of frontend development. It solved the major pain points of the time:

- Cross-browser compatibility issues
- DOM manipulation complexity
- AJAX request handling

\`\`\`javascript
// Typical jQuery code from 2012
$(document).ready(function() {
  $('#submit-button').click(function() {
    $.ajax({
      url: '/api/data',
      type: 'POST',
      data: $('#form').serialize(),
      success: function(response) {
        $('#result').html(response);
      }
    });
  });
});
\`\`\`

While jQuery was powerful for its time, it had limitations:
- No clear architecture for large applications
- Difficult state management
- Spaghetti code in complex applications

![jQuery Architecture](/placeholder.svg?height=250&width=600&text=jQuery+Architecture+Diagram)
*Figure 2: Traditional jQuery-based application architecture showing direct DOM manipulation*

## The Rise of MVC Frameworks (2013-2016)

As applications grew more complex, the need for better architecture became apparent. Frameworks like Backbone.js, Angular.js, and Ember.js introduced MVC patterns to frontend development.

### Angular.js: The Game Changer

Angular.js brought several revolutionary concepts:
- Two-way data binding
- Dependency injection
- Directives for reusable components

However, it also introduced complexity and performance issues that would later be addressed by newer frameworks.

## The React Revolution (2016-Present)

React fundamentally changed how we think about frontend development:

### Component-Based Architecture

\`\`\`jsx
// Modern React component
function UserCard({ user }) {
  const [isFollowing, setIsFollowing] = useState(false);
  
  return (
    <div className="user-card">
      <img src={user.avatar || "/placeholder.svg"} alt={user.name} />
      <h3>{user.name}</h3>
      <button onClick={() => setIsFollowing(!isFollowing)}>
        {isFollowing ? 'Unfollow' : 'Follow'}
      </button>
    </div>
  );
}
\`\`\`

![React Component Tree](/placeholder.svg?height=350&width=650&text=React+Component+Tree)
*Figure 3: React component tree structure showing hierarchical component relationships*

### Key Innovations

1. **Virtual DOM**: Efficient rendering and updates
2. **Unidirectional Data Flow**: Predictable state management
3. **JSX**: Declarative UI description
4. **Hooks**: Functional component state and lifecycle

## Modern Frontend Architecture

Today's frontend applications are sophisticated systems with:

### State Management
- Redux for complex applications
- Context API for simpler state sharing
- Zustand and Jotai for modern alternatives

### Build Tools
- Webpack for bundling
- Vite for faster development
- ESBuild for lightning-fast builds

### TypeScript Integration
Type safety has become essential for large applications:

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  preferences: UserPreferences;
}

function UserProfile({ user }: { user: User }) {
  // Type-safe component implementation
}
\`\`\`

![Modern Architecture](/placeholder.svg?height=400&width=800&text=Modern+Frontend+Architecture)
*Figure 4: Modern frontend architecture with state management, build tools, and type safety*

## Looking Forward

The frontend landscape continues to evolve:

### Server-Side Rendering Renaissance
- Next.js for React applications
- Nuxt.js for Vue applications
- SvelteKit for Svelte applications

### Edge Computing
- Vercel Edge Functions
- Cloudflare Workers
- AWS Lambda@Edge

### AI-Powered Development
- GitHub Copilot for code generation
- AI-powered testing tools
- Automated accessibility improvements

## Conclusion

The evolution from jQuery to modern React represents more than just technological progress—it reflects our growing understanding of how to build maintainable, scalable frontend applications.

The key lessons from this journey:
1. **Architecture matters** as applications grow
2. **Developer experience** drives adoption
3. **Performance** remains crucial
4. **Type safety** prevents bugs at scale

As we look to the future, the principles of component-based architecture, type safety, and developer experience will continue to guide frontend development, even as new tools and frameworks emerge.`,
    date: "2024-11-28",
    readTime: "12 min read",
    category: "Frontend Engineering",
    featured: false,
    slug: "evolution-of-frontend-architecture",
    image: "/placeholder.svg?height=400&width=800&text=Frontend+Evolution",
  },
}

// Get category color function
const getCategoryColor = (category: string) => {
  const colors = {
    "AI Engineering": "bg-purple-100 text-purple-800",
    "Remote Work": "bg-green-100 text-green-800",
    Insights: "bg-orange-100 text-orange-800",
    "AI Powered Coding": "bg-blue-100 text-blue-800",
    "Frontend Engineering": "bg-cyan-100 text-cyan-800",
    "Backend Engineering": "bg-red-100 text-red-800",
    Others: "bg-gray-100 text-gray-800",
  }
  return colors[category] || "bg-gray-100 text-gray-800"
}

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null)
  const [copySuccess, setCopySuccess] = useState(false)
  const [showCopyTooltip, setShowCopyTooltip] = useState(false)
  
  // Unwrap params Promise using React.use()
  const { slug } = use(params)
  const article = articles[slug as keyof typeof articles]

  if (!article) {
    notFound()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short", // Changed from "long" to "short"
      day: "numeric",
    })
  }

  const shareUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/blog/${article.slug}`

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopySuccess(true)
      setShowCopyTooltip(true)
      setTimeout(() => {
        setCopySuccess(false)
        setShowCopyTooltip(false)
      }, 2000) // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy: ', err)
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = shareUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopySuccess(true)
      setShowCopyTooltip(true)
      setTimeout(() => {
        setCopySuccess(false)
        setShowCopyTooltip(false)
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Article Header */}
      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {/* Back to Blog */}
          <Link href="/blog" className="inline-flex items-center text-blue-500 hover:text-blue-600 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Articles
          </Link>

          {/* Article Title */}
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">{article.title}</h1>

          {/* Article Excerpt */}
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">{article.excerpt}</p>

          {/* Article Meta Info */}
          <div className="border-t border-b border-gray-200 py-6 mb-8">
            {/* Mobile Layout */}
            <div className="block md:hidden space-y-4">
              {/* Category Tag */}
              <div className="flex justify-center">
                <span className={`text-sm px-4 py-2 rounded-full font-medium ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
              </div>

              {/* Date and Reading Time */}
              <div className="flex flex-col space-y-3">
                <div className="flex items-center justify-center text-gray-500">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium text-base">{formatDate(article.date)}</span>
                </div>
                <div className="flex items-center justify-center text-gray-500">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium text-base">{article.readTime}</span>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center justify-center space-x-4 pt-2 relative">
                <Button
                  size="lg"
                  className="bg-black hover:bg-gray-800 text-white px-4 py-3"
                  onClick={() =>
                    window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=${article.title}`, "_blank")
                  }
                >
                  <XIcon className="w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-3"
                  onClick={() =>
                    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, "_blank")
                  }
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3"
                  onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, "_blank")}
                >
                  <FacebookIcon className="w-5 h-5" />
                </Button>
                <div className="relative">
                  <Button
                    size="lg"
                    className={`transition-colors px-4 py-3 ${
                      copySuccess 
                        ? "bg-green-600 hover:bg-green-700 text-white" 
                        : "bg-gray-600 hover:bg-gray-700 text-white"
                    }`}
                    onClick={copyToClipboard}
                  >
                    <LinkIcon className="w-5 h-5" />
                  </Button>
                  {/* Copy success tooltip */}
                  {showCopyTooltip && (
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-md shadow-lg whitespace-nowrap z-10 animate-in fade-in duration-200">
                      Link copied to your clipboard!
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <span className={`text-sm px-4 py-2 rounded-full font-medium ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
                <div className="flex items-center text-gray-500">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">{formatDate(article.date)}</span>
                </div>
                <div className="flex items-center text-gray-500">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium">{article.readTime}</span>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center space-x-3">
                <Button
                  size="sm"
                  className="bg-black hover:bg-gray-800 text-white"
                  onClick={() =>
                    window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=${article.title}`, "_blank")
                  }
                >
                  <XIcon className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  className="bg-blue-700 hover:bg-blue-800 text-white"
                  onClick={() =>
                    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, "_blank")
                  }
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, "_blank")}
                >
                  <FacebookIcon className="w-4 h-4" />
                </Button>
                <div className="relative">
                  <Button
                    size="sm"
                    className={`transition-colors ${
                      copySuccess 
                        ? "bg-green-600 hover:bg-green-700 text-white" 
                        : "bg-gray-600 hover:bg-gray-700 text-white"
                    }`}
                    onClick={copyToClipboard}
                  >
                    <LinkIcon className="w-4 h-4" />
                  </Button>
                  {/* Copy success tooltip */}
                  {showCopyTooltip && (
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-md shadow-lg whitespace-nowrap z-10 animate-in fade-in duration-200">
                      Link copied to your clipboard!
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Image */}
      <section className="px-6">
        <div className="max-w-4xl mx-auto">
          <img
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold text-gray-900 mt-12 mb-6 first:mt-0">{children}</h1>
                ),
                h2: ({ children }) => <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">{children}</h2>,
                h3: ({ children }) => <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{children}</h3>,
                p: ({ children, node }) => {
                  // Check if paragraph contains only an image
                  const hasOnlyImage = node?.children?.length === 1 && node.children[0]?.tagName === "img"

                  if (hasOnlyImage) {
                    // Return the image directly without wrapping in p tag
                    return <>{children}</>
                  }

                  // Check if paragraph contains an image among other content
                  const hasImage = node?.children?.some((child: any) => child.tagName === "img")
                  
                  if (hasImage) {
                    // For paragraphs with images, use a div instead of p to avoid nesting issues
                    return <div className="mb-4 text-gray-800 leading-relaxed">{children}</div>
                  }

                  return <p className="mb-4 text-gray-800 leading-relaxed">{children}</p>
                },
                ul: ({ children }) => <ul className="list-disc list-inside mb-4 space-y-2 ml-4">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal list-inside mb-4 space-y-2 ml-4">{children}</ol>,
                li: ({ children }) => <li className="text-gray-800">{children}</li>,
                img: ({ src, alt }) => (
                  <div className="my-8 text-center">
                    <img
                      src={src || "/placeholder.svg"}
                      alt={alt || ""}
                      className="w-full max-w-4xl h-auto mx-auto rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow aspect-[16/9] object-cover"
                      onClick={() => setModalImage({ src: src || "/placeholder.svg", alt: alt || "" })}
                    />
                    {alt && <div className="text-sm text-gray-600 mt-3 italic font-medium">{alt}</div>}
                  </div>
                ),
                code: ({ node, inline, className, children, ...props }) => {
                  const match = /language-(\w+)/.exec(className || "")
                  return !inline && match ? (
                    <SyntaxHighlighter
                      language={match[1]}
                      PreTag="div"
                      className="rounded-lg my-6"
                      {...props}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  ) : (
                    <code className="px-2 py-1 rounded text-sm font-mono text-gray-800 bg-gray-100" {...props}>
                      {children}
                    </code>
                  )
                },
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-blue-500 pl-6 italic my-6 text-gray-700 bg-blue-50 py-4 rounded-r-lg">
                    {children}
                  </blockquote>
                ),
                strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
              }}
            >
              {article.content}
            </ReactMarkdown>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <ImageModal
        src={modalImage?.src || ""}
        alt={modalImage?.alt || ""}
        isOpen={!!modalImage}
        onClose={() => setModalImage(null)}
      />

      <Footer />
    </div>
  )
}
