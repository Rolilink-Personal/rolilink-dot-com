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
            <Button
              size="sm"
              asChild
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              <a href="mailto:me@rolilink.com">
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

                    <Button
                      asChild
                      className="mt-8 bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg"
                    >
                      <a href="mailto:me@rolilink.com">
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
                    <a
                      href="https://instagram.com/sobrevivi.ia"
                      className="text-gray-400 hover:text-white"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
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
