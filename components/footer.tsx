"use client"

import { Heart, Linkedin } from "lucide-react"
import { siGithub, siInstagram } from "simple-icons"
import Link from "next/link"

// Simple Icons Components
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siGithub.path} />
    </svg>
  )
}



function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siInstagram.path} />
    </svg>
  )
}

export function Footer() {
  return (
    <section className="px-6 py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <img src="/images/rolilink-logo.png" alt="Rolilink Logo" className="h-32 w-auto" />
        </div>
        <p className="text-2xl font-light text-gray-300 mb-12 max-w-2xl mx-auto italic">
          "Building high quality software is my passion"
        </p>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-white mb-3">Navigate</h3>
              <div className="flex flex-col space-y-2 text-gray-300">
                <Link href="/#about" className="hover:text-blue-400 transition-colors">
                  About Me
                </Link>
                <Link href="/#experience" className="hover:text-blue-400 transition-colors">
                  Work Experience
                </Link>
                <Link href="/blog" className="hover:text-blue-400 transition-colors">
                  Articles
                </Link>
                <Link href="/talks" className="hover:text-blue-400 transition-colors">
                  Talks & Decks
                </Link>
                <Link href="/ai-music" className="hover:text-blue-400 transition-colors">
                  AI Music
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-3">Connect</h3>
              <div className="flex justify-center space-x-4">
                <a
                  href="https://linkedin.com/in/rolilink"
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/rolilink"
                  className="text-gray-400 hover:text-gray-300 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com/sobrevivi.ia"
                  className="text-gray-400 hover:text-pink-500 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="text-center">
              <div className="text-gray-300 text-sm px-4">
                <p>
                  Built with <Heart className="w-3 h-3 inline text-red-500" /> in 🇵🇦 PTY by Rolando Perez, V0, Cursor
                  and ChatGPT
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
