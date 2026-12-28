import { Cover } from "@/components/cover"
import { ArrowUpRight, ArrowRight, Presentation, FileText, Mic } from "lucide-react"
import Link from "next/link"
import type { ThoughtItem } from "@/lib/latest-thoughts"

import { formatDate } from "@/lib/language"
import { useLanguage } from "./language"

function externalProps(url: string) {
  return url.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" }
}

export function ThoughtCard({ item }: { item: ThoughtItem }) {
  const { lang, t } = useLanguage()
  const media = {
    post: { label: t("Article", "Artículo"), icon: FileText, cta: t("Read article", "Leer artículo") },
    video: { label: t("Talk", "Charla"), icon: Mic, cta: t("Watch talk", "Ver charla") },
    deck: { label: t("Deck", "Presentación"), icon: Presentation, cta: t("View slides", "Ver diapositivas") },
  }
  const { type, href, title, excerpt, date, image, slides } = item
  const { label, icon: Icon, cta } = media[type]
  return (
    <article className={`thought surface ${type}`}>
      <Cover type={type} title={title} image={image} />
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center justify-between text-sm muted">
          <span className="media-label">
            <Icon size={15} />
            {label}
          </span>
          <time dateTime={date}>{formatDate(date, lang)}</time>
        </div>
        <h3 className="text-xl mt-4 mb-2" lang={type === "post" ? undefined : "es"}>{title}</h3>
        <p className="muted mb-6 line-clamp-3">{excerpt}</p>
        <div className="flex flex-wrap gap-5 mt-auto">
          {type === "post" ? (
            <Link href={href} className="text-link stretched">
              {cta} <ArrowRight />
            </Link>
          ) : (
            <a href={href} className="text-link stretched" {...externalProps(href)}>
              {item.deckLabel ?? cta} {href.startsWith("/") ? <ArrowRight /> : <ArrowUpRight />}
            </a>
          )}
          {slides && (
            <a href={slides} className="text-link relative" {...externalProps(slides)}>
              {t("View slides", "Ver diapositivas")} <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
