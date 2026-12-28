"use client"
import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { useLanguage } from "./language"

const scenes = {
  coding: ["Rolando working on his laptop", "Rolando trabajando en su computadora"],
  skyline: ["Rolando working on his laptop in Panama", "Rolando trabajando en la ciudad de Panamá"],
  studio: ["Rolando playing the keyboard", "Rolando tocando el teclado"],
  meetup: [
    "Rolando presenting a slide about generative AI at a developer meetup",
    "Rolando dando una charla sobre IA generativa en un encuentro de programadores",
  ],
}

// Both desk scenes use object-fit: cover. A tall crop needs more source pixels
// than its visible width, especially on a phone or a high-density display.
const deskSizes = [
  { width: 1280, name: "coding-720p" },
  { width: 1920, name: "coding" },
  { width: 2880, name: "coding-1620p" },
  { width: 3840, name: "coding-2160p" },
]
const deskPosters = deskSizes.map(({ width, name }) => `/images/${name}.webp ${width}w`).join(", ")

function deskSource(video: HTMLVideoElement) {
  const width = Math.max(video.clientWidth, (video.clientHeight * 16) / 9) * window.devicePixelRatio
  const size = deskSizes.find((size) => size.width >= width) ?? deskSizes[deskSizes.length - 1]
  return `/${size.name}.mp4?v=6`
}

export function Film({ name, controls = false }: { name: keyof typeof scenes; controls?: boolean }) {
  const { es, t } = useLanguage()
  const player = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)
  const [hasFrame, setHasFrame] = useState(false)
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPaused(motion.matches)
    update()
    motion.addEventListener("change", update)
    return () => motion.removeEventListener("change", update)
  }, [])
  useEffect(() => {
    const el = player.current!
    if (paused) {
      el.pause()
      return
    }
    let visible = false
    let timer: number
    function play() {
      if (!visible) return
      const src = name === "coding" ? deskSource(el) : `/${name}.mp4?v=5`
      if (el.getAttribute("src") !== src) {
        const time = el.currentTime
        el.muted = true
        el.src = src
        if (time) el.currentTime = time
      }
      if (el.paused) {
        el.play().catch(() => {
          if (visible && el.paused && el.getAttribute("src") === src) setPaused(true)
        })
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
      else el.pause()
    })
    // Wait for the new viewport to settle before switching files.
    function resize() {
      window.clearTimeout(timer)
      timer = window.setTimeout(play, 200)
    }
    if (name === "coding") window.addEventListener("resize", resize)
    observer.observe(el)
    return () => {
      visible = false
      window.removeEventListener("resize", resize)
      window.clearTimeout(timer)
      observer.disconnect()
      el.pause()
    }
  }, [paused, name])
  return (
    <div data-paused={paused} className={"film-frame " + name + "-frame"}>
      <video
        muted
        loop
        playsInline
        poster={name === "coding" ? undefined : "/images/" + name + ".webp"}
        onPlaying={name === "coding" ? () => setHasFrame(true) : undefined}
        onLoadStart={name === "coding" ? () => setHasFrame(false) : undefined}
        ref={player}
        aria-label={scenes[name][es ? 1 : 0]}
      />
      {name === "coding" && !hasFrame && (
        <img
          className="desk-poster"
          src="/images/coding.webp"
          srcSet={deskPosters}
          sizes={
            controls
              ? "(max-width: 767px) 100vw, max(61vw, 730px)"
              : "(max-width: 767px) 135vw, max(clamp(978px, 80vw, 1325px), 50vw + 288px)"
          }
          alt=""
          fetchPriority="high"
        />
      )}
      {controls && (
        <button
          className="pause"
          aria-label={paused ? t("Play animation", "Reproducir animación") : t("Pause animation", "Pausar animación")}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </div>
  )
}
