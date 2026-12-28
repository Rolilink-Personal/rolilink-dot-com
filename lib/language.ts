export type Language = "en" | "es"

export const spanishPrefix = "/es"

// The interactive deck has one shared URL in both languages.
export function localPath(path: string, lang: Language) {
  if (lang === "en" || !path.startsWith("/") || path.startsWith("/talks/harness-engineering")) return path
  return spanishPrefix + (path === "/" ? "" : path)
}

export function languageLinks(path: string) {
  return { en: path, "es-PA": localPath(path, "es"), "x-default": path }
}

const categories: Record<string, string> = {
  "All": "Todo",
  "Agents": "Agentes",
  "OpenAI Models": "Modelos de OpenAI",
  "Claude Models": "Modelos de Claude",
  "Prompt Engineering": "Ingeniería de prompts",
  "Vector Databases": "Bases de datos vectoriales",
  "Coding Agents": "Agentes de programación",
  "AI Engineering": "Ingeniería de IA",
  "Verification": "Verificación",
  "Local Models": "Modelos locales",
  "Technology Trends": "Tendencias tecnológicas",
  "Remote Work": "Trabajo remoto",
  "Insights": "Reflexiones",
  "AI Powered Coding": "Programación con IA",
  "Frontend Engineering": "Desarrollo frontend",
  "Backend Engineering": "Desarrollo backend",
  "Others": "Otros",
}

export function categoryLabel(category: string, lang: Language) {
  return lang === "es" ? categories[category] ?? category : category
}

export function searchText(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim()
}

export function formatDate(date: string, lang: Language) {
  if (/^\d{4}$/.test(date)) return date
  return new Date(date + "T00:00:00").toLocaleDateString(lang === "es" ? "es-PA" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}
