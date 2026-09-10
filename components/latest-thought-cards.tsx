import { Card, CardContent } from "@/components/ui/card"
import { FileText, Presentation } from "lucide-react"
import { siYoutube } from "simple-icons"
import NextLink from "next/link"
import type { ThoughtItem } from "@/hooks/use-latest-thoughts"
import type { ReactNode } from "react"

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siYoutube.path} />
    </svg>
  )
}

function formatDate(dateString: string) {
  // Parse YYYY-MM-DD as local midnight so the displayed date is TZ-stable.
  const date = new Date(`${dateString}T00:00:00`)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  })
}

interface BaseProps extends ThoughtItem {}

function BaseCard({ href, external, date, title, excerpt, pill, cta }: BaseProps & { pill: ReactNode; cta: string }) {
  const Wrapper: any = external ? "a" : NextLink
  const wrapperProps = external
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href }

  return (
    <Wrapper {...wrapperProps} className="block">
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardContent className="p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>{formatDate(date)}</span>
              <div className="flex items-center">{pill}</div>
            </div>
            <h3 className="font-semibold text-gray-900 line-clamp-2">{title}</h3>
            <p className="text-sm text-gray-600 line-clamp-3">{excerpt}</p>
            <div className="pt-2">
              <span className="text-blue-500 text-sm font-medium hover:underline">{cta}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Wrapper>
  )
}

export function ArticleCard(props: ThoughtItem) {
  return (
    <BaseCard
      {...props}
      pill={
        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center">
          <FileText className="w-3 h-3 mr-1" />
          Article
        </span>
      }
      cta="Read article →"
    />
  )
}

export function VideoCard(props: ThoughtItem) {
  return (
    <BaseCard
      {...props}
      pill={
        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full flex items-center">
          <YouTubeIcon className="w-3 h-3 mr-1" />
          Talk
        </span>
      }
      cta="Watch talk →"
    />
  )
}

export function SlidesCard(props: ThoughtItem) {
  return (
    <BaseCard
      {...props}
      pill={
        <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full flex items-center">
          <Presentation className="w-3 h-3 mr-1" />
          Deck
        </span>
      }
      cta="View slides →"
    />
  )
}
