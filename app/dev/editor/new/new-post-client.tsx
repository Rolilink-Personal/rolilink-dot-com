"use client"

import { MdxEditor } from "../components/mdx-editor"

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

export function NewPostClient() {
  return <MdxEditor initialSource={DEFAULT_TEMPLATE} slug={null} mode="new" />
}
