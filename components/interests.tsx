"use client"

import { useState } from "react"
import { ArrowRight, Plus } from "lucide-react"
import { useLanguage } from "./language"

const notes = [
  {
    title: ["Harness engineering", "Herramientas y pruebas"],
    question: ["How does an agent check its own work?", "¿Cómo comprueba un agente su trabajo?"],
    example: [
      "If a login fails when a session expires, I give the agent a test that reproduces it. The agent can run that one test after each change and see exactly where the login still breaks.",
      "Si el inicio de sesión falla cuando vence un token, escribo una prueba que reproduce el error. El agente puede ejecutar solo esa prueba después de cada cambio y ver en qué paso sigue fallando.",
    ],
    link: "/talks/harness-engineering#20",
    action: ["Follow a login fix", "Sigue la corrección de un error"],
    drawing: (
      <>
        <path d="M31 16Q31 26 16 25T4 39m27-22v22m0-22q0 8 15 8t13 14" strokeDasharray="3 4" />
        <path d="M21 3 42 2l-1 14-21 1zM1 40l15-1v13L1 53zm23 0h15v13H24zm23 0 15-1v13l-15 1z" />
        <path d="m27 7 3 3-3 3m6-1h4M6 46h5m18 0h5m18 0h5" />
      </>
    ),
  },
  {
    title: ["Codebase gardening", "Cuidado del código"],
    question: ["What if the same mistake keeps coming up?", "¿Qué hago si un error se repite?"],
    example: [
      "Agents copy the examples they find. If an old workaround keeps turning up in reviews, I remove it, simplify the code around it and add a check to keep it from creeping back in.",
      "Los agentes copian los ejemplos que encuentran. Si al revisar el código veo que vuelven a usar un parche viejo, lo quito, simplifico esa parte del código y agrego una prueba para que el error no se repita.",
    ],
    drawing: (
      <>
        <path d="m4 17 25-13 27 12-26 13zm0 10 26 13 26-13M4 38l26 13 26-14" />
        <path d="M53 1q0 7 8 7-8 0-8 8-1-8-8-8 7-1 8-7ZM23 17l6-3 7 3-7 4z" />
      </>
    ),
  },
  {
    title: ["Verification", "Verificación"],
    question: ["What do I check myself?", "¿Qué compruebo yo?"],
    example: [
      "I read the changes and try the feature myself. On this site, I leave a slide while the code is still typing, then go back. The editor should start empty and type each line once. A Playwright test repeats that check.",
      "Reviso los cambios y pruebo la función. En este sitio, avanzo una diapositiva mientras el editor todavía está escribiendo y luego vuelvo. El editor debe empezar en blanco y escribir cada línea una sola vez. Una prueba de Playwright repite esos pasos.",
    ],
    link: "/talks/harness-engineering#2",
    action: ["Try the animation", "Prueba la animación"],
    drawing: (
      <>
        <path d="M41 8Q24 0 11 13C-5 31 13 57 35 49q19-6 15-26M42 46l14 9" />
        <path d="M16 26q5 1 11 10Q39 17 58 6M51 36l9 1m-6-7 6-2" />
      </>
    ),
  },
  {
    title: ["AI in products", "IA en productos"],
    question: ["When should an assistant say “I don’t know”?", "¿Cuándo debería decir «no sé» un asistente?"],
    example: [
      "For a support assistant, I’d start with questions customers actually ask. I’d test the return deadline in English and Spanish, then take the deadline out of the policy. Does the assistant ask for help or make up a date?",
      "Para un asistente de soporte, empezaría con preguntas reales de los clientes. Le preguntaría por el plazo de devolución en español y en inglés. Luego quitaría ese dato de la política. ¿Pide ayuda o se inventa una fecha?",
    ],
    link: "/talks/fundamentos-de-ia#capitulo-5",
    action: ["See the returns example", "Ver el ejemplo de la devolución"],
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
  const active = open === null ? null : notes[open]
  return (
    <section className="wrap interests" aria-labelledby="interests-title">
      <h2 id="interests-title">{t("How I work with AI", "Cómo trabajo con IA")}</h2>
      <p className="lead">
        {t(
          "I plan and build features with my team. I review the code our agents write and try each feature myself. I also simplify the code and make tests faster so agents can spot mistakes sooner.",
          "Planifico y desarrollo nuevas funciones con mi equipo. Reviso el código que escriben los agentes y pruebo cada cambio en la aplicación. También simplifico el código y acelero las pruebas para que los agentes detecten sus errores cuanto antes.",
        )}
      </p>
      <div className="subjects">
        {notes.map((note, i) => (
          <button
            key={note.title[0]}
            aria-expanded={open === i}
            aria-controls="field-note"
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
        {active && (
          <div className="reveal" key={open}>
            <h3>{active.question[index]}</h3>
            <div>
              <p>{active.example[index]}</p>
              {active.link && (
                <a href={href(active.link)} className="text-link mt-3">
                  {active.action[index]} <ArrowRight />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
