"use client"
import { useState, type ReactNode } from "react"
import { Search, ArrowLeft, ArrowRight } from "lucide-react"
import { interests } from "@/lib/interests"
import { Header } from "./header"
import { ArticleDraft } from "./article-draft"
import { MusicWave } from "./music-wave"
import { Film } from "./motion"
import { CollectionFilters } from "./collection-filters"
import { Footer } from "./footer"

interface Entry {
  title: string
  category: string
  excerpt: string
  tags?: string[]
  featured?: boolean
}

interface CollectionProps<T extends Entry> {
  title: string
  description: string
  placeholder: string
  entries: T[]
  renderEntry: (item: T) => ReactNode
  accessory?: ReactNode
  scene: "coding" | "meetup" | "studio"
  tracks?: boolean
}

export function Collection<T extends Entry>({
  title,
  description,
  placeholder,
  entries,
  renderEntry,
  accessory,
  scene,
  tracks,
}: CollectionProps<T>) {
  const [query, search] = useState("")
  const [category, filter] = useState("All")
  const [page, go] = useState(0)
  const used = new Set(entries.map((entry) => entry.category))
  const topics = interests.filter(
    (topic) => used.has(topic) || entries.some((entry) => entry.tags?.includes(topic)),
  )
  for (const topic of topics) used.delete(topic)
  const categories = ["All", ...topics, ...Array.from(used).sort()]
  const matches = entries
    .filter(
      (item) =>
        (category === "All" || item.category === category || item.tags?.includes(category)) &&
        [item.title, item.category, item.excerpt, ...(item.tags ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase().trim()),
    )
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  const size = tracks ? Math.max(1, entries.length) : 6
  const total = Math.ceil(matches.length / size)
  return (
    <>
      <Header />
      <main className="pb-24 min-h-screen">
        <div className={"collection-intro " + scene}>
          <div className="wrap">
            <div className="collection-heading">
              <div className="flex items-center flex-wrap gap-4">
                <h1 className="display">{title}</h1>
                {accessory}
              </div>
              <p className="lead">{description}</p>
              <label className="search">
                <Search size={19} />
                <input
                  type="search"
                  placeholder={placeholder}
                  aria-label={placeholder}
                  value={query}
                  onChange={(e) => {
                    search(e.target.value)
                    go(0)
                  }}
                />
              </label>
            </div>
            <div className="page-film">
              <Film name={scene} controls />
              {scene === "coding" && <ArticleDraft />}
              {scene === "studio" && <MusicWave />}
            </div>
          </div>
        </div>
        <div className="wrap">
          <CollectionFilters
            categories={categories}
            music={!!tracks}
            category={category}
            count={matches.length}
            onChange={(value) => {
              filter(value)
              go(0)
            }}
          />
          <div className={tracks ? "tracks" : "features"}>
            {matches.slice(page * size, (page + 1) * size).map(renderEntry)}
          </div>
          {matches.length === 0 && (
            <div className="py-14 text-center">
              <p>No matches found.</p>
              <button
                className="chip mt-4"
                onClick={() => {
                  search("")
                  filter("All")
                }}
              >
                Clear filters
              </button>
            </div>
          )}
          {total > 1 && (
            <div className="flex justify-center gap-4 items-center mt-10">
              <button disabled={!page} aria-label="Previous page" onClick={() => go(page - 1)}>
                <ArrowLeft />
              </button>
              {page + 1} / {total}
              <button aria-label="Next page" disabled={page + 1 === total} onClick={() => go(page + 1)}>
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
