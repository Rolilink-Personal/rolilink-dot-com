import SiteLayout from "@/app/site-layout"

export { metadata } from "@/app/site-layout"

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="es">{children}</SiteLayout>
}
