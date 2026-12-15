// Match only the flowchart syntax we can write back without losing information.
// The renderer also accepts partial input, so a rendered SVG alone isn't enough.
export const shapes = {
  Process: ["[", "]"],
  Rounded: ["(", ")"],
  Decision: ["{", "}"],
  Circle: ["((", "))"],
  Terminal: ["([", "])"],
  Database: ["[(", ")]"],
  Subroutine: ["[[", "]]"],
  Hexagon: ["{{", "}}"],
} as const

export const arrows = {
  Arrow: "-->",
  Dotted: "-.->",
  Thick: "==>",
  Line: "---",
  "Two-way": "<-->",
} as const

export const directions = { LR: "Left to right", TD: "Top to bottom", RL: "Right to left", BT: "Bottom to top" }

export type Shape = keyof typeof shapes
export type Arrow = keyof typeof arrows
export type Direction = keyof typeof directions
export type FlowNode = { id: string; label: string; shape: Shape }
export type FlowEdge = { from: string; to: string; label: string; arrow: Arrow }
export type Flowchart = { direction: Direction; nodes: FlowNode[]; edges: FlowEdge[] }

const shapeNames = (Object.keys(shapes) as Shape[]).sort((a, b) => shapes[b][0].length - shapes[a][0].length)
const arrowNames = Object.keys(arrows) as Arrow[]

export function labelError(label: string, shape?: Shape) {
  const close = shape ? shapes[shape][1] : "|"
  if (label.includes(close)) return `Remove “${close}” from this label.`
  if (label.includes('"')) return "Use curly quotes or single quotes in labels."
  if (label.includes("\\n") || /<br\s*\/?>|&(#\w+|\w+);/i.test(label)) return "Use a single line of plain text."
  return ""
}

export function readFlowchart(code: string): Flowchart | null {
  const [header, ...lines] = code.trim().split(/\r?\n/)
  const direction = header.match(/^(?:graph|flowchart) (LR|TD|TB|RL|BT)$/i)?.[1].toUpperCase()
  if (!direction) return null
  const nodes = new Map<string, FlowNode>()
  const edges: FlowEdge[] = []
  for (const line of lines) {
    let rest = line.trim()
    let pending: Omit<FlowEdge, "to"> | undefined
    while (rest) {
      const id = rest.match(/^[\w]+(?:-\w+)*/)?.[0]
      if (!id || id === "end") return null
      rest = rest.slice(id.length)
      const shape = shapeNames.find((name) => rest.startsWith(shapes[name][0]))
      if (shape) {
        const [open, close] = shapes[shape]
        const end = rest.indexOf(close, open.length)
        if (end < 0) return null
        const label = rest.slice(open.length, end).replace(/^"(.*)"$/, "$1")
        if (end === open.length || labelError(label, shape)) return null
        const previous = nodes.get(id)
        if (previous && (previous.label !== label || previous.shape !== shape)) return null
        nodes.set(id, { id, label, shape })
        rest = rest.slice(end + close.length)
      } else if (!nodes.has(id)) {
        nodes.set(id, { id, label: id, shape: "Process" })
      }
      if (pending) edges.push({ ...pending, to: id })
      rest = rest.trimStart()
      if (!rest) break
      const arrow = arrowNames.find((name) => rest.startsWith(arrows[name]))
      if (!arrow) return null
      rest = rest.slice(arrows[arrow].length)
      let label = ""
      if (rest.startsWith("|")) {
        const end = rest.indexOf("|", 1)
        if (end < 0) return null
        label = rest.slice(1, end).replace(/^"(.*)"$/, "$1")
        if (labelError(label)) return null
        rest = rest.slice(end + 1)
      }
      pending = { from: id, arrow, label }
      rest = rest.trimStart()
      if (!rest) return null
    }
  }
  return { direction: direction === "TB" ? "TD" : (direction as Direction), nodes: [...nodes.values()], edges }
}

export function writeFlowchart({ direction, nodes, edges }: Flowchart) {
  return [
    "flowchart " + direction,
    ...nodes.map(({ id, shape, label }) => {
      const [open, close] = shapes[shape]
      return `  ${id}${open}"${label}"${close}`
    }),
    ...edges.map(({ from, to, arrow, label }) => `  ${from} ${arrows[arrow]}${label ? `|"${label}"|` : ""} ${to}`),
  ].join("\n")
}
