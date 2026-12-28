"use client"

import { Play, Presentation } from "lucide-react"
import { Cover } from "@/components/cover"
import { Collection } from "@/components/collection"
import { formatDate } from "@/components/latest-thought-cards"
import { talks } from "@/content"

function DeckLink({ href, label }: { href: string; label?: string }) {
  // The local player is a standalone document, so use native navigation.
  const external = href.startsWith("https://")
  return (
    <a
      href={href}
      className="text-link"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <Presentation /> {label ?? "View slides"}
    </a>
  )
}

export default function TalksClient() {
  return (
    <Collection
      scene="meetup"
      title="Talks & Decks"
      entries={talks}
      placeholder="Search talks and decks..."
      description="I give talks in Spanish about AI and software development. Watch a recording, step through a coding agent’s decisions, or start with the basics."
      renderEntry={(talk) => (
        <article className="feature surface" key={talk.id}>
          <Cover type={talk.videoUrl ? "video" : "deck"} title={talk.title} image={talk.thumbnail} />
          <div className="feature-copy">
            <div className="media-label">
              {talk.featured && "Featured / "}
              {talk.category}
            </div>
            <h2 lang="es">{talk.title}</h2>
            <p>{talk.excerpt}</p>
            <div className="flex flex-wrap items-center gap-5">
              {talk.videoUrl && (
                <a href={talk.videoUrl} className="text-link" target="_blank" rel="noopener noreferrer">
                  <Play /> Watch talk
                </a>
              )}
              {talk.deckUrl && <DeckLink href={talk.deckUrl} label={talk.deckLabel} />}
              {talk.date && (
                <time className="muted text-sm" dateTime={talk.date}>
                  {formatDate(talk.date)}
                </time>
              )}
            </div>
          </div>
        </article>
      )}
    />
  )
}
