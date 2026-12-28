"use client"

import { categoryLabel, formatDate } from "@/lib/language"
import { useLanguage } from "@/components/language"
import { Linkedin } from "@/components/social-links"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, Link as LinkIcon, Pencil } from "lucide-react"
import { siX, siFacebook } from "simple-icons"
import Link from "next/link"
import { useState, type ReactNode, useCallback } from "react"
import type { BlogPostMeta } from "@/lib/blog"

const authorPortrait = "/images/blog/hello-world.webp"

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siX.path} />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siFacebook.path} />
    </svg>
  )
}

interface BlogPostClientProps {
  metadata: BlogPostMeta
  children: ReactNode
}

export default function BlogPostClient({ metadata, children }: BlogPostClientProps) {
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null)
  const [copySuccess, setCopySuccess] = useState(false)

  const { lang, href, t } = useLanguage()
  const isPortrait = metadata.image === authorPortrait
  const shareUrl = typeof window === "undefined" ? "" : window.location.origin + href("/blog/" + metadata.slug)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopySuccess(true)
      setTimeout(() => {
        setCopySuccess(false)
      }, 2000)
    } catch {
      const textArea = document.createElement("textarea")
      textArea.value = shareUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
      setCopySuccess(true)
      setTimeout(() => {
        setCopySuccess(false)
      }, 2000)
    }
  }

  // Event delegation for image zoom
  const handleContentClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.tagName === "IMG" && target.getAttribute("data-zoomable") === "true") {
      e.preventDefault()
      const img = target as HTMLImageElement
      setModalImage({ src: img.src, alt: img.alt })
    }
  }, [])

  return (
    <>
      <Header />
      <div className="reading-progress" aria-hidden />
      <main className="wrap post-page py-14">
        <div className="flex justify-between mb-12">
          <Link className="text-link" href={href("/blog")}>
            <ArrowLeft /> {t("Articles", "Artículos")}
          </Link>
          {process.env.NODE_ENV === "development" && (
            <Link className="text-link" href={"/dev/editor/" + metadata.slug}>
              <Pencil /> Edit
            </Link>
          )}
        </div>
        <div className="media-label">
          {metadata.draft && t("Draft / ", "Borrador / ")}
          {categoryLabel(metadata.category, lang)}
        </div>
        <h1 className="text-5xl md:text-7xl mt-5 [overflow-wrap:anywhere]">{metadata.title}</h1>
        <p className="lead">{metadata.excerpt}</p>
        <div className="post-meta">
          <Link href={href("/") + "#about"} className="post-author">
            <img src={authorPortrait} className="size-12 shrink-0 object-cover" width={48} height={48} alt="" />
            <span>
              <strong>{t("Rolando Perez", "Rolando Pérez")}</strong>
              {formatDate(metadata.date, lang)} · {metadata.readTime}
            </span>
          </Link>
          <button
            aria-label={t("Share on X", "Compartir en X")}
            onClick={() =>
              window.open(
                "https://twitter.com/intent/tweet?url=" +
                  encodeURIComponent(shareUrl) +
                  "&text=" +
                  encodeURIComponent(metadata.title),
                "_blank",
                "noopener",
              )
            }
          >
            <XIcon />
          </button>
          <button
            aria-label={t("Share on LinkedIn", "Compartir en LinkedIn")}
            onClick={() =>
              window.open(
                "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(shareUrl),
                "_blank",
                "noopener",
              )
            }
          >
            <Linkedin />
          </button>
          <button
            aria-label={t("Share on Facebook", "Compartir en Facebook")}
            onClick={() =>
              window.open(
                "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(shareUrl),
                "_blank",
                "noopener",
              )
            }
          >
            <FacebookIcon />
          </button>
          <button aria-label={t("Copy link", "Copiar enlace")} onClick={copyToClipboard}>
            {copySuccess ? t("Copied", "Copiado") : <LinkIcon />}
          </button>
        </div>
        {metadata.image && (
          <img
            className="w-full rounded-xl mb-9"
            src={metadata.image}
            width={isPortrait ? 1440 : undefined}
            height={isPortrait ? 864 : undefined}
            alt={isPortrait ? t("Studio portrait of Rolando Perez", "Retrato de estudio de Rolando Pérez") : metadata.title}
          />
        )}
        <article
          className="reading"
          onClick={handleContentClick}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && e.target instanceof HTMLImageElement) {
              e.preventDefault()
              e.target.click()
            }
          }}
        >
          {children}
        </article>
      </main>
      <Dialog open={!!modalImage} onOpenChange={() => setModalImage(null)}>
        {modalImage && (
          <DialogContent
            aria-describedby={undefined}
            className="bg-zinc-950 text-white max-w-[94vw] border-0"
          >
            <DialogTitle>{modalImage.alt || t("Article image", "Imagen del artículo")}</DialogTitle>
            <img className="max-h-[78vh] mx-auto" src={modalImage.src} alt={modalImage.alt} />
          </DialogContent>
        )}
      </Dialog>
      <Footer />
    </>
  )
}
