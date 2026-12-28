import { Timeline } from "./timeline.js"

const ink = "#191919"
const paper = "#faf9f5"
const clay = "#c15f3c"
const gold = "#d4a27f"

function set(node, attributes) {
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value)
}

function svg(parent, name, attrs, text) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", name)
  set(el, attrs)
  if (text) el.textContent = text
  parent.append(el)
  return el
}

function grid(t, id, cols, gap, r = 4, rows = 4) {
  const parent = t.get(id)
  const dots = Array.from({ length: cols * rows }, (_, i) =>
    svg(parent, "circle", { cx: (i % cols) * gap, cy: Math.floor(i / cols) * gap, r, fill: gold, opacity: 0.24 }),
  )
  // Sample the same sequence on every replay. When the model is idle the
  // dots dim and stop changing.
  return function pulse(ms, interval = 120, start = t.duration) {
    let last
    t.animate(ms, (p, elapsed) => {
      const step = Math.floor(elapsed / interval)
      if (step === last && p < 1) return
      last = step
      dots.forEach((dot, i) => {
        const lit = p < 1 && Math.cos(i * 254.3 + step * (i + 1)) > 0.28
        set(dot, { opacity: lit ? 0.95 : 0.24, r: lit ? r + 0.7 : r })
      })
    }, start)
  }
}

function editor(t) {
  grid(t, "agent-neurons", 8, 24)(Infinity)
  const lines = [
    "function Agent() {",
    "  const [reply, setReply] = useState(null);",
    "  useEffect(() => {",
    "    runAgent(task).then(setReply);",
    "  }, []);",
    "  return <pre>{reply}</pre>;",
    "}",
  ]
  const caret = t.get("agent-caret")
  t.wait(750)
  t.fade("agent-arrow")
  t.wait(560)
  t.fade("agent-editor", 420)
  t.wait(640)
  t.at(() => set(caret, { opacity: 1 }))
  lines.forEach((line, row) => {
    const target = t.get("line-" + (row + 1))
    let column = 0
    const parts = line.split(/\b(function|const|useState|useEffect|null|return)\b/)
    parts.forEach((text, i) => {
      if (!text) return
      const span = svg(target, "tspan", { fill: i % 2 ? clay : ink })
      const start = column
      t.type(span, text, 32, (n) => set(caret, { x: 130 + (start + n) * 7.8, y: 488 + row * 22 }))
      column += text.length
    })
    t.wait(120)
  })
  t.at(() => set(caret, { opacity: 0 }))
  t.snapshot()
  t.wait(1450)
  t.fade("agent-editor", 420, 0)
  t.fade("agent-arrow", 360, 0)
  t.wait(800)
}

function chip(parent, label, small, dark) {
  const width = small ? Math.max(56, 11 * label.length + 24) : Math.max(70, 14 * label.length + 28)
  const group = svg(parent, "g", { opacity: 0 })
  const rect = svg(group, "rect", {
    width, height: small ? 36 : 44, rx: 9, fill: dark ? ink : paper, stroke: clay, "stroke-width": 1.5,
  })
  svg(group, "text", {
    x: width / 2, y: small ? 23 : 29, "text-anchor": "middle", "font-family": "JetBrains Mono, monospace",
    "font-size": small ? 14 : 22, fill: dark ? paper : ink,
  }, label)
  return { group, rect, width }
}

function move(t, node, x, y, toX, toY, ms) {
  t.animate(ms, (p) => {
    const f = (1 - Math.cos(p * Math.PI)) / 2
    const position = [x + (toX - x) * f, y + (toY - y) * f]
    node.setAttribute("transform", "translate(" + position.join(" ") + ")")
  })
}

function predict(t) {
  const pulse = grid(t, "autoreg-weights", 6, 24)
  const input = t.get("autoreg-input")
  const output = t.get("autoreg-output")
  const trail = t.get("autoreg-loop")
  set(trail, {
    d: "M580 312 V438 Q580 478 540 478 H110 Q70 478 70 438 V428",
    stroke: clay, fill: "none", "stroke-dasharray": "6 6", "marker-end": "url(#arr-autoreg)",
  })
  const seed = ["el", "modelo", "es"]
  seed.forEach((word, i) => {
    const { group, width, rect } = chip(input, word, true, false)
    set(group, { transform: "translate(" + (120 - width) + " " + (130 + i * 44) + ")", opacity: 1 })
    set(rect, { stroke: "#d1cfc6" })
  })
  for (const [i, word] of ["el", "cerebro", "del", "agente", "[END]"].entries()) {
    pulse(1080)
    t.wait(700)
    const { group, width, rect } = chip(output, word, true, word === "[END]")
    t.fade(group, 280)
    move(t, group, 500, 262, 540, 262, 380)
    t.wait(830)
    if (word === "[END]") break
    t.fade(trail, 300, 0.65, 0)
    t.wait(280)
    const x = 120 - width
    move(t, group, 540, 262, 540, 460, 360)
    t.wait(360)
    move(t, group, 540, 460, x, 460, 520)
    t.wait(520)
    move(t, group, x, 460, x, 130 + (i + 3) * 44, 360)
    t.wait(360)
    t.at(() => {
      input.append(group)
      set(rect, { stroke: "#d1cfc6" })
    })
    t.fade(trail, 280, 0, 0.65)
    t.wait(380)
  }
  t.snapshot()
  t.wait(1250)
  t.fade(input, 500, 0)
  t.fade(output, 500, 0)
  t.wait(800)
}

function tokens(t) {
  grid(t, "tokens-neurons", 8, 22)(Infinity)
  const input = t.get("tokens-input")
  const output = t.get("tokens-output")
  const chips = ["¿qué", "es", "un", "harness?"].map((text) => chip(input, text, false, false))
  let x = 587 - chips.reduce((sum, entry) => sum + entry.width + 12, 0)
  t.wait(500)
  for (const { group, width } of chips) {
    t.fade(group, 250)
    move(t, group, -160, 198, x, 198, 480)
    x += width + 12
    t.wait(180)
  }
  t.wait(500)
  x = 925
  for (const word of ["Es", "el", "código", "que", "rodea", "al…"]) {
    const { group, width } = chip(output, word, false, true)
    t.fade(group, 280)
    move(t, group, 870, 198, x, 198, 360)
    x += width + 12
    t.wait(740)
  }
  t.snapshot()
  t.wait(1200)
  t.fade(input, 480, 0)
  t.fade(output, 480, 0)
  t.wait(800)
}

function phrases(t, words, root) {
  const output = root ? root.querySelector(".t-text") : t.get("qmf-out")
  const caret = root ? root.querySelector(".t-caret") : t.get("qmf-caret")
  t.animate(Infinity, (_, ms) => { caret.style.opacity = Math.floor(ms / 520) % 2 ? 0 : 1 })
  t.wait(500)
  for (const word of words) {
    t.type(output, word, 71)
    if (!t.still) t.snapshot()
    t.wait(1550)
    const erase = word.length * 28
    t.animate(erase, (p) => {
      const length = Math.round((1 - p) * word.length)
      if (output.textContent.length !== length) output.textContent = word.slice(0, length)
    })
    t.wait(erase + 280)
  }
}

function memory(t) {
  const pulse = grid(t, "memory-neurons", 7, 22, 3.2)
  const history = t.get("memory-stack")
  const caption = t.get("memory-caption")
  const bracket = t.get("memory-bracket")
  const turns = [
    ["¿qué hora es?", "las 10:42."],
    ["¿y mañana llueve?", "sí, lloverá."],
    ["gracias, ¿algo más?", "no, eso es todo."],
  ]
  function row(index, text) {
    const user = index % 2 === 0
    const y = 70 + index * 42
    const g = svg(history, "g", { opacity: 0 })
    const stroke = user ? "#cecdc5" : "#73604c"
    svg(g, "rect", { width: 320, height: 32, rx: 8, fill: user ? paper : ink, stroke })
    svg(g, "path", { d: "M56 6v20", stroke })
    svg(g, "text", {
      x: 28, y: 20, "text-anchor": "middle", "font-family": "Inter", "font-size": 10,
      "font-weight": 700, fill: user ? "#5e5d59" : gold,
    }, user ? "USER" : "ASSIST")
    svg(g, "text", { x: 72, y: 21, fill: user ? ink : paper }, "«" + text + "»")
    t.fade(g, 450)
    move(t, g, 50, y + 10, 50, y, 450)
    t.wait(550)
    t.at(() => set(bracket, { d: "M40 66H30V" + (y + 36) + "H40" }))
  }
  set(bracket, { d: "" })
  caption.textContent = ""
  t.wait(850)
  turns.forEach(([question, answer], i) => {
    t.at(() => { t.get("memory-turn-label").textContent = "TURNO " + (i + 1) })
    row(i * 2, question)
    t.at(() => {
      caption.textContent = i ? "El harness envía los " + (2 * i + 1) + " mensajes al modelo." : "El harness envía un mensaje al modelo."
    })
    t.wait(280)
    t.fade("memory-arrow", 450)
    t.wait(380)
    pulse(700)
    t.wait(900)
    t.fade("memory-arrow", 360, 0)
    t.wait(360)
    row(i * 2 + 1, answer)
    t.wait(700)
  })
  t.at(() => { caption.textContent = "El modelo no recuerda la conversación. El harness vuelve a enviar el historial." })
  t.snapshot()
  t.wait(2500)
}

function loop(t) {
  const pulse = grid(t, "loop-neurons", 6, 22, 3.2)
  t.wait(450)
  for (const tool of ["read_file", "grep", "write_file", null]) {
    pulse(600)
    t.wait(450)
    t.fade("loop-arrow-1")
    t.wait(220)
    t.at(() => {
      t.get("loop-response-body").textContent = tool ? '{ tool: "' + tool + '" }' : '"Listo, archivo creado."'
      t.get("loop-check-body").textContent = tool ? "no — sigue" : "sí — fin"
      set(t.get("loop-check-body"), { fill: tool ? clay : "#3f7e4d" })
    })
    t.fade("loop-response")
    t.wait(700)
    t.fade("loop-arrow-2")
    t.wait(220)
    t.fade("loop-check")
    t.wait(700)
    if (tool) {
      t.fade("loop-arrow-3")
      t.wait(220)
      t.fade("loop-tool")
      t.wait(700)
      t.fade("loop-arrow-4")
      t.wait(550)
      if (!t.still) t.snapshot()
      for (const id of ["tool", "arrow-3", "arrow-4"]) t.fade("loop-" + id, 420, 0)
    } else t.wait(1600)
    for (const id of ["response", "check", "arrow-1", "arrow-2"]) t.fade("loop-" + id, 420, 0)
    t.wait(520)
  }
}

function call(t) {
  const pulse = grid(t, "call-neurons", 8, 22, 3.4, 6)
  function message(id, x, lines, speed) {
    const parent = t.get("call-" + id)
    const caret = t.get("call-" + id + "-caret")
    const group = svg(parent, "g", { opacity: 0 })
    t.at(() => {
      set(group, { opacity: 1 })
      set(caret, { opacity: 1 })
    })
    lines.forEach((text, index) => {
      const y = 140 + index * 32
      const line = svg(group, "text", { x, y })
      t.type(line, text, speed, (n) => set(caret, { x: x + n * 12, y: y - 22 }))
    })
    t.at(() => set(caret, { opacity: 0 }))
    return group
  }
  for (const [question, answer] of [
    ["¿Capital de Francia?", ['  "content": "París.",']],
    ["Escribe un haiku.", ['  "content": "Luna llena —', "      el río se queda", '      sin palabras.",']],
  ]) {
    t.wait(700)
    const request = message("request", 32, [
      "{", '  "messages": [', '    { "role": "user",', '      "content":', '        "' + question + '" }', "  ]", "}",
    ], 18)
    t.wait(400)
    t.fade("call-arrow-in")
    t.wait(320)
    pulse(3200, 90)
    t.wait(900)
    t.fade("call-arrow-out")
    t.wait(300)
    const response = message("response", 1072, [
      "{", '  "role": "assistant",', ...answer, '  "stop_reason": "end_turn"', "}",
    ], 22)
    t.wait(500)
    if (!t.still) t.snapshot()
    t.wait(850)
    for (const id of ["call-arrow-in", "call-arrow-out", request, response]) t.fade(id, 350, 0)
    t.wait(500)
  }
}

function harness(t) {
  const tools = Array.from(t.get("harness-tools").querySelectorAll(".tool"))
  grid(t, "harness-neurons", 8, 22, 3.2)(Infinity, 320)
  t.wait(450)
  for (const labels of [
    ["read_file", "bash", "grep", "write_file"],
    ["web_fetch", "glob", "python", "edit"],
    ["apply_patch", "list_dir", "run_tests", "commit"],
  ]) {
    tools.forEach((tool, i) => {
      t.at(() => {
        const text = tool.querySelector("text")
        text.textContent = labels[i]
        const width = Math.max(72, labels[i].length * 9.2 + 28)
        set(tool.querySelector("rect"), { x: Number(text.getAttribute("x")) - width / 2, width })
      })
      t.fade(tool, 580)
      t.wait(380)
    })
    t.wait(500)
    if (!t.still) t.snapshot()
    t.wait(1000)
    for (const tool of [...tools].reverse()) {
      t.fade(tool, 550, 0)
      t.wait(280)
    }
    t.wait(700)
  }
}

// The same example spans five slides. Each one starts with its own copy of
// the appropriate context window, so it can also be visited directly by URL.
const turns = {
  plan: {
    thought: [
      "El usuario reporta un bug", "en el login con tokens", "expirados.", "", "Plan:",
      "  1. Listar src/", "  2. Leer auth.ts", "  3. Proponer fix",
    ],
    output: ["{", '  "name": "list_files",', '  "args": {', '    "path": "src/"', "  }", "}"],
    cell: 6,
  },
  decide: {
    thought: [
      "Listé src/. Veo auth.ts", "junto con db.ts, routes.ts", "y otros archivos.", "",
      "auth.ts es el candidato", "más probable.", "", "Siguiente paso:", "  Leer src/auth.ts para", "  encontrar el error.",
    ],
    output: ["{", '  "name": "read_file",', '  "args": {', '    "path": "src/auth.ts"', "  }", "}"],
    cell: 9,
  },
  act: {
    thought: [
      "Ya leí auth.ts.", "En la línea 13, ante un", "token vencido, devuelve",
      "false sin intentar refresh.", "Voy a aplicar un parche.",
    ],
    output: [
      "{", '  "name": "apply_diff",', '  "args": {', '    "file": "src/auth.ts",', '    "patch":',
      "-     return false;", "+     return refresh(token);", "  }", "}",
    ],
    cell: 12,
  },
  end: {
    thought: [
      "apply_diff devolvió OK.", "El parche reemplaza el", "return false; por un",
      "refresh(token). Eso debería", "resolver el bug del login.", "No necesito más tools.",
    ],
    output: [
      "Listo. El bug en src/auth.ts", "estaba en la línea 13: ante", "un token vencido devolvía",
      "false en vez de intentar", "renovarlo.", "", "Apliqué un parche que llama", "a refresh(token). El login",
      "con tokens expirados ya", "debería funcionar.",
    ],
    cell: 15,
  },
}

function walkthrough(t, step) {
  const id = (name) => step + "-" + name
  function show(name, pause = 300, ms = 380) {
    t.fade(id(name), ms)
    t.wait(ms + pause)
  }
  function append(index, pause) {
    t.at(() => {
      set(t.get(id("cell-L" + index)), { opacity: 0 })
      set(t.get(id("label-L" + index)), { opacity: 0 })
    })
    show("cell-L" + index + "-filled", pause, 350)
  }
  function highlight(tool) {
    t.at(() => {
      set(t.get(id("tool-" + tool + "-rect")), { fill: clay, stroke: clay })
      set(t.get(id("tool-" + tool + "-text")), { fill: paper })
    })
    t.wait(450)
  }
  function lines(prefix, text, speed) {
    text.forEach((line, i) => {
      t.type(id(prefix + "-l" + (i + 1)), line, speed)
      t.wait(30)
    })
  }
  t.wait(1000)
  if (step === "exec") {
    const cell = t.get("exec-cell-L7-rect")
    t.animate(400, (p) => set(cell, { stroke: clay, "stroke-width": 2, "stroke-opacity": p }))
    t.wait(900)
    show("arrow-detect", 500)
    show("arrow-invoke")
    highlight("list_files")
    show("arrow-execute", 700, 480)
    show("arrow-result", 300, 480)
    show("result-card", 700, 500)
    show("arrow-return", 600, 480)
    show("arrow-append", 400, 480)
    append(8, 0)
  } else {
    if (step === "plan") {
      show("arrow-user", 350)
      append(5, 700)
    }
    const { thought, output, cell } = turns[step]
    show("arrow-observe", 450)
    show("arrow-think", 400)

    const pulse = grid(t, id("neurons"), 14, 30, 4, cell > 10 ? 3 : 4)
    const thinking = t.duration
    t.wait(900)
    show("response-frame", 200)
    show("thinking-card", 0, 320)
    lines("think", thought, 12)
    t.wait(300)
    show(step === "end" ? "message-card" : "toolcall-card", 0, 320)
    lines(step === "end" ? "msg" : "tool", output, 14)
    pulse(t.duration - thinking, 90, thinking)
    t.wait(450)

    if (step === "plan") show("arrow-append")
    else if (step === "decide") {
      show("arrow-append-1", 350)
      show("arrow-append-2")
    } else show("arrow-response")
    append(cell, 200)
    append(cell + 1, 500)

    if (step === "act") {
      show("arrow-invoke")
      highlight("apply_diff")
      show("arrow-execute", 450, 420)
      t.fade("act-file-before", 450, 0)
      show("file-after", 0, 450)
      t.at(() => { t.get("act-file-status").textContent = "archivo: 1 cambio aplicado · OK" })
      t.wait(600)
      show("arrow-result", 400)
      show("arrow-result-append", 250)
      append(14, 0)
    } else if (step === "end") {
      t.at(() => {
        t.get("end-loop-label").textContent = "done = true"
        set(t.get("end-loop-label"), { fill: "#446d39" })
      })
      t.fade("end-loop-ring", 400, 0.25, 1)
      t.wait(400)
      show("done-stamp", 500)
      show("arrow-answer", 0)
    } else {
      const arrows = step === "plan" ? ["user", "append"] : ["append-1", "append-2"]
      for (const name of arrows) t.fade(id("arrow-" + name), 600, 0)
      t.wait(600)
    }
  }
  t.snapshot()
  t.wait(5000)
}

function thanks(t) {
  const layers = [4, 3, 3, 2].map((size, column) =>
    Array.from({ length: size }, (_, i) => ({ x: 50 + 140 * column, y: 280 * (i + 1) / (size + 1) })),
  )
  const nodes = []
  t.wait(250)
  layers.forEach((layer, i) => {
    for (const { x, y } of layer) {
      const dot = svg(t.get("gnet-nodes"), "circle", { cx: x, cy: y, r: 8, fill: clay, opacity: 0 })
      t.animate(400, (p) => {
        const pulse = Math.sin(p * Math.PI)
        set(dot, { opacity: 0.5 * (pulse + p), r: 8 + 3 * pulse })
      })
      nodes.push(dot)
      t.wait(60)
    }
    t.wait(220)
    for (const a of layer) {
      for (const b of layers[i + 1] ?? []) {
        const edge = svg(t.get("gnet-edges"), "line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, opacity: 0 })
        t.fade(edge, 320)
        t.wait(18)
      }
    }
    t.wait(220)
  })
  t.animate(Infinity, (_, ms) => nodes.forEach((node, i) => {
    const pulse = Math.max(0, Math.cos(ms / 260 + i * 1.4)) ** 12
    set(node, { r: 8 + 3 * pulse, opacity: 0.5 + pulse * 0.5 })
  }))
  phrases(t, [
    "Gracias.", "Thank you.", "Merci.", "Obrigado.", "Danke.", "Grazie.", "ありがとう.", "谢谢.",
    "Спасибо.", "Tack.", "Dziękuję.", "Teşekkürler.", "شكراً.", "Köszönöm.", "Kiitos.",
  ], t.get("gracias-typer"))
}

const scenes = {
  editor, predict, tokens, memory, loop, call, harness, thanks,
  model: (t) => phrases(t, ["texto", '"hola, mundo"', "una respuesta", "la siguiente palabra", "tokens", "una idea"]),
  predictor: (t) => phrases(t, [
    "predictor de texto", "predictor de la siguiente palabra", "predictor de tokens", "predictor de respuestas", "predictor de código",
  ], t.get("predictor-typer")),
  plan: (t) => walkthrough(t, "plan"),
  exec: (t) => walkthrough(t, "exec"),
  decide: (t) => walkthrough(t, "decide"),
  act: (t) => walkthrough(t, "act"),
  end: (t) => walkthrough(t, "end"),
}

export function createScene(slide) {
  const setup = scenes[slide.dataset.scene]
  if (!setup) return
  const timeline = new Timeline(slide)
  setup(timeline)
  return timeline
}
