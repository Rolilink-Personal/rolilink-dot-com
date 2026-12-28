"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { ArrowLeft, ChevronLeft, ChevronRight, Download, FileText, Maximize, Minimize, ZoomIn, ZoomOut } from "lucide-react"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { useLanguage } from "@/components/language"
import { Outline } from "./outline"
import { chapters, folder, pageFromHash, pages, pdf } from "./slides"
import "./course.css"

const title = "Fundamentos de inteligencia artificial"

export default function Course() {
  const { href, t } = useLanguage()
  const [page, setPage] = useState(1)
  const [presenting, setPresenting] = useState(false)
  const [zoom, setZoom] = useState(false)
  const slide = pages[page - 1]
  const chapter = chapters.findLastIndex(({ page: first }) => first <= page)
  const viewer = useRef<HTMLDivElement>(null)
  const presentButton = useRef<HTMLButtonElement>(null)
  const [error, setError] = useState(false)
  const start = useRef<{ x: number; y: number } | null>(null)

  const show = useCallback((number: number) => {
    setPage(number)
    setZoom(false)
    setError(false)
  }, [])

  const jump = useCallback((number: number) => {
    if (!pages[number - 1] || number === page) return
    show(number)
    // Keep Back available for the talks page even after a long presentation.
    window.history.replaceState(window.history.state, "", "#" + number)
  }, [show, page])

  useEffect(() => {
    const sync = () => show(pageFromHash(window.location.hash))
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [show])

  useEffect(() => {
    for (const next of [page - 1, page + 1]) {
      if (pages[next - 1]) new Image().src = folder + "/" + next + ".webp"
    }
  }, [page])

  const present = useCallback((on: boolean) => {
    setPresenting(on)
    setZoom(false)
    // The modal also works on phones and in embeds that disallow native fullscreen.
    if (on) document.documentElement.requestFullscreen?.().catch(() => {})
    else if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
  }, [])

  useEffect(() => {
    function onFullscreen() {
      if (!document.fullscreenElement) {
        setPresenting(false)
        setZoom(false)
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return
      const el = event.target as HTMLElement
      if (el.closest("input, textarea, select, [contenteditable], [role=dialog]:not(.course-show)")) return
      if (zoom && event.key.startsWith("Arrow")) return
      switch (event.key) {
        case "ArrowRight": case "PageDown": jump(page + 1); break
        case "ArrowLeft": case "PageUp": jump(page - 1); break
        case "Home": jump(1); break
        case "End": jump(pages.length); break
        case " ":
          if (el.closest("button, a")) return
          jump(page + (event.shiftKey ? -1 : 1))
          break
        case "f": present(!presenting); break
        case "z": setZoom(!zoom); break
        case "Escape":
          if (!zoom) return
          setZoom(false)
          break
        default: return
      }
      event.preventDefault()
    }
    document.addEventListener("fullscreenchange", onFullscreen)
    window.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreen)
      window.removeEventListener("keydown", onKey)
    }
  }, [jump, page, present, presenting, zoom])

  function choose(number: number) {
    jump(number)
    if (viewer.current && viewer.current.getBoundingClientRect().top < 0) {
      viewer.current.scrollIntoView({ block: "start" })
    }
  }

  const previous = t("Previous slide", "Diapositiva anterior")
  const next = t("Next slide", "Diapositiva siguiente")
  const magnify = zoom ? t("Fit slide", "Ajustar diapositiva") : t("Zoom in", "Ampliar")

  function stage(full: boolean) {
    const fullscreen = full ? t("Exit presentation", "Salir de la presentación") : t("Present", "Presentar")
    return (
      <div className="course-stage">
        <div
          className="course-slide"
          key={page}
          data-zoom={zoom}
          tabIndex={zoom ? 0 : undefined}
          onTouchStart={({ touches }) => {
            start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
          }}
          onTouchEnd={({ changedTouches }) => {
            if (!start.current || zoom) return
            const dx = changedTouches[0].clientX - start.current.x
            const dy = changedTouches[0].clientY - start.current.y
            start.current = null
            if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) jump(page + (dx < 0 ? 1 : -1))
          }}
        >
          {error ? (
            <a className="underline" href={pdf + "#page=" + page}>
              {t("Slide unavailable. Open PDF", "No se pudo cargar. Abrir PDF")}
            </a>
          ) : (
            <img
              src={folder + "/" + page + ".webp"}
              lang="es"
              width={1920}
              height={1080}
              alt={slide.description}
              fetchPriority="high"
              draggable={false}
              onError={() => setError(true)}
            />
          )}
        </div>
        <div className="course-toolbar" role="group" aria-label={t("Slide controls", "Controles de la presentación")}>
          <button aria-label={previous} title={previous + " (←)"} disabled={page === 1} onClick={() => jump(page - 1)}>
            <ChevronLeft />
          </button>
          <form
            className="course-number"
            onSubmit={(event) => {
              event.preventDefault()
              event.currentTarget.querySelector("input")?.blur()
            }}
          >
            <input
              key={page}
              defaultValue={page}
              aria-label={t("Go to slide", "Ir a la diapositiva")}
              inputMode="numeric"
              maxLength={3}
              onFocus={(event) => event.target.select()}
              onBlur={({ target }) => {
                const number = Number(target.value)
                if (pages[number - 1] && number !== page) jump(number)
                else target.value = String(page)
              }}
            />
            <span>/ {pages.length}</span>
          </form>
          <button aria-label={next} title={next + " (→)"} disabled={page === pages.length} onClick={() => jump(page + 1)}>
            <ChevronRight />
          </button>
          <span aria-live="polite" aria-atomic="true" className="sr-only">
            {t("Slide", "Diapositiva")} {page} / {pages.length}. <span lang="es">{slide.description}</span>
          </span>
          <button aria-label={magnify} aria-pressed={zoom} title={magnify + " (Z)"} onClick={() => setZoom(!zoom)}>
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            ref={full ? undefined : presentButton}
            aria-label={fullscreen}
            title={fullscreen + " (F)"}
            onClick={() => present(!full)}
          >
            {full ? <Minimize /> : <Maximize />}
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <Header />
      <main className="wrap course">
        <div className="course-links">
          <Link href={href("/talks")} className="text-link">
            <ArrowLeft aria-hidden /> {t("Back to talks", "Volver a las charlas")}
          </Link>
          <a className="text-link" href={pdf} download>
            <Download aria-hidden /> {t("Download PDF", "Descargar PDF")}
          </a>
        </div>
        <h1 lang="es">{title}</h1>
        <div className="course-viewer" ref={viewer}>
          {stage(false)}
          <Outline page={page} chapter={chapter} jump={choose} />
        </div>
        <section className="course-summary" lang="es" aria-labelledby="chapter-title">
          <h2 id="chapter-title">{chapter + 1}. {chapters[chapter].title}</h2>
          <p>{chapters[chapter].description}</p>
        </section>
        <a className="text-link min-h-11" href={pdf + "#page=" + page}>
          <FileText aria-hidden /> {t("Open PDF at page", "Abrir el PDF en la página")} {page}
        </a>
        <noscript>
          <ol lang="es">
            {chapters.map((item) => (
              <li key={item.page}><a className="text-link" href={pdf + "#page=" + item.page}>{item.title}</a></li>
            ))}
          </ol>
        </noscript>
      </main>
      <Dialog.Root open={presenting} onOpenChange={present}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black" />
          <Dialog.Content
            className="course-show"
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              presentButton.current?.focus({ preventScroll: true })
            }}
          >
            <Dialog.Title className="sr-only" lang="es">{title}</Dialog.Title>
            {stage(true)}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Footer />
    </>
  )
}
