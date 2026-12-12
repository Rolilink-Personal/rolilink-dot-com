"use client"
import { Cover } from "@/components/cover"
import { Play, Presentation } from "lucide-react"
import { talks } from "@/content"
import { Collection } from "@/components/collection"
import { formatDate } from "@/components/latest-thought-cards"

export default function TalksPage() {
  return (
    <Collection
      scene="meetup"
      title="Talks & Decks"
      entries={talks}
      placeholder="Search talks and decks..."
      description="Talks and slides on generative AI and what happens to code quality when agents write the code."
      renderEntry={(talk) => (
        <article className="feature surface" key={talk.id}>
          <Cover type={talk.videoUrl ? "video" : "deck"} title={talk.title} />
          <div className="feature-copy">
            <div className="media-label">
              {talk.featured && "Featured / "}
              {talk.category}
            </div>
            <h2>{talk.title}</h2>
            <p>{talk.excerpt}</p>
            <div className="flex flex-wrap items-center gap-5">
              {talk.videoUrl && (
                <a href={talk.videoUrl} className="text-link" target="_blank" rel="noopener noreferrer">
                  <Play /> Watch talk
                </a>
              )}
              {talk.deckUrl && (
                <a href={talk.deckUrl} className="text-link" target="_blank" rel="noopener noreferrer">
                  <Presentation /> View slides
                </a>
              )}
              <small className="muted">{formatDate(talk.date)}</small>
            </div>
          </div>
        </article>
      )}
    />
  )
}
