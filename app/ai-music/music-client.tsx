"use client"

import { Pause, Play, Star, X } from "lucide-react"
import { useState } from "react"
import type { Song } from "@/content/songs"
import { useLanguage } from "@/components/language"
import { Collection } from "@/components/collection"
import { genreLabel } from "@/components/collection-filters"
import { MusicPlayer } from "./player"
import "./music.css"

interface Track extends Song {
  category: string
  excerpt: string
  local: boolean
}

export default function Music({ tracks }: { tracks: Track[] }) {
  const { t } = useLanguage()
  const playlist = tracks.filter((t) => t.local)
  const [current, setCurrent] = useState<Song>(() => playlist.find((song) => song.featured) ?? playlist[0])
  const [playing, setPlaying] = useState(false)
  const [embed, setEmbed] = useState<Song | null>(null)
  const [requested, setRequested] = useState(true)
  function select(song: Song) {
    const local = playlist.find((t) => t.sunoId === song.sunoId)
    if (!local) {
      setRequested(false)
      setEmbed(embed?.sunoId === song.sunoId ? null : song)
      return
    }
    setEmbed(null)
    setRequested(local.sunoId !== current?.sunoId || !playing)
    setCurrent(local)
  }
  return (
    <div className="music-page">
      <Collection
        scene="studio"
        title={t("AI Music", "Música con IA")}
        entries={tracks}
        placeholder={t("Search songs...", "Buscar canciones...")}
        tracks
        description={t("Lyrics, loops, and experiments I’ve made with Suno.", "Letras, ritmos y experimentos que he hecho con Suno.")}
        renderEntry={(song) => {
          const active = playing && current?.sunoId === song.sunoId
          const open = embed?.sunoId === song.sunoId
          return (
            <article className="track" data-active={active || open} key={song.sunoId}>
              <img src={`/images/songs/${song.sunoId}.jpeg`} alt="" loading="lazy" />
              <div className="min-w-0">
                {song.featured && (
                  <small className="track-featured">
                    <Star size={12} fill="currentColor" aria-hidden /> {t("Featured", "Destacada")}
                  </small>
                )}
                <h2>{song.title}</h2>
                <p className="muted text-sm mt-1 line-clamp-2">{song.description}</p>
                <small className="muted md:hidden">
                  {genreLabel(song.genre)} · {song.duration}
                </small>
              </div>
              <small className="muted hidden md:block">{genreLabel(song.genre)}</small>
              <span className="tabular-nums hidden sm:block">{song.duration}</span>
              <button
                className="stretched"
                aria-label={active ? t("Pause", "Pausar") : open ? t("Close player", "Cerrar reproductor") : t("Play", "Reproducir")}
                title={(song.local ? "" : t("Suno player · ", "Reproductor de Suno · ")) + song.title}
                aria-description={song.title}
                onClick={() => select(song)}
              >
                {open ? <X size={18} /> : active ? <Pause size={18} /> : <Play size={18} />}
              </button>
            </article>
          )
        }}
      />
      <MusicPlayer
        playlist={playlist}
        current={current}
        requested={requested}
        onRequest={setRequested}
        onPlaying={setPlaying}
        onChange={select}
        embed={embed}
        closeEmbed={() => setEmbed(null)}
      />
    </div>
  )
}
