import { FileText, Mail } from "lucide-react"
import { Blueprint } from "./blueprint"
import { Film } from "./motion"
import { contact } from "./header"

export const resume = "https://drive.google.com/uc?export=download&id=1DM0vFiZBQmPtNNY9vHwnirCW4bmWEnFo"

function Actions() {
  return (
    <div className="actions flex flex-wrap items-center gap-3">
      <a href={contact} className="action primary">
        <Mail />
        Email me
      </a>
      <a href={resume} className="action" download>
        <FileText />
        View Resume
      </a>
    </div>
  )
}

const bio =
  "I build web apps with React and Node.js. I’m open to remote contracts with U.S. teams. In Panama, I help teams use coding agents and build AI-powered products."

export function HomeHero() {
  return (
    <section className="opening">
      <div className="scene">
        <Film name="coding" />
        <Blueprint />
      </div>
      <div className="wrap">
        <div className="intro-copy">
          <h1>
            Hey, I'm{" "}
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
          <h2>Senior Software Engineer in Panama</h2>
          <p>{bio}</p>
          <Actions />
        </div>
      </div>
    </section>
  )
}
