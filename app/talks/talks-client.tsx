"use client"

import { Play, Presentation } from "lucide-react"
import { Cover } from "@/components/cover"
import { Collection } from "@/components/collection"
import { categoryLabel, formatDate } from "@/lib/language"
import { useLanguage } from "@/components/language"
import { talksFor } from "@/content/talks"

function DeckLink({ href, label }: { href: string; label?: string }) {
  // The local player is a standalone document, so use native navigation.
  const { t } = useLanguage()
  const external = href.startsWith("https://")
  return (
    <a
      href={href}
      className="text-link"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <Presentation /> {label ?? t("View slides", "Ver diapositivas")}
    </a>
  )
}

export default function TalksClient() {
  const { lang, t } = useLanguage()
  return (
    <Collection
      scene="meetup"
      title={t("Talks & Decks", "Charlas")}
      entries={talksFor(lang)}
      placeholder={t("Search talks and decks...", "Buscar charlas y presentaciones...")}
      description={t(
        "I give talks in Spanish about AI and software development. Watch a recording, step through a coding agent’s decisions, or start with the basics.",
        "Comparto lo que aprendo sobre IA y desarrollo de software. Mira una charla, sigue las decisiones de un agente o empieza por los fundamentos.",
      )}
      renderEntry={(talk, featured) => (
        <article className={featured ? "feature surface" : "collection-card surface"} key={talk.id}>
          <Cover type={talk.videoUrl ? "video" : "deck"} title={talk.title} image={talk.thumbnail} />
          <div className="feature-copy">
            <div className="media-label">
              {featured && t("Featured / ", "Destacada / ")}
              {categoryLabel(talk.category, lang)}
            </div>
            <h2 lang="es">{talk.title}</h2>
            <p>{talk.excerpt}</p>
            <div className="flex flex-wrap items-center gap-5">
              {talk.videoUrl && (
                <a href={talk.videoUrl} className="text-link" target="_blank" rel="noopener noreferrer">
                  <Play /> {t("Watch talk", "Ver charla")}
                </a>
              )}
              {talk.deckUrl && <DeckLink href={talk.deckUrl} label={talk.deckLabel} />}
              {talk.date && (
                <time className="muted text-sm" dateTime={talk.date}>
                  {formatDate(talk.date, lang)}
                </time>
              )}
            </div>
          </div>
        </article>
      )}
    />
  )
}
