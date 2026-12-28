"use client"

import { createContext, useContext } from "react"
import { localPath, type Language } from "@/lib/language"

export const SiteLanguage = createContext<Language>("en")

export function useLanguage() {
  const lang = useContext(SiteLanguage)
  const es = lang === "es"
  const href = (path: string) => localPath(path, lang)
  const t = (english: string, spanish: string) => es ? spanish : english
  return { lang, es, href, t }
}
