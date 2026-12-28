import { useLanguage } from "./language"
import "./article-draft.css"

export function ArticleDraft() {
  const { t } = useLanguage()
  return (
    <svg
      className="article-draft"
      aria-hidden="true"
      viewBox="0 0 240 212"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="article-guides" strokeWidth="1">
        <path strokeDasharray="3 6" d="M36 15V195M204 15V195M14 75H226M14 138H226" />
        <path d="M29 32h14m-7-7v14M197 32h14m-7-7v14M29 181h14m-7-7v14M197 181h14m-7-7v14" />
      </g>
      <g className="article-heading">
        <text
          x="52"
          y="60"
          stroke="none"
          fill="currentColor"
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontSize="25"
        >
          {t("Hello, World", "Hola, mundo")}
        </text>
        <path d="M52 67Q118 62 185 66" strokeWidth="2" pathLength="1" />
      </g>
      <g className="article-lines">
        {[187, 170, 187, 128].map((end, i) => (
          <path
            key={i}
            d={`M53 ${94 + i * 10}H${end}`}
            pathLength="1"
            style={{ animationDelay: i * 0.34 + "s" }}
          />
        ))}
      </g>
      <g className="article-code">
        <path d="m60 154-7 6 7 6m9-14-5 16m10-14 7 6-7 6" strokeWidth="2" />
        <path
          className="article-flow"
          pathLength="1"
          d="M89 160h21l10-10 10 10-10 10-10-10m20 0h25m-5-5 5 5-5 5"
        />
        <circle cx="175" cy="160" r="12" />
        <path d="m169 160 4 4 8-9" strokeWidth="2" />
      </g>
    </svg>
  )
}
