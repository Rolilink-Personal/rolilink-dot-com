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
import { jobExperience, skills, aiSkills, type JobExperience } from "@/content/work-experience"
import type { BlogPostMeta } from "@/lib/blog"

import { HomeHero, resume } from "@/components/home-hero"
import { Interests } from "@/components/interests"
import { Film } from "@/components/motion"
import "./home.css"

export default function HomeClient({ posts }: { posts: BlogPostMeta[] }) {
  const items = latestThoughts(posts)
  return (
    <div className="home">
      <Header home />
      <main>
        <HomeHero />
        <Interests />
        <section id="blog" className="wrap band">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <h2>Articles and talks</h2>
            <div className="flex flex-wrap gap-5">
              <Link href="/blog" className="text-link">
                All articles <ArrowRight />
              </Link>
              <Link href="/talks" className="text-link">
                Talks &amp; decks <ArrowRight />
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
              <h2>About me</h2>
              <p className="lead">
                I live in Panama City and have spent over 12 years building software. At WordPress.com,
                I worked on how people find plugins. At Capital Markets Gateway, I’ve built tools that help
                banks keep track of compliance certificates.
              </p>
              <div className="facts">
                <a href="https://cmgx.io/">
                  <BriefcaseBusiness /> Senior Frontend Engineer at Capital Markets Gateway
                </a>
                <span>
                  <Languages /> Spanish and English
                </span>
                <span>
                  <Trophy /> FC Barcelona fan
                </span>
                <span>
                  <Cat aria-hidden="true" /> Dad to a black cat
                </span>
              </div>
              <div className="flex gap-6 items-center">
                <a href={resume} className="text-link" download>
                  View resume <FileText />
                </a>
                <SocialLinks />
              </div>
            </div>
          </div>
        </section>
        <Experience />
        <section className="interlude">
          <div className="wrap duo py-10">
            <div>
              <h2>Making music with AI</h2>
              <p className="lead">
                Outside of work, I experiment with Suno. Sometimes I write the lyrics myself, sometimes I get
                help from a language model. Then I give Suno a direction and see where it takes the song.
              </p>
              <Link className="action primary mt-6" href="/ai-music">
                <Music />
                Listen to my tracks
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

function Experience() {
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
        <h2>Recent roles</h2>
        <div className="hidden lg:block mt-7">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill.name} className="skill" data-active={skill.jobs.includes(active)}>
                {skill.name}
              </span>
            ))}
          </div>
          <h3 className="my-5 flex gap-2">
            <Sparkles className="text-blue-600" /> My AI toolkit
          </h3>
          <div className="flex flex-wrap gap-2">
            {aiSkills.map((skill) => (
              <span className="skill" key={skill.name}>
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-5">
        {jobExperience.map((job, index) => (
          <Job key={job.period} job={job} index={index} active={index === active} />
        ))}
      </div>
    </section>
  )
}

function Job({ job, index, active }: { job: JobExperience; index: number; active: boolean }) {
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
        className="text-link mt-5 lg:hidden"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Hide" : "Show"} achievements <ChevronDown className={expanded ? "rotate-180" : ""} />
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
