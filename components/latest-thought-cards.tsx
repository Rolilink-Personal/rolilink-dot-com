import { Cover } from "@/components/cover"
import { ArrowUpRight, ArrowRight, Presentation, FileText, Mic } from "lucide-react"
import Link from "next/link"
import type { ThoughtItem } from "@/lib/latest-thoughts"

export function formatDate(date: string) {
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
        <h3 className="text-xl mt-4 mb-2">{title}</h3>
        <p className="muted mb-6 line-clamp-3">{excerpt}</p>
        <div className="flex flex-wrap gap-5 mt-auto">
          <Link
            href={href}
            className="text-link stretched"
            target={type === "post" ? undefined : "_blank"}
            rel="noopener noreferrer"
          >
            {cta} {type === "post" ? <ArrowRight /> : <ArrowUpRight />}
          </Link>
          {slides && (
            <a href={slides} className="text-link relative" target="_blank" rel="noopener noreferrer">
              View slides <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
