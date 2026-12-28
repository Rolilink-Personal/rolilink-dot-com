"use client"
import { useState, type ReactNode } from "react"
import { Search, ArrowLeft, ArrowRight } from "lucide-react"
import { categoryLabel, searchText } from "@/lib/language"
import { useLanguage } from "./language"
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
  renderEntry: (item: T, featured: boolean) => ReactNode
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
  const { lang, t } = useLanguage()
  const [query, search] = useState("")
  const [category, filter] = useState("All")
  const [page, go] = useState(0)
  const used = new Set(entries.map((entry) => entry.category))
  const topics = interests.filter(
    (topic) => used.has(topic) || entries.some((entry) => entry.tags?.includes(topic)),
  )
  for (const topic of topics) used.delete(topic)
  const categories = ["All", ...topics, ...Array.from(used).sort()]
  const term = searchText(query)
  const matches = entries
    .filter((item) => {
      const labels = [item.category, ...(item.tags ?? [])]
      if (category !== "All" && !labels.includes(category)) return false
      const text = [item.title, item.excerpt, ...labels, ...labels.map((label) => categoryLabel(label, lang))]
      return searchText(text.join(" ")).includes(term)
    })
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  const featured = !tracks && category === "All" && !term ? matches.find((item) => item.featured) : undefined
  const regular = featured ? matches.filter((item) => item !== featured) : matches
  const size = tracks ? Math.max(1, entries.length) : 6
  const total = Math.ceil(regular.length / size)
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
            {page === 0 && featured && renderEntry(featured, true)}
            {regular.slice(page * size, (page + 1) * size).map((item) => renderEntry(item, false))}
          </div>
          {matches.length === 0 && (
            <div className="py-14 text-center">
              <p>{t("No matches found.", "No encontré resultados.")}</p>
              <button
                className="chip mt-4"
                onClick={() => {
                  search("")
                  filter("All")
                }}
              >
                {t("Clear filters", "Quitar filtros")}
              </button>
            </div>
          )}
          {total > 1 && (
            <div className="flex justify-center gap-4 items-center mt-10">
              <button disabled={!page} aria-label={t("Previous page", "Página anterior")} onClick={() => go(page - 1)}>
                <ArrowLeft />
              </button>
              {page + 1} / {total}
              <button aria-label={t("Next page", "Página siguiente")} disabled={page + 1 === total} onClick={() => go(page + 1)}>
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
