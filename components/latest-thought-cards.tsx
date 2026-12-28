import { Cover } from "@/components/cover"
import { ArrowUpRight, ArrowRight, Presentation, FileText, Mic } from "lucide-react"
import Link from "next/link"
import type { ThoughtItem } from "@/lib/latest-thoughts"

export function formatDate(date: string) {
  if (/^\d{4}$/.test(date)) return date
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const media = {
  post: { label: "Article", icon: FileText, cta: "Read article" },
  video: { label: "Talk", icon: Mic, cta: "Watch talk" },
  deck: { label: "Deck", icon: Presentation, cta: "View slides" },
}

function externalProps(url: string) {
  return url.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" }
}

export function ThoughtCard({ item }: { item: ThoughtItem }) {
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
          <time dateTime={date}>{formatDate(date)}</time>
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
              View slides <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
