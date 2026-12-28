"use client"

import { useLanguage } from "./language"

export default function Loading() {
  const { t } = useLanguage()
  return (
    <div role="status" className="wrap band animate-pulse">
      <span className="sr-only">{t("Loading", "Cargando")}</span>
      <div className="w-2/3 h-16 bg-blue-100 rounded-lg mb-12" />
      <div className="w-full h-72 bg-blue-50 rounded-lg" />
    </div>
  )
}
