"use client"

import { categoryLabel } from "@/lib/language"
import { useLanguage } from "./language"
import * as Popover from "@radix-ui/react-popover"
import { useState } from "react"
import {
  LayoutGrid,
  Bot,
  BrainCircuit,
  ListChecks,
  Cpu,
  TrendingUp,
  PanelsTopLeft,
  Server,
  CodeXml,
  Laptop,
  Lightbulb,
  FileText,
  AudioLines,
  Headphones,
  Music2,
  Guitar,
  Piano,
  Radio,
  Waves,
  Disc3,
  MicVocal,
  Drum,
  Zap,
  TreePalm,
  Volume2,
  Activity,
  Turntable,
  SlidersHorizontal,
  ChevronDown,
  Check,
  type LucideIcon,
} from "lucide-react"

const symbols: Record<string, LucideIcon> = {
  All: LayoutGrid,
  "Coding Agents": Bot,
  "AI Engineering": BrainCircuit,
  Verification: ListChecks,
  "Local Models": Cpu,
  "Technology Trends": TrendingUp,
  "Remote Work": Laptop,
  Insights: Lightbulb,
  "AI Powered Coding": CodeXml,
  "Frontend Engineering": PanelsTopLeft,
  "Backend Engineering": Server,
  edm: AudioLines,
  "alternative-rock": Guitar,
  "j-rock": Guitar,
  "j-rap": MicVocal,
  "j-reggaeton": MicVocal,
  reggaeton: Drum,
  trap: Zap,
  afrohouse: Drum,
  "latin afrobeats": Drum,
  "latin pop": MicVocal,
  "future house": SlidersHorizontal,
  chillstep: Waves,
  dance: Music2,
  "deep house": Volume2,
  "stuttered house": Activity,
  "tropical house": TreePalm,
  electropop: Piano,
  "lo-fi": Headphones,
  house: Disc3,
  trance: Radio,
  dubstep: Turntable,
}
export function genreLabel(value: string) {
  if (value === "edm") return "EDM"
  if (value === "alternative-rock") return "Alternative Rock"
  return value.replace(/(^|[ -])\w/g, (c) => c.toUpperCase())
}

export function CollectionFilters({
  categories,
  music,
  category,
  count,
  onChange,
}: {
  categories: string[]
  music: boolean
  category: string
  count: number
  onChange: (value: string) => void
}) {
  const { lang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const primary = music ? ["All", "edm", "dance", "lo-fi"].filter((c) => categories.includes(c)) : categories
  const inMenu = !primary.includes(category)
  const Selected = inMenu ? symbols[category] || Music2 : SlidersHorizontal
  function option(name: string, menu = false) {
    const Icon = symbols[name] ?? FileText
    return (
      <button
        className={menu ? "genre-option" : "chip"}
        key={name}
        aria-label={categoryLabel(name, lang)}
        aria-pressed={name === category}
        onClick={() => {
          onChange(name)
          setOpen(false)
        }}
      >
        <Icon size={17} aria-hidden />
        {music && name !== "All" ? genreLabel(name) : categoryLabel(name, lang)}
        {menu && category === name && <Check size={15} className="ml-auto" />}
      </button>
    )
  }
  return (
    <div className={"collection-tools" + (music ? " music-tools" : "")}>
      <div className="filter-row" role="group" aria-label={music ? t("Genres", "Géneros") : t("Categories", "Categorías")}>
        {primary.map((name) => option(name))}
        {music && (
          <Popover.Root open={open} onOpenChange={setOpen}>
            <Popover.Trigger className="chip genre-select" aria-label={t("Browse genres", "Explorar géneros")} aria-pressed={inMenu}>
              <Selected size={16} />
              {inMenu ? genreLabel(category) : t("All genres", "Todos los géneros")} <ChevronDown size={15} />
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                sideOffset={10}
                collisionPadding={12}
                align="start"
                aria-label={t("Choose a music genre", "Elige un género musical")}
                className="genre-panel"
              >
                <h3>{t("Browse genres", "Explorar géneros")}</h3>
                <div>{categories.map((name) => option(name, true))}</div>
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        )}
      </div>
      {music && (
        <span className="muted" aria-live="polite">
          {count} {count === 1 ? t("track", "canción") : t("tracks", "canciones")}
        </span>
      )}
    </div>
  )
}
