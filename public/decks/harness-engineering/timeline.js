// One finite sequence per visit. The player supplies elapsed time, so pauses
// and background tabs freeze typing, SVG attributes and movement together.
export class Timeline {
  duration = 0
  still = 0
  actions = new Set()

  constructor(slide) {
    this.slide = slide
  }

  get(id) {
    return typeof id === "string" ? this.slide.querySelector("#" + id) : id
  }

  wait(ms) {
    this.duration += ms
  }

  // Schedule at the current position. Only wait() advances the playhead.
  animate(ms, update, start = this.duration) {
    this.actions.add({ start, ms, update })
  }

  at(update) {
    this.animate(0, update)
  }

  fade(id, ms = 380, to = 1, from = 1 - to) {
    const node = this.get(id)
    this.animate(ms, (p) => {
      const eased = 1 - (1 - p) ** 3
      node.setAttribute("opacity", from + (to - from) * eased)
    })
  }

  type(id, text, speed, caret) {
    const node = this.get(id)
    const ms = text.length * speed
    let last
    this.animate(ms, (p) => {
      const length = Math.round(text.length * p)
      if (length === last) return
      last = length
      node.textContent = text.slice(0, length)
      caret?.(length)
    })
    this.wait(ms)
  }

  // Keep an informative frame for visitors who prefer reduced motion.
  snapshot() {
    this.still = this.duration
  }

  draw(time) {
    for (const action of this.actions) {
      const { start, ms, update } = action
      if (time < start) continue
      const p = ms ? Math.min(1, (time - start) / ms) : 1
      update(p, time - start)
      if (p === 1) this.actions.delete(action)
    }
  }
}
