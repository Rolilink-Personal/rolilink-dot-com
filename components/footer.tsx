import Link from "next/link"
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react"
import { SocialLinks } from "./social-links"
import { contact } from "./header"
import "./footer.css"

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-main">
          <div className="signature">
            <Link className="brand" href="/" aria-label="Rolilink home">
              Rolilink
            </Link>
            <p>Building high quality software is my passion</p>
          </div>
          <div className="foot-links">
            <h3>Explore</h3>
            <Link href="/#about">About me</Link>
            <Link href="/#interests-title">Interests</Link>
            <Link href="/#experience">Experience</Link>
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
            <MapPin size={15} aria-hidden />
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
