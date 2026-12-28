"use client"

import { useState } from "react"
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react"
import { talkLinks } from "@/content/talks"
import { useLanguage } from "./language"

const notes = [
  {
    id: "harness",
    title: ["Harness engineering", "Harness engineering"],
    heading: ["What the agent sees and when", "Qué ve el agente y en qué momento"],
    body: [
      "I turn recurring tasks into scripts and write custom skills that tell agents when to run them. I build or reuse MCP servers so an agent can pull up a ticket or a log as needed. That keeps the main context window focused. If the agent follows a bad lead, I steer it back.",
      "Automatizo tareas repetitivas con scripts y escribo skills que le indican al agente cuándo usarlos. Creo o reutilizo servidores MCP para que pueda consultar un ticket o un log cuando haga falta. Así mantengo limpia la ventana de contexto principal. Si el agente se desvía, lo vuelvo a orientar.",
    ],
    link: talkLinks.harness + "#25",
    action: ["See skills and MCP in my Harness Engineering talk", "Ver cómo uso skills y MCP en mi charla de Harness Engineering"],
    drawing: (
      <>
        <path d="M31 16Q31 26 16 25T4 39m27-22v22m0-22q0 8 15 8t13 14" strokeDasharray="3 4" />
        <path d="M21 3 42 2l-1 14-21 1zM1 40l15-1v13L1 53zm23 0h15v13H24zm23 0 15-1v13l-15 1z" />
        <path d="m27 7 3 3-3 3m6-1h4M6 46h5m18 0h5m18 0h5" />
      </>
    ),
  },
  {
    id: "gardening",
    title: ["Codebase gardening", "Cuidado del código"],
    heading: ["When a workaround takes root", "Cuando un parche echa raíces"],
    body: [
      "A workaround in one file can become an agent’s template for the next ten. I use linters and AST checks to find those patterns, then send agents to weed them out. With domain-driven design and deep modules, I keep complex business rules behind small, well-defined interfaces.",
      "Un agente puede tomar un parche como ejemplo y repetirlo por todo el proyecto. Uso linters y reglas sobre el árbol de sintaxis abstracta (AST) para detectar esas copias y les pido a los agentes que las eliminen de raíz. Con diseño guiado por el dominio y módulos profundos, mantengo la lógica de negocio detrás de interfaces bien definidas.",
    ],
    link: talkLinks.aimug + "&t=829s",
    action: ["Conflicting patterns in older codebases · AIMUG, 13:49", "Patrones en conflicto en proyectos antiguos · AIMUG, 13:49"],
    drawing: (
      <>
        <path d="m4 17 25-13 27 12-26 13zm0 10 26 13 26-13M4 38l26 13 26-14" />
        <path d="M53 1q0 7 8 7-8 0-8 8-1-8-8-8 7-1 8-7ZM23 17l6-3 7 3-7 4z" />
      </>
    ),
  },
  {
    id: "verification",
    title: ["Verification", "Verificación"],
    heading: ["How I check an agent’s work", "Cómo verifico el trabajo de un agente"],
    body: [
      "I ask a second agent to critique the first agent’s work and send the findings back for another pass. That feedback can vary, so I pair it with deterministic checks. Integration tests cover business rules and end-to-end tests cover user flows. When fuzzing or property-based testing turns up a bug, I add a regression test.",
      "Un agente revisa los cambios de otro y le pide correcciones. Yo reviso el resultado. Como el criterio de los agentes puede variar, también uso pruebas deterministas. Las de integración comprueban las reglas de negocio y las de extremo a extremo cubren el recorrido del usuario. Con fuzzing y pruebas basadas en propiedades encuentro casos límite y los convierto en pruebas de regresión.",
    ],
    link: talkLinks.aimug + "&t=310s",
    action: ["Automated checks and manual review · AIMUG, 5:10", "Pruebas automáticas y revisión manual · AIMUG, 5:10"],
    drawing: (
      <>
        <path d="M41 8Q24 0 11 13C-5 31 13 57 35 49q19-6 15-26M42 46l14 9" />
        <path d="M16 26q5 1 11 10Q39 17 58 6M51 36l9 1m-6-7 6-2" />
      </>
    ),
  },
  {
    id: "products",
    title: ["AI-powered products", "Productos con IA"],
    heading: ["How I build AI-powered products", "Cómo creo productos que utilizan IA"],
    body: [
      "I build AI agents and the pipelines behind them. For a refund request, I’d use retrieval-augmented generation (RAG) to find the right policy, a custom harness to look up the order and evals to check the answer. I run different models locally on two NVIDIA DGX Spark systems, each with 128 GB of unified memory.",
      "Desarrollo agentes y flujos de trabajo con IA. Para una solicitud de reembolso, usaría RAG para buscar la política de devoluciones, un harness a medida para consultar el pedido y evaluaciones para comprobar la respuesta. Ejecuto distintos modelos localmente en dos equipos NVIDIA DGX Spark con 128 GB de memoria unificada cada uno.",
    ],
    link: talkLinks.fundamentals + "#190",
    action: ["See the refund example in my AI course", "Ver el ejemplo de reembolso en mi curso de IA"],
    drawing: (
      <>
        <path d="M9 39 11 8Q31 6 53 8l1 31M9 39h45l7 10Q40 51 2 50zm16 6h11M6 54h51" />
        <path d="M24 22l9-5 8 5-9 5zm0 0v9l8 5 9-5v-9m-9 5v8M56 11l5-4m-5 9h6M5 7 2 3" />
      </>
    ),
  },
]

export function Interests() {
  const { es, href, t } = useLanguage()
  const index = es ? 1 : 0
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="wrap interests" aria-labelledby="interests-title">
      <h2 id="interests-title">{t("How I work with AI", "Cómo trabajo con IA")}</h2>
      <p className="lead">
        {t(
          "I plan features with my team and build them with coding agents. I review the code and try each feature myself. Sometimes the feature we’re building is an agent.",
          "Planifico cada función con mi equipo y la desarrollo con ayuda de agentes de programación. Reviso el código y pruebo el resultado. A veces, lo que estamos creando es un agente.",
        )}
      </p>
      <div className="subjects">
        {notes.map((note, i) => (
          <button
            key={note.id}
            aria-expanded={open === i}
            aria-controls={"note-" + note.id}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <svg
              aria-hidden
              viewBox="0 0 64 58"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {note.drawing}
            </svg>
            {note.title[index]}
            <Plus aria-hidden size={17} />
          </button>
        ))}
      </div>
      <div hidden={open === null} id="field-note">
        {notes.map((note, i) => {
          const external = note.link.startsWith("https://")
          return (
            <div className="reveal" id={"note-" + note.id} key={note.id} hidden={open !== i}>
              <h3>{note.heading[index]}</h3>
              <div>
                <p>{note.body[index]}</p>
                <a
                  className="text-link mt-3"
                  href={href(note.link)}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  {note.action[index]} {external ? <ArrowUpRight /> : <ArrowRight />}
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
