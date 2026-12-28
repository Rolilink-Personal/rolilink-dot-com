import { localPath } from "@/lib/language"
import { SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

export function GET() {
  const es = SITE_URL + localPath("/", "es")
  const guide = `# Rolando Pérez (Rolilink)

> Senior software engineer based in Panama City, Panama. Rolando has worked remotely with U.S. teams for more than a decade. He builds web apps and AI features with React, TypeScript and Node.

Rolando plans features with his team and reviews the code that agents write. He builds custom skills and MCP servers, improves codebases and verifies changes with automated tests and human review. He also builds AI agents and retrieval-augmented generation (RAG) pipelines.

He speaks English and Spanish. His public contact address is me@rolilink.com.

## English

- [Contract work with U.S. teams](${SITE_URL}/)
- [Coding agents and AI-powered products](${SITE_URL}/#interests-title)
- [Professional experience](${SITE_URL}/#experience)
- [Hello, World](${SITE_URL}/blog/hello-world)
- [Talks and slide decks](${SITE_URL}/talks)

## Español

- [Ingeniería de software e IA en Panamá](${es})
- [Desarrollo con agentes y funciones de IA en productos](${es}#interests-title)
- [Experiencia profesional](${es}#experience)
- [Hola, mundo](${es}/blog/hello-world)
- [Charlas de Panama AIMUG y FLISOL Panamá](${es}/talks)
- [Harness Engineering en 33 diapositivas interactivas](${SITE_URL}/talks/harness-engineering)
- [Curso de fundamentos de inteligencia artificial](${es}/talks/fundamentos-de-ia)

## Optional

- [All public pages](${SITE_URL}/sitemap.xml)
- [Articles via RSS](${SITE_URL}/rss.xml)
`

  return new Response(guide, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
