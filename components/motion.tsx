"use client"
import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

const scenes = {
  coding: "Rolando working on his laptop",
  skyline: "Rolando working on his laptop in Panama",
  studio: "Rolando playing the keyboard",
  meetup: "Rolando presenting a slide about generative AI at a developer meetup",
}
export function Film({ name, controls = false }: { name: keyof typeof scenes; controls?: boolean }) {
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
        const src = `/${name}.mp4?v=3`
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
        aria-label={scenes[name]}
      />
      {controls && (
        <button
          className="pause"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </div>
  )
}
