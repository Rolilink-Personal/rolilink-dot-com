import Link from "next/link"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { SocialLinks } from "./social-links"
import { contact } from "./header"
import "./footer.css"

// Simplified from the Panama boundary in johan/world.geo.json (Natural Earth).
function PanamaIcon() {
  return (
    <svg
      width="40"
      height="19"
      viewBox="-3 -3 122 57"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 4 9 2l7 7-1 5 7 1 3-3 6 5 9-1 9-5 12-4 7-6 11 1-1 2 11 1 9 4 7 6 8 5-3 4 5 11-4 6-6-1-3 10-7-6-4-11 5-5-6-2-3-6-10-6-9 1-4 7-8 5-5 1-2 4 10 11-6 3-3 3-9 1-4-12-3 4-6-2-4-8-8-1-5-2H4l-1 5-3-3 3-9-1-3 4-3-4-3Z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-main">
          <div className="signature">
            <Link className="brand" href="/" aria-label="Rolilink home">
              Rolilink
            </Link>
            <p>Tell me about your project in English or Spanish.</p>
          </div>
          <div className="foot-links">
            <h3>Explore</h3>
            <Link href="/#about">About me</Link>
            <Link href="/#interests-title">How I work with AI</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/panama" lang="es">Servicios de IA en Panamá</Link>
          </div>
          <div className="foot-links">
            <h3>Work</h3>
            <Link href="/blog">Articles</Link>
            <Link href="/talks">Talks &amp; Decks</Link>
            <Link href="/ai-music">AI Music</Link>
          </div>
          <div className="foot-links foot-contact">
            <h3>Get in touch</h3>
            <a href={contact}>
              me@rolilink.com <ArrowUpRight size={16} aria-hidden />
            </a>
            <SocialLinks />
          </div>
        </div>
        <div className="foot-base">
          <p>
            <PanamaIcon />
            Built in Panama by Rolando Perez
          </p>
          <a href="#top">
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
