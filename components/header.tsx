"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu } from "lucide-react"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { SocialLinks } from "./social-links"

export const contact = "mailto:me@rolilink.com?subject=Let's%20connect"
const routes = [
  ["/", "About Me"],
  ["/blog", "Articles"],
  ["/talks", "Talks & Decks"],
  ["/ai-music", "AI Music"],
]

export function Header({ home = false }: { home?: boolean }) {
  const pathname = usePathname()
  const links = routes.map(([path, title]) => (
    <Link
      key={path}
      href={home && path === "/" ? "#about" : path}
      aria-current={
        (home && path === "/") || pathname === path || pathname.startsWith(path + "/") ? "page" : undefined
      }
    >
      {title}
    </Link>
  ))
  return (
    <nav className="masthead relative z-40" aria-label="Main">
      <div className="wrap flex items-center justify-between">
        <Link href="/" className="brand">
          Rolilink
        </Link>
        <div className="site-links hidden md:flex">{links}</div>
        <a className="action hidden md:inline-flex" href={contact}>
          Get in Touch <ArrowUpRight />
        </a>
        <Sheet>
          <SheetTrigger aria-label="Open menu" className="md:hidden p-2">
            <Menu />
          </SheetTrigger>
          <SheetContent aria-describedby={undefined} className="site-menu flex flex-col gap-7 text-white">
            <SheetTitle className="brand text-white">Rolilink</SheetTitle>
            {links.map((link) => (
              <SheetClose asChild key={link.key}>
                {link}
              </SheetClose>
            ))}
            <a className="action primary" href={contact}>
              Get in Touch <ArrowUpRight />
            </a>
            <SocialLinks />
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
