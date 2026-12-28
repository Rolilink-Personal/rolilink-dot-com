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
export function Film({ name, controls = false }: { name: keyof typeof scenes; controls?: boolean }) {
  const { es, t } = useLanguage()
  const player = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)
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
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (entry.isIntersecting) {
        const src = `/${name}.mp4?v=5`
        el.muted = true
        if (el.getAttribute("src") !== src) el.src = src
        el.play().catch(() => {
          if (el.paused && visible) setPaused(true)
        })
      } else el.pause()
    })
    observer.observe(el)
    return () => {
      visible = false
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
        poster={"/images/" + name + ".webp"}
        ref={player}
        aria-label={scenes[name][es ? 1 : 0]}
      />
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
