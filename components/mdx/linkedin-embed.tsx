import { ExternalLink } from "lucide-react"
import { Linkedin } from "@/components/social-links"

interface LinkedInEmbedProps {
  postUrl: string
}

export function LinkedInEmbed({ postUrl }: LinkedInEmbedProps) {
  return (
    <div className="my-8 flex justify-center">
      <a
        href={postUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow max-w-lg w-full no-underline"
      >
        <div className="flex-shrink-0 w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center">
          <Linkedin className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 mb-1">LinkedIn Post</p>
          <p className="text-xs text-gray-500 truncate">{postUrl}</p>
        </div>
        <ExternalLink className="w-5 h-5 text-gray-400 flex-shrink-0" />
      </a>
    </div>
  )
}
