import { siGithub } from "simple-icons"

export function Linkedin({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H3zm2.7 3a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM4.2 10h3v9h-3zm5.2 0h2.8v1.3a3.1 3.1 0 0 1 2.9-1.6c3 0 3.6 1.8 3.6 4.5V19h-3v-4.3c0-1.1 0-2.5-1.6-2.5s-1.7 1.2-1.7 2.4V19h-3z" />
    </svg>
  )
}

export function SocialLinks() {
  return (
    <div className="flex gap-5 items-center">
      <a href="https://github.com/rolilink" aria-label="GitHub" className="hover:text-blue-500">
        <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d={siGithub.path} />
        </svg>
      </a>
      <a href="https://linkedin.com/in/rolilink" aria-label="LinkedIn" className="hover:text-blue-500">
        <Linkedin className="size-6" />
      </a>
    </div>
  )
}
