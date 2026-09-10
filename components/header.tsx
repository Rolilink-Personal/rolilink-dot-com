"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail, Menu } from "lucide-react"
import { useState, useEffect } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from "@/components/ui/sheet"

interface HeaderProps {
  showLanguageToggle?: boolean
}

export function Header({ showLanguageToggle = false }: HeaderProps) {
  const pathname = usePathname()
  const [isMobile, setIsMobile] = useState(false)

  // Check if we're on mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768) // 768px is the md breakpoint in Tailwind
    }

    checkIfMobile()
    window.addEventListener("resize", checkIfMobile)

    return () => {
      window.removeEventListener("resize", checkIfMobile)
    }
  }, [])

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  const getLinkClass = (path: string) => {
    return isActive(path) ? "text-blue-200 font-medium" : "text-white hover:text-gray-200 transition-colors"
  }

  const mobileNavItems = [
    { name: "About Me", path: "/" },
    { name: "Articles", path: "/blog" },
    { name: "Talks & Decks", path: "/talks" },
    { name: "AI Music", path: "/ai-music" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-blue-600 text-white w-full">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <Link href="/">
          <div className="flex items-center space-x-1">
            <img src="/images/rolilink-logo.png" alt="Rolilink Logo" className="h-10 w-auto" />
            <span className="text-xl font-bold">Rolilink</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/" className={getLinkClass("/")}>
            About Me
          </Link>
          <Link href="/blog" className={getLinkClass("/blog")}>
            Articles
          </Link>
          <Link href="/talks" className={getLinkClass("/talks")}>
            Talks & Decks
          </Link>
          <Link href="/ai-music" className={getLinkClass("/ai-music")}>
            AI Music
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          {showLanguageToggle && !isMobile && (
            <div className="flex space-x-2">
              <button className="flex items-center px-3 py-1 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm">
                <span className="mr-1">🇺🇸</span>
                <span>EN</span>
              </button>
              <button className="flex items-center px-3 py-1 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm">
                <span className="mr-1">🇪🇸</span>
                <span>ES</span>
              </button>
            </div>
          )}

          {/* Desktop: Contact Button / Mobile: Hamburger Menu */}
          {!isMobile ? (
            <Button asChild size="sm" className="bg-white text-blue-600 hover:bg-gray-100">
              <a href="mailto:me@rolilink.com?subject=Let's%20connect">
                <Mail className="w-4 h-4 mr-2" />
                Get in Touch
              </a>
            </Button>
          ) : (
            <Sheet>
              <SheetTrigger asChild>
                <Button size="sm" variant="ghost" className="text-white hover:bg-blue-700 p-1">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="bg-gray-900 text-white border-gray-800 w-full flex flex-col">
                <SheetHeader className="text-center mb-1">
                  <div className="flex justify-center">
                    <img src="/images/rolilink-logo.png" alt="Rolilink Logo" className="h-32 w-auto" />
                  </div>
                </SheetHeader>

                <div className="flex flex-col justify-between h-full">
                  <div className="flex flex-col items-center space-y-8 mb-8">
                    {mobileNavItems.map((item) => (
                      <Link
                        key={item.path}
                        href={item.path}
                        className="text-center text-xl py-3 hover:text-blue-400 transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}

                    <Button asChild className="mt-8 bg-blue-700 text-white hover:bg-blue-800 px-8 py-3 text-lg">
                      <a href="mailto:me@rolilink.com?subject=Let's%20connect">
                        <Mail className="w-5 h-5 mr-2" />
                        Get in Touch
                      </a>
                    </Button>
                  </div>

                  {/* Social icons at the bottom */}
                  <div className="flex justify-center space-x-8 pb-8">
                    <a
                      href="https://linkedin.com/in/rolilink"
                      className="text-gray-400 hover:text-white"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </a>
                    <a
                      href="https://github.com/rolilink"
                      className="text-gray-400 hover:text-white"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </nav>
  )
}
