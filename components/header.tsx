"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Languages, Menu } from "lucide-react"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { localPath, spanishPrefix } from "@/lib/language"
import { useLanguage } from "./language"
import { SocialLinks } from "./social-links"

export const contact = "mailto:me@rolilink.com?subject=Let's%20connect"
const routes = [
  ["/", "About Me", "Sobre mí"],
  ["/blog", "Articles", "Artículos"],
  ["/talks", "Talks & Decks", "Charlas"],
  ["/ai-music", "AI Music", "Música con IA"],
]

export function Header({ home = false }: { home?: boolean }) {
  const { es, href, t } = useLanguage()
  const pathname = usePathname()
  const path = es ? pathname.slice(spanishPrefix.length) || "/" : pathname
  const other = es ? "en" : "es"
  const links = routes.map(([url, title, spanish]) => (
    <Link
      key={url}
      href={home && url === "/" ? "#about" : href(url)}
      aria-current={path === url || path.startsWith(url + "/") ? "page" : undefined}
    >
      {t(title, spanish)}
    </Link>
  ))
  return (
    <nav className="masthead relative z-40" aria-label={t("Main", "Principal")}>
      <div className="wrap flex items-center justify-between">
        <Link href={href("/")} className="brand">
          Rolilink
        </Link>
        <div className="site-links hidden lg:flex">{links}</div>
        <div className="flex items-center gap-3 lg:gap-6">
          <a
            className="language-link"
            href={localPath(path, other)}
            hrefLang={other}
            lang={other}
            onClick={(event) => {
              // Keep a reader's place in an article, portfolio section or presentation.
              event.currentTarget.hash = window.location.hash
            }}
          >
            <Languages size={18} aria-hidden /> {es ? "English" : "Español"}
          </a>
          <a className="action hidden! lg:inline-flex!" href={contact}>
            {t("Get in Touch", "Contacto")} <ArrowUpRight />
          </a>
          <Sheet>
            <SheetTrigger aria-label={t("Open menu", "Abrir menú")} className="lg:hidden p-2">
              <Menu />
            </SheetTrigger>
            <SheetContent closeLabel={t("Close", "Cerrar")} aria-describedby={undefined} className="site-menu flex flex-col gap-7 text-white">
              <SheetTitle className="brand text-white">Rolilink</SheetTitle>
              {links.map((link) => (
                <SheetClose asChild key={link.key}>
                  {link}
                </SheetClose>
              ))}
              <a className="action primary" href={contact}>
                {t("Get in Touch", "Contacto")} <ArrowUpRight />
              </a>
              <SocialLinks />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
