"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowRight,
  FileText,
  Music,
  Languages,
  Trophy,
  Cat,
  Sparkles,
  BriefcaseBusiness,
  ChevronDown,
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SocialLinks } from "@/components/social-links"
import { ThoughtCard } from "@/components/latest-thought-cards"
import { latestThoughts } from "@/lib/latest-thoughts"
import { useLanguage } from "@/components/language"
import { categoryLabel } from "@/lib/language"
import { skills, aiSkills, type JobExperience } from "@/content/work-experience"
import type { BlogPostMeta } from "@/lib/blog"

import { HomeHero, resume } from "@/components/home-hero"
import { Interests } from "@/components/interests"
import { Film } from "@/components/motion"
import "./home.css"

export default function HomeClient({ posts, jobs }: { posts: BlogPostMeta[]; jobs: JobExperience[] }) {
  const { lang, t, href } = useLanguage()
  const items = latestThoughts(posts, lang)
  return (
    <div className="home">
      <Header home />
      <main lang={lang}>
        <HomeHero />
        <Interests />
        <section id="blog" className="wrap band">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <h2>{t("Articles and talks", "Artículos y charlas")}</h2>
            <div className="flex flex-wrap gap-5">
              <Link href={href("/blog")} className="text-link">
                {t("All articles", "Todos los artículos")} <ArrowRight />
              </Link>
              <Link href={href("/talks")} className="text-link">
                {t("Talks & decks", "Todas las charlas")} <ArrowRight />
              </Link>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {items.map((item) => (
              <ThoughtCard key={item.href} item={item} />
            ))}
          </div>
        </section>
        <section id="about" className="interlude">
          <div className="wrap duo band">
            <Film name="skyline" />
            <div className="profile">
              <h2>{t("About me", "Sobre mí")}</h2>
              <p className="lead">
                {t(
                  "I’ve spent over 12 years building software. At WordPress.com, I worked on how people find plugins. At Capital Markets Gateway, I’ve built tools that help banks keep track of compliance certificates.",
                  "Llevo más de 12 años desarrollando software. En WordPress.com trabajé en la búsqueda de plugins. En Capital Markets Gateway he creado herramientas para que los bancos lleven el control de sus certificados de cumplimiento.",
                )}
              </p>
              <div className="facts">
                <a href="https://cmgx.io/">
                  <BriefcaseBusiness /> {t("Senior Frontend Engineer at", "Ingeniero frontend sénior en")} Capital Markets Gateway
                </a>
                <span>
                  <Languages /> {t("Spanish and English", "Español e inglés")}
                </span>
                <span>
                  <Trophy /> {t("FC Barcelona fan", "Fan del Barça")}
                </span>
                <span>
                  <Cat aria-hidden="true" /> {t("Dad to a black cat", "Tengo un gato negro")}
                </span>
              </div>
              <div className="flex gap-6 items-center">
                <a href={resume} className="text-link" download>
                  {t("View resume", "Ver mi CV")} <FileText />
                </a>
                <SocialLinks />
              </div>
            </div>
          </div>
        </section>
        <Experience jobs={jobs} />
        <section className="interlude">
          <div className="wrap duo py-10">
            <div>
              <h2>{t("Making music with AI", "Hacer música con IA")}</h2>
              <p className="lead">
                {t(
                  "Outside of work, I experiment with Suno. Sometimes I write the lyrics myself, sometimes I get help from a language model. Then I give Suno a direction and see where it takes the song.",
                  "En mi tiempo libre experimento con Suno. A veces escribo la letra yo mismo y otras veces me ayuda un modelo de lenguaje. Luego le doy a Suno una idea del sonido que busco y escucho qué sale.",
                )}
              </p>
              <Link className="action primary mt-6" href={href("/ai-music")}>
                <Music />
                {t("Listen to my tracks", "Escuchar mis canciones")}
              </Link>
            </div>
            <Film name="studio" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function Experience({ jobs }: { jobs: JobExperience[] }) {
  const { lang, t } = useLanguage()
  const [active, setActive] = useState(0)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(Number(entry.target.getAttribute("data-job")))
      },
      { rootMargin: "-25% 0px -55%" },
    )
    document.querySelectorAll("[data-job]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return (
    <section id="experience" className="wrap band grid lg:grid-cols-[2fr_3fr] items-start gap-10">
      <div className="lg:sticky top-24">
        <h2>{t("Recent roles", "Experiencia profesional")}</h2>
        <div className="hidden lg:block mt-7">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill.name} className="skill" data-active={skill.jobs.includes(active)}>
                {skill.name}
              </span>
            ))}
          </div>
          <h3 className="my-5 flex gap-2">
            <Sparkles className="text-blue-600" /> {t("My AI toolkit", "Mis herramientas de IA")}
          </h3>
          <div className="flex flex-wrap gap-2">
            {aiSkills.map((skill) => (
              <span className="skill" key={skill.name}>
                {categoryLabel(skill.name, lang)}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-5">
        {jobs.map((job, index) => (
          <Job key={job.period} job={job} index={index} active={index === active} />
        ))}
      </div>
    </section>
  )
}

function Job({ job, index, active }: { job: JobExperience; index: number; active: boolean }) {
  const { t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  return (
    <article data-job={index} data-active={active} className="surface job p-5 sm:p-7">
      <div className="flex gap-4 items-start">
        {job.logo.startsWith("/") ? (
          <img src={job.logo} alt={job.company} className="size-12 rounded-xl object-cover" loading="lazy" />
        ) : (
          <span className="text-4xl">{job.logo}</span>
        )}
        <div>
          <h3 className="text-lg">{job.title}</h3>
          <p>{job.company}</p>
          <p className="text-sm muted mt-1">
            {job.period} · {job.type}
          </p>
        </div>
      </div>
      <button
        className="text-link mt-5 lg:hidden!"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? t("Hide achievements", "Ocultar logros") : t("Show achievements", "Ver logros")} <ChevronDown className={expanded ? "rotate-180" : ""} />
      </button>
      <div className={expanded ? "reveal" : "hidden lg:block"}>
        <ul className="space-y-3 muted text-[15px] leading-relaxed my-5 pl-4 list-disc marker:text-blue-500">
          {job.achievements.map((entry) => {
            const [text, url] = entry.split(" (link: ")
            const [summary, pr] = text.split("PR #")
            return (
              <li key={entry}>
                {summary}
                {url && (
                  <a className="text-link" href={url.replace(/\)$/, "")}>
                    PR #{pr}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
        <div className="flex flex-wrap gap-4">
          {job.links.map((link) => (
            <a key={link.url} href={link.url} className="text-link">
              {link.text}
            </a>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap mt-4 gap-1 lg:hidden">
        {(expanded ? job.skills : job.skills.slice(0, 3)).map((skill) => (
          <span className="skill" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </article>
  )
}
