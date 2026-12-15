"use client"

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from "react"
import { renderMermaidSVG } from "beautiful-mermaid"
import { ArrowRightFromLine, CodeXml, MousePointer2, MoveRight, Plus, Trash2, Workflow, X } from "lucide-react"
import {
  GenericJsxEditor,
  useCodeBlockEditorContext,
  useLexicalNodeRemove,
  useMdastNodeUpdater,
  type CodeBlockEditorProps,
  type JsxEditorProps,
} from "@mdxeditor/editor"
import {
  arrows,
  directions,
  labelError,
  readFlowchart,
  shapes,
  writeFlowchart,
  type Arrow,
  type Direction,
  type Flowchart,
  type Shape,
} from "./flowchart"
import "./diagram-editor.css"

export function DiagramBlock({ code, focusEmitter }: CodeBlockEditorProps) {
  const { lexicalNode, parentEditor, setCode } = useCodeBlockEditorContext()
  const block = useRef<HTMLDivElement>(null)
  useEffect(() => {
    focusEmitter.subscribe(() => block.current?.scrollIntoView({ block: "nearest" }))
  }, [focusEmitter])
  return (
    <div ref={block}>
      <DiagramEditor code={code} update={setCode} remove={() => parentEditor.update(() => lexicalNode.remove())} />
    </div>
  )
}

export function DiagramComponent(props: JsxEditorProps) {
  const { attributes } = props.mdastNode
  const chart = attributes.find((attr) => attr.type === "mdxJsxAttribute" && attr.name === "chart")
  const update = useMdastNodeUpdater<typeof props.mdastNode>()
  const remove = useLexicalNodeRemove()
  if (chart?.type !== "mdxJsxAttribute" || typeof chart.value !== "string") return <GenericJsxEditor {...props} />
  return (
    <DiagramEditor
      code={chart.value}
      remove={remove}
      update={(value) =>
        update({ attributes: attributes.map((attr) => (attr === chart ? { ...chart, value } : attr)) })
      }
    />
  )
}

type Selection = { node: string } | { edge: number }
type Props = { code: string; update: (code: string) => void; remove: () => void }

function DiagramEditor({ code, update, remove }: Props) {
  const graph = useMemo(() => readFlowchart(code), [code])
  const [source, showSource] = useState(false)
  const [selected, select] = useState<Selection>()
  const [connecting, connect] = useState(false)
  const [error, setError] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const node = selected && "node" in selected ? graph?.nodes.find((n) => n.id === selected.node) : undefined
  const edge = selected && "edge" in selected ? graph?.edges[selected.edge] : undefined
  const visual = graph && !source
  const canvas = useRef<HTMLDivElement>(null)
  const drag = useRef<{ from: string; line: SVGLineElement; x: number; y: number } | null>(null)
  const dragged = useRef(false)
  const id = useId().replace(/\W/g, "")
  const svg = useMemo(() => {
    try {
      // Use the article renderer, including its automatic layout and arrow routing.
      return renderMermaidSVG(code, { font: "sans-serif", transparent: true, padding: 24 }).replace(
        /(id="|url\(#)arrowhead/g,
        "$1" + id + "-arrowhead",
      )
    } catch {
      return ""
    }
  }, [code, id])

  useLayoutEffect(() => {
    const root = canvas.current
    if (!root) return
    root.innerHTML = svg
    const drawing = root.querySelector("svg")
    // Fit small charts on phones, scroll larger charts before text gets too small.
    if (drawing) drawing.style.minWidth = drawing.viewBox.baseVal.width * 0.82 + "px"
    if (!visual) return
    function button(el: SVGElement, name: string) {
      el.setAttribute("tabindex", "0")
      el.setAttribute("role", "button")
      el.setAttribute("aria-label", name)
    }
    root.querySelectorAll<SVGGElement>(".node").forEach((el) => {
      button(el, "Node " + (el.dataset.label || el.dataset.id))
    })
    const labels = root.querySelectorAll<SVGGElement>(".edge-label")
    let labelIndex = 0
    root.querySelectorAll<SVGPolylineElement>(".edge").forEach((el, index) => {
      el.dataset.edge = String(index)
      const { from, to, label } = el.dataset
      const name = (key?: string) => graph.nodes.find((n) => n.id === key)?.label || key
      button(el, `Connection from ${name(from)} to ${name(to)}`)
      if (label && labels[labelIndex]) labels[labelIndex++].dataset.edge = String(index)
      // Make thin lines easy to click without changing their rendered width.
      const hit = document.createElementNS(el.namespaceURI, "polyline")
      hit.setAttribute("points", el.getAttribute("points") || "")
      hit.setAttribute("class", "edge-hit")
      hit.setAttribute("data-edge", String(index))
      el.before(hit)
    })
  }, [svg, graph, visual])

  useLayoutEffect(() => {
    if (!visual) return
    canvas.current?.querySelectorAll<SVGElement>('[role="button"]').forEach((el) => {
      const active = el.dataset.id
        ? el.dataset.id === node?.id
        : !!selected && "edge" in selected && Number(el.dataset.edge) === selected.edge
      el.setAttribute("aria-pressed", String(active))
    })
  }, [visual, selected, node, svg])

  useEffect(() => {
    setError("")
    if (selected && !connecting) {
      input.current?.select()
      canvas.current
        ?.querySelector('[aria-pressed="true"]')
        ?.scrollIntoView({ block: "nearest", inline: "nearest" })
    }
  }, [selected, connecting])

  useLayoutEffect(() => {
    if (selected) input.current?.parentElement?.scrollIntoView({ block: "nearest" })
  }, [svg, selected])

  function change(patch: Partial<Flowchart>) {
    if (!graph) return
    setError("")
    update(writeFlowchart({ ...graph, ...patch }))
  }
  function add(from?: string) {
    if (!graph) return
    let i = 1
    while (graph.nodes.some((n) => n.id === "N" + i)) i++
    const id = "N" + i
    change({
      nodes: [...graph.nodes, { id, label: "New step", shape: "Process" }],
      edges: from ? [...graph.edges, { from, to: id, label: "", arrow: "Arrow" }] : graph.edges,
    })
    connect(false)
    select({ node: id })
  }
  function link(from: string, to: string) {
    if (!graph || from === to) return
    const existing = graph.edges.findIndex((e) => e.from === from && e.to === to)
    if (existing < 0) change({ edges: [...graph.edges, { from, to, label: "", arrow: "Arrow" }] })
    select({ edge: existing < 0 ? graph.edges.length : existing })
    connect(false)
  }
  function startDrag(e: PointerEvent<HTMLDivElement>) {
    dragged.current = false
    if (!visual || e.button !== 0 || !(e.target instanceof Element)) return
    const origin = e.target.closest<SVGGElement>(".node")
    const svg = origin?.ownerSVGElement
    if (!svg || !origin?.dataset.id) return
    const bounds = origin.getBBox()
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line")
    line.setAttribute("x1", String(bounds.x + bounds.width / 2))
    line.setAttribute("y1", String(bounds.y + bounds.height / 2))
    line.setAttribute("class", "pending-link")
    drag.current = { from: origin.dataset.id, line, x: e.clientX, y: e.clientY }
    origin.setPointerCapture(e.pointerId)
  }
  function moveDrag(e: PointerEvent<HTMLDivElement>) {
    const state = drag.current
    if (!state || !(e.target instanceof SVGElement)) return
    const svg = e.target.ownerSVGElement
    const matrix = svg?.getScreenCTM()
    if (!svg || !matrix || Math.hypot(state.x - e.clientX, state.y - e.clientY) < 5) return
    dragged.current = true
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse())
    state.line.setAttribute("x2", String(point.x))
    state.line.setAttribute("y2", String(point.y))
    svg.append(state.line)
  }
  function endDrag(e: PointerEvent<HTMLDivElement>) {
    const state = drag.current
    if (!state) return
    state.line.remove()
    drag.current = null
    if (!dragged.current || e.type !== "pointerup") return
    const to = document.elementFromPoint(e.clientX, e.clientY)?.closest<SVGGElement>(".node")
    if (to?.dataset.id && e.currentTarget.contains(to)) link(state.from, to.dataset.id)
  }
  function pick(target: EventTarget) {
    if (!(target instanceof Element) || !visual) return
    const element = target.closest<SVGElement>(".node, [data-edge]")
    const to = element?.dataset.id
    if (to && connecting && node) {
      link(node.id, to)
    } else if (to) select({ node: to })
    else if (element?.dataset.edge && !connecting) select({ edge: Number(element.dataset.edge) })
    else {
      select(undefined)
      connect(false)
    }
  }
  function edit(label: string, shape = node?.shape, arrow = edge?.arrow) {
    if (!graph) return
    const warning = labelError(label, shape)
    if (warning) return setError(warning)
    if (node && shape) change({ nodes: graph.nodes.map((n) => (n === node ? { ...n, label, shape } : n)) })
    if (edge && arrow) change({ edges: graph.edges.map((e) => (e === edge ? { ...e, label, arrow } : e)) })
  }
  function deleteSelection() {
    if (!graph) return
    change({
      nodes: graph.nodes.filter((n) => n !== node),
      edges: graph.edges.filter((e) => e !== edge && e.from !== node?.id && e.to !== node?.id),
    })
    select(undefined)
  }
  return (
    <section
      className="diagram"
      aria-label="Mermaid diagram"
      contentEditable={false}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          connect(false)
          select(undefined)
          showSource(false)
        }
        if (!((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s")) e.stopPropagation()
      }}
    >
      <div className="diagram-bar">
        <span>
          <Workflow size={18} />
          {graph ? "Flowchart" : "Mermaid"}
        </span>
        {visual && (
          <>
            <button onClick={() => add()}>
              <Plus />
              Add node
            </button>
            <button
              disabled={graph.nodes.length < 2}
              aria-pressed={connecting}
              onClick={() => {
                if (edge) select(undefined)
                connect(!connecting)
              }}
            >
              <MoveRight />
              Connect
            </button>
            <select
              aria-label="Flow direction"
              value={graph.direction}
              onChange={(e) => change({ direction: e.target.value as Direction })}
            >
              {Object.entries(directions).map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </>
        )}
        {graph && (
          <button
            aria-label="Mermaid source"
            title="Mermaid source"
            aria-pressed={source}
            onClick={() => {
              select(undefined)
              connect(false)
              showSource(!source)
            }}
          >
            <CodeXml />
          </button>
        )}
        <button aria-label="Delete diagram" title="Delete diagram" onClick={remove}>
          <Trash2 />
        </button>
      </div>
      {svg ? (
        <div
          ref={canvas}
          className="diagram-canvas"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClick={(e) => {
            if (!dragged.current) pick(e.target)
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              pick(e.target)
            }
          }}
        />
      ) : (
        <div className="diagram-hint">Check the Mermaid syntax to see a preview.</div>
      )}
      {!visual ? (
        <>
          {!graph && (
            <div className="diagram-hint">
              Edit this diagram in Mermaid. Visual controls support simple flowcharts.
            </div>
          )}
          <textarea
            aria-label="Mermaid code"
            spellCheck={false}
            value={code}
            onChange={(e) => {
              showSource(true)
              update(e.target.value)
            }}
          />
        </>
      ) : connecting ? (
        <div className="diagram-hint" role="status">
          {node ? `Choose a destination for “${node.label}”.` : "Choose the starting node."}
          <button onClick={() => connect(false)}>Cancel</button>
        </div>
      ) : node || edge ? (
        <div className="diagram-properties">
          <input
            ref={input}
            aria-label={node ? "Node label" : "Connection label"}
            placeholder={node ? "Node label" : "Connection label (optional)"}
            value={node?.label ?? edge?.label ?? ""}
            onChange={(e) => edit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") select(undefined)
            }}
          />
          {node && (
            <>
              <select
                aria-label="Node shape"
                value={node.shape}
                onChange={(e) => edit(node.label, e.target.value as Shape)}
              >
                {Object.keys(shapes).map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
              <button onClick={() => add(node.id)}>
                <ArrowRightFromLine />
                Add step
              </button>
            </>
          )}
          {edge && (
            <select
              aria-label="Connection style"
              value={edge.arrow}
              onChange={(e) => edit(edge.label, undefined, e.target.value as Arrow)}
            >
              {Object.keys(arrows).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          )}
          <button aria-label={node ? "Delete node" : "Delete connection"} onClick={deleteSelection}>
            <Trash2 />
          </button>
          <button aria-label="Finish editing" onClick={() => select(undefined)}>
            <X />
          </button>
          {error && <span role="alert">{error}</span>}
        </div>
      ) : (
        <div className="diagram-hint">
          <MousePointer2 />
          {graph.nodes.length
            ? "Select a node or arrow to edit. Drag between nodes to connect."
            : "Add a node to start your flowchart."}
        </div>
      )}
    </section>
  )
}
