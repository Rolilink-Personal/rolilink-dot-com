import { useLanguage } from "@/components/language"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX, X } from "lucide-react"
import type { Song } from "@/content/songs"

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0")
}

interface PlayerProps {
  playlist: Song[]
  current: Song
  requested: boolean
  onRequest: (value: boolean) => void
  onPlaying: (playing: boolean) => void
  onChange: (song: Song) => void
  embed: Song | null
  closeEmbed: () => void
}

export function MusicPlayer({
  playlist,
  current,
  requested,
  onRequest,
  onPlaying,
  onChange,
  embed,
  closeEmbed,
}: PlayerProps) {
  const { t } = useLanguage()
  const ref = useRef<HTMLAudioElement>(null)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.22)
  const [muted, setMuted] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const audio = ref.current!
    audio.volume = volume
    audio.muted = muted
  }, [volume, muted])
  useEffect(() => {
    const audio = ref.current!
    // Cached metadata can be available before hydration attaches media events.
    if (Number.isFinite(audio.duration)) setDuration(audio.duration)
    let cancelled = false
    if (requested) {
      audio.play().catch((error) => {
        if (cancelled) return
        onRequest(false)
        if (error.name !== "NotAllowedError" && error.name !== "AbortError") setFailed(true)
      })
    } else audio.pause()
    return () => {
      cancelled = true
      audio.pause()
    }
  }, [requested, current, onRequest])
  function advance(offset: number) {
    onChange(
      playlist[
        (playlist.findIndex((t) => t.sunoId === current.sunoId) + offset + playlist.length) % playlist.length
      ],
    )
  }
  return (
    <aside className="music-widget" aria-label={t("Music player", "Reproductor de música")}>
      <audio
        ref={ref}
        src={"/music/" + current.sunoId + ".mp3"}
        preload="metadata"
        onLoadStart={() => {
          setElapsed(0)
          setDuration(0)
          setFailed(false)
        }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          setElapsed(e.currentTarget.currentTime)
          if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration)
        }}
        onPlaying={() => {
          onPlaying(true)
          setFailed(false)
        }}
        onPause={(e) => {
          onPlaying(false)
          if (e.currentTarget.paused && !e.currentTarget.ended && e.currentTarget.readyState > 0)
            onRequest(false)
        }}
        onEnded={() => advance(1)}
      />
      {embed && (
        <div className="suno-track">
          <div className="flex items-center gap-3">
            <strong className="truncate mr-auto">{embed.title}</strong>
            <a href={"https://suno.com/song/" + embed.sunoId} target="_blank" rel="noopener noreferrer">
              {t("Open on Suno", "Abrir en Suno")} <ArrowUpRight size={15} />
            </a>
            <button aria-label={t("Close Suno player", "Cerrar reproductor de Suno")} onClick={closeEmbed}>
              <X size={20} />
            </button>
          </div>
          <iframe
            key={embed.sunoId}
            title={embed.title}
            src={"https://suno.com/embed/" + embed.sunoId}
            allow="autoplay"
          />
        </div>
      )}
      <div className="music-console wrap">
        <div className="queued">
          <img alt="" src={"/images/songs/" + current.sunoId + ".jpeg"} />
          <div className="min-w-0">
            <div className="listening">
              {requested && (
                <span aria-hidden className="levels">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              )}
              {failed
                ? t("Audio unavailable", "Audio no disponible")
                : requested
                  ? t("Now playing", "En reproducción")
                  : embed
                    ? t("Paused", "En pausa")
                    : t("Background music", "Música de fondo")}
            </div>
            <a
              className="track-link"
              href={"https://suno.com/song/" + current.sunoId}
              target="_blank"
              rel="noopener noreferrer"
              title={t("Open on Suno", "Abrir en Suno")}
            >
              <strong className="truncate">{current.title}</strong>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="transport">
          <button aria-label={t("Previous track", "Canción anterior")} onClick={() => advance(-1)}>
            <SkipBack size={18} fill="currentColor" />
          </button>
          <button
            className="listen"
            aria-label={requested ? t("Pause background music", "Pausar música de fondo") : t("Play background music", "Reproducir música de fondo")}
            onClick={() => {
              if (embed) closeEmbed()
              onRequest(!requested)
            }}
          >
            {requested ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <button aria-label={t("Next track", "Canción siguiente")} onClick={() => advance(1)}>
            <SkipForward size={18} fill="currentColor" />
          </button>
        </div>
        <div className="timeline">
          <span>{clock(elapsed)}</span>
          <input
            type="range"
            aria-label={t("Seek", "Posición")}
            min={0}
            max={duration || 1}
            step=".1"
            value={elapsed}
            disabled={!duration}
            aria-valuetext={clock(elapsed)}
            style={{ backgroundSize: (100 * elapsed) / (duration || 1) + "% 100%" }}
            onChange={(e) => {
              ref.current!.currentTime = Number(e.target.value)
              setElapsed(Number(e.target.value))
            }}
          />
          <span>{duration ? clock(duration) : current.duration}</span>
        </div>
        <div className="volume">
          <button
            aria-label={muted || !volume ? t("Unmute", "Activar sonido") : t("Mute", "Silenciar")}
            onClick={() => {
              if (!volume) setVolume(0.22)
              setMuted(volume > 0 && !muted)
            }}
          >
            {muted || !volume ? <VolumeX size={19} /> : <Volume2 size={19} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step=".01"
            aria-label={t("Volume", "Volumen")}
            value={muted ? 0 : volume}
            style={{ backgroundSize: (muted ? 0 : volume * 100) + "% 100%" }}
            onChange={(e) => {
              setMuted(false)
              setVolume(Number(e.target.value))
            }}
          />
        </div>
      </div>
    </aside>
  )
}
