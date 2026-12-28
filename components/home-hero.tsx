import { FileText, Mail } from "lucide-react"
import { useLanguage } from "./language"
import { Blueprint } from "./blueprint"
import { Film } from "./motion"
import { contact } from "./header"

export const resume = "https://drive.google.com/uc?export=download&id=1DM0vFiZBQmPtNNY9vHwnirCW4bmWEnFo"

function Actions() {
  const { t } = useLanguage()
  return (
    <div className="actions flex flex-wrap items-center gap-3">
      <a href={contact} className="action primary">
        <Mail />
        {t("Email me", "Escríbeme")}
      </a>
      <a href={resume} className="action" download>
        <FileText />
        {t("View Resume", "Ver mi CV")}
      </a>
    </div>
  )
}

export function HomeHero() {
  const { t } = useLanguage()
  return (
    <section className="opening">
      <div className="scene">
        <Film name="coding" />
        <Blueprint />
      </div>
      <div className="wrap">
        <div className="intro-copy">
          <h1>
            {t("Hey, I'm", "Hola, soy")}{" "}
            <span>
              Rolando
              <svg aria-hidden="true" viewBox="0 0 265 19" fill="none">
                <path
                  d="M4 14Q124 -4 260 10"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  pathLength="1"
                />
              </svg>
            </span>
          </h1>
          <h2>{t("Senior Software Engineer", "Ingeniero de software sénior")}</h2>
          <p>
            {t(
              "I’ve spent more than a decade working remotely with U.S. teams. I’m a contractor based in Panama City, building web apps and AI features with React, TypeScript and Node.",
              "Desde la ciudad de Panamá desarrollo aplicaciones web con React, TypeScript y Node. Me especializo en crear productos con IA y en desarrollar software con agentes de programación.",
            )}
          </p>
          <Actions />
        </div>
      </div>
    </section>
  )
}
