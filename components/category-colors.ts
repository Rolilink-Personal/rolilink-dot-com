const CATEGORY_COLORS: Record<string, string> = {
  "AI Engineering": "bg-purple-100 text-purple-800",
  "Remote Work": "bg-green-100 text-green-800",
  Insights: "bg-orange-100 text-orange-800",
  "AI Powered Coding": "bg-blue-100 text-blue-800",
  "Frontend Engineering": "bg-cyan-100 text-cyan-800",
  "Backend Engineering": "bg-red-100 text-red-800",
  Others: "bg-gray-100 text-gray-800",
}

const FALLBACK_COLOR = "bg-gray-100 text-gray-800"

export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] || FALLBACK_COLOR
}
