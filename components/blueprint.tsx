import { BrainCircuit, MapPin } from "lucide-react"
import { siClaude, siReact } from "simple-icons"
import { useLanguage } from "./language"

function Agent() {
  const links = "M82 113H113L137 137M183 137L207 113H238M160 227V245"
  return (
    <>
      <g className="draft" strokeDasharray="4 5">
        <path d="M54 58V270M266 58V270M14 178H306M160 52V304" />
        <circle cx="160" cy="178" r="73" />
      </g>
      <path d={links} />
      <path className="signal" d={links} pathLength="100" />
      <rect className="node" x="26" y="85" width="56" height="56" rx="10" />
      <path d="M40 101h28m-28 12h28m-28 12h15" strokeWidth="3" />
      <rect className="node" x="238" y="85" width="56" height="56" rx="10" />
      <path d="m251 103 10 10-10 10m15 0h14" strokeWidth="3" />
      <circle cx="160" cy="178" r="57" strokeDasharray="2 6" />
      <circle className="node" cx="160" cy="178" r="49" />
      <BrainCircuit x="128" y="146" size={64} strokeWidth={1.4} />
      <circle className="node" cx="160" cy="270" r="23" />
      <path className="trace" pathLength="1" d="m149 270 8 8 15-17" />
      <path d="M100 113l-5-4v8zM225 113l-5-4v8zM156 233l4 6 4-6" fill="currentColor" />
    </>
  )
}

function WebApp() {
  return (
    <>
      <g className="draft">
        <path d="M25 55V299M295 55V299M10 78H310M10 260H310M25 282H295M20 287l10-10m260 10 10-10" />
        <path d="M93 57V273M10 116H310M10 204H310" strokeDasharray="4 5" />
      </g>
      <rect className="node" x="25" y="78" width="270" height="182" rx="10" />
      <path d="M25 116H295M93 116V260M101 97H245" />
      {[44, 58, 72].map((x) => (
        <circle key={x} cx={x} cy="97" r="3" fill="currentColor" />
      ))}
      <path d="M41 139h36m-36 16h26m-26 16h31m-31 16h20" strokeWidth="3" />
      <path className="draft" d="M113 136H272M113 165H272M113 194H272M153 130V200M193 130V200M233 130V200" />
      <path className="trace" pathLength="1" d="M113 188l33-25 21 11 38-30 25 15 40-28" />
      <circle cx="270" cy="131" r="5" className="node" />
      {[113, 170, 227].map((x) => (
        <rect key={x} x={x} y="212" width="46" height="29" rx="4" />
      ))}
    </>
  )
}

function MobileApp() {
  return (
    <>
      <g className="draft">
        <path d="M91 45V305M229 45V305M41 57H276M41 294H276M62 57V294M57 62l10-10m-10 247 10-10" />
        <path d="M160 49V304M42 176H279M253 66V284" strokeDasharray="4 5" />
      </g>
      <rect className="node" x="91" y="57" width="138" height="237" rx="23" />
      <rect x="101" y="68" width="118" height="215" rx="16" />
      <path d="M147 81h26M147 272h26" strokeWidth="5" />
      <path d="M87 107v18m0 11v18m146-32v28M101 209H219" />
      <path className="draft" d="M101 114l118 36m-118 19 118 35m-91-111 45 116m35-116-62 116m-45-26 118-74" />
      <path className="trace" pathLength="1" d="M124 181l13-32 27 9 17-29" />
      <circle cx="124" cy="181" r="5" fill="currentColor" />
      <MapPin x="163" y="94" size={36} fill="#eff7ff" />
      <path d="M115 224h53m-53 12h33" strokeWidth="3" />
      <circle cx="192" cy="231" r="13" />
      <path d="M186 231h12m-5-5 5 5-5 5" />
    </>
  )
}

const sheets = [
  { label: "AI AGENT", spanish: "AGENTE DE IA", Drawing: Agent, tool: siClaude },
  { label: "WEB APP", spanish: "APP WEB", Drawing: WebApp, tool: siReact },
  { label: "REACT NATIVE", spanish: "REACT NATIVE", Drawing: MobileApp, tool: siReact },
]

export function Blueprint() {
  const { t } = useLanguage()
  return (
    <div className="blueprint" aria-hidden="true">
      <svg viewBox="0 0 320 320" className="workflow" fill="none" stroke="currentColor">
        {sheets.map(({ label, spanish, Drawing }, i) => (
          <g className="blueprint-sheet" key={label}>
            <text
              className="draft-labels"
              x="160"
              y="36"
              fill="currentColor"
              stroke="none"
              textAnchor="middle"
            >
              0{i + 1} / {t(label, spanish)}
            </text>
            <Drawing />
          </g>
        ))}
        <path className="draft" d="M14 30h16m-8-8v16m256-8h16m-8-8v16M14 303h16m-8-8v16m256-8h16m-8-8v16" />
      </svg>
      <svg className="tool-dial" viewBox="-66 -66 132 165" fill="none" stroke="currentColor">
        <path className="draft" d="M0 -66V93M-66 0H66M-53 53 52-52" strokeDasharray="4 4" />
        <circle r="38" className="node" />
        {sheets.map(({ label, tool }) => (
          <g key={label} className="blueprint-sheet">
            <path
              d={tool.path}
              transform="translate(-21 -21) scale(1.75)"
              fill="currentColor"
              stroke="none"
            />
          </g>
        ))}
        <g className="dial">
          <circle r="47" strokeDasharray="28 5 3 5" />
          {Array.from({ length: 36 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 10})`}
              d={`M0 -51v-${i % 3 ? 3 : 7}`}
              strokeWidth={i % 3 ? 0.75 : 1.4}
            />
          ))}
        </g>
        <path d="M0 58V76l17 17h27" />
        <circle cx="47" cy="93" r="3" fill="currentColor" />
      </svg>
    </div>
  )
}
