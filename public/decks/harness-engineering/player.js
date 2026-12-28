import { createScene } from "./scenes.js"

const get = (id) => document.getElementById(id)
const viewport = get("viewport")
const stage = get("stage")
const slides = Array.from(stage.children)
const jump = get("jump")
const motion = get("motion")
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
const fullscreen = get("fullscreen")
const zoom = get("zoom")

// Both language versions point to this original Spanish presentation.
if (document.referrer) {
  const from = new URL(document.referrer)
  if (from.origin === location.origin && /^\/panama(\/|$)/.test(from.pathname)) {
    document.querySelector("nav a").href = "/panama/talks"
  }
}

let index, scene, orbit, frame, lastTick
let elapsed = 0
let paused = false
let zoomed = false

function resize() {
  const fit = Math.min(viewport.clientWidth / 1920, viewport.clientHeight / 1080)
  stage.style.setProperty("--scale", zoomed ? Math.max(fit * 1.65, 0.75) : fit)
}

function setZoom(on) {
  zoomed = on
  document.body.classList.toggle("zoomed", on)
  label(zoom, on ? "Ajustar a pantalla" : "Ampliar", "Z")
  resize()
  viewport.scrollTo(0, 0)
}

function label(button, name, key) {
  button.setAttribute("aria-label", name)
  button.title = name + " (" + key + ")"
}

// Originals stay detached. Each visit, replay and new cycle gets fresh SVG,
// text nodes and timings. No slide schedules its own callbacks.
function mount() {
  const slide = slides[index].cloneNode(true)
  stage.replaceChildren(slide)
  scene = createScene(slide)
  orbit = slide.querySelector("animateTransform")?.ownerSVGElement
  orbit?.setCurrentTime(0)
  elapsed = 0
  scene?.draw(0)
}

function tick(now) {
  if (lastTick !== undefined) elapsed += Math.min(100, now - lastTick)
  lastTick = now
  if (elapsed >= scene.duration) mount()
  scene.draw(elapsed)
  frame = requestAnimationFrame(tick)
}

function stop() {
  cancelAnimationFrame(frame)
  lastTick = undefined
  orbit?.pauseAnimations()
}

function syncPlayback() {
  stop()
  document.body.classList.toggle("paused", paused)
  label(motion, paused ? "Reproducir animación" : "Pausar animación", "P")
  if (document.hidden || paused) return
  if (scene) frame = requestAnimationFrame(tick)
  orbit?.unpauseAnimations()
}

function show(next, replay = false) {
  if (next < 0 || next >= slides.length) return
  stop()
  const changed = index !== next
  index = next
  paused = reducedMotion.matches && !replay
  if (!replay) setZoom(false)
  mount()
  if (paused && scene) {
    elapsed = scene.still
    scene.draw(elapsed)
  }
  motion.disabled = get("replay").disabled = !(scene || orbit)
  get("prev").disabled = index === 0
  get("next").disabled = index === slides.length - 1
  if (changed) {
    get("position").textContent = "Diapositiva " + (index + 1) + " de " + slides.length
    get("subject").textContent = slides[index].dataset.label
    get("summary").textContent = slides[index].querySelector(".summary").textContent
    get("notes").scrollTop = 0
  }
  get("counter").textContent = (index + 1) + " / " + slides.length
  jump.selectedIndex = index
  const hash = "#" + (index + 1)
  if (location.hash !== hash) history.replaceState(null, "", hash)
  syncPlayback()
}

function fromAddress() {
  const number = Number(location.hash.slice(1))
  show(Number.isInteger(number) && number > 0 && number <= slides.length ? number - 1 : 0)
}

slides.forEach((slide, i) => jump.add(new Option((i + 1) + ". " + slide.dataset.label)))
jump.onchange = () => show(jump.selectedIndex)
get("prev").onclick = () => show(index - 1)
get("next").onclick = () => show(index + 1)
get("replay").onclick = () => show(index, true)
motion.onclick = () => {
  if (paused && reducedMotion.matches && elapsed === scene?.still) mount()
  paused = !paused
  syncPlayback()
}
zoom.onclick = () => setZoom(!zoomed)
fullscreen.hidden = !document.fullscreenEnabled
fullscreen.onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
}
document.addEventListener("fullscreenchange", () => {
  label(fullscreen, document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa", "F")
})

const shortcuts = {
  ArrowLeft: "prev", ArrowUp: "prev", PageUp: "prev",
  ArrowRight: "next", ArrowDown: "next", PageDown: "next", " ": "next",
  p: "motion", r: "replay", f: "fullscreen", z: "zoom",
}
document.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.target === jump) return
  if (event.key === " " && event.target.closest("button, a")) return
  if (zoomed && event.key.startsWith("Arrow")) return
  const action = shortcuts[event.key] ?? shortcuts[event.key.toLowerCase()]
  if (event.repeat && action !== "prev" && action !== "next") return
  const button = action && get(action)
  if (event.key === "Home") show(0)
  else if (event.key === "End") show(slides.length - 1)
  else if (event.key === "Escape" && zoomed) setZoom(false)
  else if (button && !button.hidden) button.click()
  else return
  event.preventDefault()
})

let start
viewport.addEventListener("touchstart", (event) => {
  start = !zoomed && event.touches.length === 1 ? event.touches[0] : null
}, { passive: true })
viewport.addEventListener("touchend", (event) => {
  if (!start) return
  const dx = event.changedTouches[0].clientX - start.clientX
  const dy = event.changedTouches[0].clientY - start.clientY
  if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) show(index + (dx > 0 ? -1 : 1))
  start = null
})

new ResizeObserver(resize).observe(viewport)
reducedMotion.addEventListener("change", () => show(index))
document.addEventListener("visibilitychange", syncPlayback)
window.addEventListener("hashchange", fromAddress)
window.addEventListener("pagehide", stop)
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return
  if (location.hash !== "#" + (index + 1)) return fromAddress()
  // A restored page is a fresh visit unless the viewer deliberately paused it.
  if (!paused) mount()
  syncPlayback()
})
fromAddress()
