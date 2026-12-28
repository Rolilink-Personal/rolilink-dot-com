import { useEffect, useRef, useState } from "react"
import { LayoutGrid, List, Search } from "lucide-react"
import { useLanguage } from "@/components/language"
import { searchText } from "@/lib/language"
import { chapters, pages } from "./slides"

interface OutlineProps {
  page: number
  chapter: number
  jump: (page: number) => void
}

export function Outline({ page, chapter, jump }: OutlineProps) {
  const { t } = useLanguage()
  const [browse, setBrowse] = useState(false)
  const [query, setQuery] = useState("")
  const list = useRef<HTMLOListElement>(null)
  const term = searchText(query)
  const results = pages.filter(({ number, searchable }) => !term || String(number) === term || searchable.includes(term))

  useEffect(() => {
    const el = list.current
    if (!el) return
    const current = el.querySelector<HTMLElement>("[aria-current]")
    if (!current) el.scrollTop = 0
    else {
      // Scroll only the outline. scrollIntoView would also move the slide off screen on mobile.
      const top = current.offsetTop
      if (top < el.scrollTop || top + current.offsetHeight > el.scrollTop + el.clientHeight) {
        el.scrollTop = top - (el.clientHeight - current.offsetHeight) / 2
      }
    }
  }, [browse, page, term])

  return (
    <aside className="course-outline" aria-label={t("Presentation outline", "Índice de la presentación")}>
      <div className="outline-tabs">
        <button aria-pressed={!browse} onClick={() => setBrowse(false)}>
          <List size={18} aria-hidden /> {t("Chapters", "Capítulos")}
        </button>
        <button aria-pressed={browse} onClick={() => setBrowse(true)}>
          <LayoutGrid size={16} aria-hidden /> {t("Slides", "Diapositivas")}
        </button>
      </div>
      {browse && (
        <label className="outline-search">
          <Search size={17} aria-hidden />
          <input
            type="search"
            aria-label={t("Search slides", "Buscar diapositivas")}
            placeholder={t("Search in Spanish or by number", "Buscar por texto o número")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <span role="status">{results.length}</span>
        </label>
      )}
      <ol ref={list} className="outline-list" lang="es">
        {browse ? results.map(({ number, description }) => {
          const i = number - 1
          return (
            <li key={number}>
              <button aria-current={page === number ? "page" : undefined} onClick={() => jump(number)}>
                <span
                  className="slide-thumb"
                  style={{ backgroundPosition: `${(i % 10) * 100 / 9}% ${Math.floor(i / 10) * 100 / 19}%` }}
                />
                <span>
                  <small>{number}</small>
                  <span className="line-clamp-2">{description.split("\n", 1)[0]}</span>
                </span>
              </button>
            </li>
          )
        }) : chapters.map(({ page: first, title }, index) => (
          <li key={first}>
            <button aria-current={index === chapter ? "step" : undefined} onClick={() => jump(first)}>
              <img src={`/images/talks/fundamentos/module-${index + 1}.webp`} width={1200} height={675} alt="" />
              <span>
                <small>{first}–{(chapters[index + 1]?.page ?? pages.length + 1) - 1}</small>
                {title}
              </span>
            </button>
          </li>
        ))}
      </ol>
      {browse && !results.length && <p className="muted p-5">{t("No matching slides.", "No hay coincidencias.")}</p>}
    </aside>
  )
}
