"use client"

import { useLanguage } from "./language"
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
  const { href, t } = useLanguage()
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-main">
          <div className="signature">
            <Link className="brand" href={href("/")} aria-label={t("Rolilink home", "Inicio de Rolilink")}>
              Rolilink
            </Link>
            <p>{t("Building high quality software is my passion", "Crear software de calidad es mi pasión")}</p>
          </div>
          <div className="foot-links">
            <h3>{t("Explore", "Explora")}</h3>
            <Link href={href("/") + "#about"}>{t("About me", "Sobre mí")}</Link>
            <Link href={href("/") + "#interests-title"}>{t("How I work with AI", "Cómo trabajo con IA")}</Link>
            <Link href={href("/") + "#experience"}>{t("Experience", "Experiencia")}</Link>
          </div>
          <div className="foot-links">
            <h3>{t("Work", "Publicaciones")}</h3>
            <Link href={href("/blog")}>{t("Articles", "Artículos")}</Link>
            <Link href={href("/talks")}>{t("Talks & Decks", "Charlas")}</Link>
            <Link href={href("/ai-music")}>{t("AI Music", "Música con IA")}</Link>
          </div>
          <div className="foot-links foot-contact">
            <h3>{t("Get in touch", "Contacto")}</h3>
            <a href={contact}>
              me@rolilink.com <ArrowUpRight size={16} aria-hidden />
            </a>
            <SocialLinks />
          </div>
        </div>
        <div className="foot-base">
          <p>
            <PanamaIcon />
            {t("Built in Panama by Rolando Perez", "Hecho en Panamá por Rolando Pérez")}
          </p>
          <a href="#top">
            {t("Back to top", "Volver arriba")} <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
