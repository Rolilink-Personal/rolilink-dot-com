"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  Mail,
  Calendar,
  ExternalLink,
  File,
  Linkedin,
  BriefcaseBusiness,
  Languages,
  GraduationCap,
  User,
  Flag,
  Trophy,
  Sparkles,
  Music,
  Globe,
  Link,
  Wrench,
} from "lucide-react"
import { siGithub, siInstagram } from "simple-icons"
import { jobExperience, skills as jobSkills, aiSkills } from "@/content/work-experience"
import { useState, useRef, useEffect } from "react"
import { useLatestThoughts } from "@/hooks/use-latest-thoughts"
import { ArticleCard, VideoCard, SlidesCard } from "@/components/latest-thought-cards"
import NextLink from "next/link"

// Simple Icons Components
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siGithub.path} />
    </svg>
  )
}



function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siInstagram.path} />
    </svg>
  )
}

export default function LandingPage() {

  const latestContent = useLatestThoughts()

  const [isMobile, setIsMobile] = useState(false)
  const [activeJobIndex, setActiveJobIndex] = useState(0)

  // Check if we're on mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768) // 768px is the md breakpoint in Tailwind
    }

    checkIfMobile()
    window.addEventListener("resize", checkIfMobile)

    return () => {
      window.removeEventListener("resize", checkIfMobile)
    }
  }, [])

  // Track which job is currently visible to highlight its card
  useEffect(() => {
    const handleJobVisible = (e) => {
      setActiveJobIndex(Number.parseInt(e.detail))
    }

    window.addEventListener("job-visible", handleJobVisible)

    return () => {
      window.removeEventListener("job-visible", handleJobVisible)
    }
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section id="home" className="px-0 py-20 w-full bg-blue-50">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-6">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
                👋 Hey, I'm Rolando,
                <br />
                <span className="text-blue-500">Full Stack Engineer</span> diving into <span className="text-blue-500">AI Engineering</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Full Stack Engineer with 12+ years under my belt, working with TypeScript, React & Node.js among other stacks.
                Right now I'm completely absorbed in AI Engineering—experimenting with coding tools and intelligent agents.
                I also break down AI concepts for non-engineers at{" "}
                <NextLink
                  href="https://instagram.com/sobrevivi.ia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm px-2 py-1 bg-white text-gray-700 rounded-md shadow-sm align-middle transition hover:shadow-md hover:-translate-y-px"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-500 align-middle" />
                  sobrevivi.ia
                </NextLink>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-blue-500 hover:bg-blue-600">
                <a href="mailto:me@rolilink.com?subject=Let's%20connect">
                  <Mail className="w-4 h-4 mr-2" />
                  Say Hello 👋
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href="https://drive.google.com/uc?export=download&id=1DM0vFiZBQmPtNNY9vHwnirCW4bmWEnFo"
                  download
                >
                  <File className="w-4 h-4 mr-2" />
                  View Resume
                </a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/images/rolando-illustration.png"
                alt="Rolando Perez Illustration"
                className="w-full max-w-md mx-auto"
              />
            </div>
            {/* Simple Floating Tech Icons */}
            <div className="absolute inset-0 pointer-events-none">
              {/* React */}
              <div className="absolute top-20 left-1/4 w-12 h-12 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-1">
                <img src="/icons/react.svg" alt="React" className="w-8 h-8" />
              </div>

              {/* TypeScript */}
              <div className="absolute top-12 left-16 w-12 h-12 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-2">
                <img src="/icons/typescript.svg" alt="TypeScript" className="w-8 h-8" />
              </div>

              {/* Node.js */}
              <div className="absolute top-48 left-[20%] w-12 h-12 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-3">
                <img src="/icons/nodejs.svg" alt="Node.js" className="w-8 h-8" />
              </div>

              {/* Tailwind */}
              <div className="absolute top-[32%] right-2 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-4">
                <img src="/icons/tailwind.svg" alt="Tailwind CSS" className="w-6 h-6" />
              </div>

              {/* Claude AI */}
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-5">
                <img src="/icons/claude.svg" alt="Claude AI" className="w-6 h-6" />
              </div>

              {/* Jest */}
              <div className="absolute top-20 right-12 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-6">
                <img src="/icons/jest.svg" alt="Jest" className="w-6 h-6" />
              </div>

              {/* Material UI */}
              <div className="absolute top-1/3 left-12 transform -translate-x-1/2 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-7">
                <img src="/icons/material-ui.svg" alt="Material UI" className="w-6 h-6" />
              </div>

              {/* MCP */}
              <div className="absolute top-40 right-20 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-5 animate-float-8">
                <img src="/icons/mcp.svg" alt="MCP" className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Content Section */}
      <section id="blog" className="px-6 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-blue-500 font-medium text-xs uppercase tracking-wide mb-2">
              LATEST THOUGHTS
            </h2>
            <p className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              What I've been sharing lately
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
            {latestContent.map((content, index) => {
              if (content.type === "post") return <ArticleCard key={index} {...content} />
              if (content.type === "video") return <VideoCard key={index} {...content} />
              return <SlidesCard key={index} {...content} />
            })}
          </div>
        </div>
      </section>

      {/* About Me Section - Mobile Centered with consistent padding */}
      <section id="about" className={`px-6 ${isMobile ? "py-20" : "pt-20 pb-0"} bg-blue-50`}>
        <div className="max-w-6xl mx-auto">
          {/* Mobile: Title first, then content */}
          {isMobile ? (
            <div className="text-center">
              <div className="mb-8">
                <h2 className="text-blue-500 font-medium text-xs uppercase tracking-wide mb-2">ABOUT ME</h2>
                <p className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  Over a Decade Building Full Stack Web Applications
                </p>
                <div className="mb-4 relative w-64 mx-auto">
                  <img
                    src="/images/rolando-portrait.png"
                    alt="Rolando Perez"
                    className="w-full object-cover rounded-2xl"
                  />
                </div>
                <p className="text-gray-600 leading-relaxed text-sm mb-6">
                  Full Stack Engineer with over 10 years of experience developing web applications across different company sizes—from startup MVPs to large-scale enterprise systems serving thousands of users. I've contributed both as part of remote agile teams and as an independent consultant. Now transitioning into AI Engineering, focusing on building intelligent coding tools and agents.
                </p>
              </div>

              <div className="flex flex-col items-center gap-4 mt-8">
                <NextLink
                  href="https://cmgx.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-3 rounded-lg shadow-md cursor-pointer transition-transform duration-300 hover:-translate-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <div className="bg-gray-100 p-2 rounded-full">
                      <BriefcaseBusiness className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-medium">Crafting Software At</div>
                      <div className="text-sm text-gray-800">
                        <div className="flex items-center">
                          <p>
                            <img src="/images/cmg-logo.png" alt="CMG Logo" className="w-4 h-4 mx-1 inline-block" />
                            <span className="text-blue-500">Capital Markets Gateway</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </NextLink>

                <div className="bg-white p-3 rounded-lg shadow-md cursor-pointer transition-transform duration-300 hover:-translate-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="bg-gray-100 p-2 rounded-full">
                      <User className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-medium">Current Role</div>
                      <div className="text-sm text-gray-800">
                        <img src="/icons/react.svg" alt="React" className="w-4 h-4 inline-block mr-1 -mt-[1px]" />
                        Senior Frontend Engineer
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-4 mt-8 pt-4 pb-4 border-t border-gray-200">
                <div className="flex items-center gap-4">
                  <span className="text-gray-600 font-medium text-sm">Connect</span>
                  <div className="flex space-x-3">
                    <a
                      href="https://linkedin.com/in/rolilink"
                      className="text-gray-400 hover:text-blue-500 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="https://github.com/rolilink"
                      className="text-gray-400 hover:text-gray-700 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubIcon className="w-5 h-5" />
                    </a>
                    <a
                      href="https://instagram.com/sobrevivi.ia"
                      className="text-gray-400 hover:text-pink-500 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <InstagramIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <Button asChild className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3">
                  <a
                    href="https://drive.google.com/uc?export=download&id=1DM0vFiZBQmPtNNY9vHwnirCW4bmWEnFo"
                    download
                  >
                    <File className="w-4 h-4 mr-2" />
                    Check My Resume
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            /* Desktop: Original layout */
            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-6 flex justify-start h-full items-end relative">
                <img
                  src="/images/rolando-portrait.png"
                  alt="Rolando Perez"
                  className="w-full max-w-lg object-cover rounded-2xl"
                />

                {/* Info Cards - Only show on desktop */}
                <InfoCard
                  icon={<Languages className="w-4 h-4 text-green-500" />}
                  title="Speaks"
                  position="top-40 -left-12"
                  zIndex="z-10"
                >
                  🇵🇦 Spanish, 🇺🇸 English
                </InfoCard>

                <InfoCard
                  icon={<GraduationCap className="w-4 h-4 text-purple-500" />}
                  title="Geeking About"
                  position="top-32 right-0"
                  zIndex="z-20"
                >
                  🤖 AI Engineering
                </InfoCard>

                <InfoCard
                  icon={<Trophy className="w-4 h-4 text-blue-600" />}
                  title="Favorite Soccer Team"
                  position="bottom-10 -left-4"
                  zIndex="z-30"
                >
                  ⚽ FC Barcelona 
                </InfoCard>

                <InfoCard
                  icon={<Flag className="w-4 h-4 text-red-500" />}
                  title="Proud To Be"
                  position="bottom-16 right-10"
                  zIndex="z-40"
                >
                  🇵🇦 Panamanian
                </InfoCard>
              </div>

              <div className="md:col-span-6 space-y-4">
                <div>
                  <h2 className="text-blue-500 font-medium text-xs uppercase tracking-wide mb-2">ABOUT ME</h2>
                  <p className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    Over a Decade Building Full Stack Web Applications
                  </p>
                  <p className="text-gray-600 leading-relaxed text-sm mb-6">
                    Full Stack Engineer with over 10 years of experience developing web applications across different company sizes—from startup MVPs to large-scale enterprise systems serving thousands of users. I've contributed both as part of remote agile teams and as an independent consultant. Now transitioning into AI Engineering, focusing on building intelligent coding tools and agents.
                  </p>
                </div>

                <div className="flex flex-col md:flex-row gap-4 mt-8">
                  <NextLink
                    href="https://cmgx.io/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white p-3 rounded-lg shadow-md cursor-pointer transition-transform duration-300 hover:-translate-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="bg-gray-100 p-2 rounded-full">
                        <BriefcaseBusiness className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 font-medium">Crafting Software At</div>
                        <div className="text-sm text-gray-800">
                          <div className="flex items-center">
                            <p>
                              <img src="/images/cmg-logo.png" alt="CMG Logo" className="w-4 h-4 mx-1 inline-block" />
                              <span className="text-blue-500">Capital Markets Gateway</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </NextLink>

                  <div className="bg-white p-3 rounded-lg shadow-md cursor-pointer transition-transform duration-300 hover:-translate-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="bg-gray-100 p-2 rounded-full">
                        <User className="w-4 h-4 text-blue-500" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 font-medium">Current Role</div>
                        <div className="text-sm text-gray-800">
                          <img src="/icons/react.svg" alt="React" className="w-4 h-4 inline-block mr-1 -mt-[1px]" />
                          Senior Frontend Engineer
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-8 pt-4 pb-4 border-t border-gray-200">
                  <div className="flex items-center gap-4">
                    <span className="text-gray-600 font-medium text-sm">Connect</span>
                    <div className="flex space-x-3">
                      <a
                        href="https://linkedin.com/in/rolilink"
                        className="text-gray-400 hover:text-blue-500 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a
                        href="https://github.com/rolilink"
                        className="text-gray-400 hover:text-gray-700 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon className="w-5 h-5" />
                      </a>
                      <a
                        href="https://instagram.com/sobrevivi.ia"
                        className="text-gray-400 hover:text-pink-500 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <InstagramIcon className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  <Button asChild className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 mt-4 sm:mt-0">
                    <a
                      href="https://drive.google.com/uc?export=download&id=1DM0vFiZBQmPtNNY9vHwnirCW4bmWEnFo"
                      download
                    >
                      <File className="w-4 h-4 mr-2" />
                      Check My Resume
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Experience Timeline - Centered title on mobile */}
      <section id="experience" className="px-6 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8">
            {/* Left side - Title and Skills Word Cloud (fixed position) - Only on desktop */}
            <div className="md:col-span-5 col-span-12 relative">
              <div className={isMobile ? "" : "sticky top-24"}>
                <div className={`mb-8 ${isMobile ? "text-center" : ""}`}>
                  <h2 className="text-blue-500 font-medium text-xs uppercase tracking-wide mb-2">RECENT ROLES</h2>
                  <p className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    A snapshot of my recent experience
                  </p>
                </div>

                {/* Development Skills - Only show on desktop */}
                {!isMobile && (
                  <>
                    <div className="flex flex-wrap gap-3 mb-10">
                      {jobSkills.map((skill) => (
                        <SkillTag
                          key={skill.name}
                          skill={skill.name}
                          jobs={skill.jobs}
                          importance={skill.importance}
                        />
                      ))}
                    </div>

                    {/* AI Skills */}
                    <div>
                      <div className="flex items-center mb-4">
                        <Sparkles className="w-4 h-4 text-blue-500 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">AI tools I'm diving into</h3>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {aiSkills.map((skill) => (
                          <AISkillTag
                            key={skill.name}
                            skill={skill.name}
                            importance={skill.importance}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right side - Timeline */}
            <div className={isMobile ? "col-span-12" : "md:col-span-7"}>
              <div className="space-y-8">
                {jobExperience.map((job, index) => (
                  <ExperienceCard
                    key={index}
                    jobIndex={index}
                    activeJobIndex={activeJobIndex}
                    isMobile={isMobile}
                    {...job}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Music Section - Mobile Centered */}
      <section className="px-6 md:py-2 py-8 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className={`${isMobile ? "text-center" : "grid lg:grid-cols-2 gap-12 items-center"}`}>
            <div className={`space-y-6 ${isMobile ? "mb-8" : ""}`}>
              <div className="space-y-4">
                <h2 className="text-blue-500 font-medium text-xs uppercase tracking-wide mb-2">AI GENERATED MUSIC</h2>
                <p className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  Outside of work, I make the AI compose music
                </p>
                <p className="text-lg text-gray-600 max-w-lg">
                  I enjoy experimenting with AI music using Suno. Sometimes I write the lyrics myself, sometimes I get help from LLMs. I give it direction, then let it do its thing. Here's what we've made together!
                </p>
              </div>
              <div className={`flex ${isMobile ? "justify-center" : "flex-col sm:flex-row"} gap-4`}>
                <NextLink href="/ai-music">
                  <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-white">
                    <Music className="w-4 h-4 mr-2" />
                    Listen to our latest jams
                  </Button>
                </NextLink>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="/images/ai-music-new-illustration.png"
                  alt="AI Music Creation - Person with headphones and laptop"
                  className={`${isMobile ? "w-64 mx-auto" : "w-full max-w-md mx-auto"}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

// Info Card Component
function InfoCard({ icon, title, children, position, zIndex }) {
  const [isActive, setIsActive] = useState(false)

  return (
    <div
      className={`absolute ${position} ${zIndex} bg-white p-3 rounded-lg shadow-md cursor-pointer transition-transform duration-300 ${isActive ? "transform -translate-y-2" : ""}`}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
    >
      <div className="flex items-center space-x-2">
        <div className="bg-gray-100 p-2 rounded-full">{icon}</div>
        <div>
          <div className="text-xs text-gray-500 font-medium">{title}</div>
          <div className="text-sm text-gray-800">{children}</div>
        </div>
      </div>
    </div>
  )
}

// Skill Tag Component
function SkillTag({ skill, jobs, importance }) {
  const [visibleJob, setVisibleJob] = useState(0) // Default to first job being visible

  // Access the global visible job state
  const isHighlighted = visibleJob !== null && jobs.includes(visibleJob)

  // Use context to get the currently visible job
  useEffect(() => {
    const handleJobVisible = (e) => {
      const jobIndex = Number.parseInt(e.detail)
      setVisibleJob(jobIndex)
    }

    window.addEventListener("job-visible", handleJobVisible)

    return () => {
      window.removeEventListener("job-visible", handleJobVisible)
    }
  }, [])

  // Get text size based on importance
  const getTextSize = () => {
    switch (importance) {
      case "high":
        return "text-lg font-semibold"
      case "medium":
        return "text-base font-medium"
      case "small":
      default:
        return "text-sm"
    }
  }

  return (
    <span
      className={`px-3 py-1 transition-colors duration-200 ${getTextSize()} ${
        isHighlighted ? "bg-blue-700 text-white" : "text-gray-500"
      }`}
    >
      {skill}
    </span>
  )
}

// AI Skill Tag Component
function AISkillTag({ skill, importance }) {
  // Get text size based on importance
  const getTextSize = () => {
    switch (importance) {
      case "high":
        return "text-lg font-semibold"
      case "medium":
        return "text-base font-medium"
      case "small":
      default:
        return "text-sm"
    }
  }

  return <span className={`px-3 py-1 text-gray-500 ${getTextSize()}`}>{skill}</span>
}

// Experience Card Component
function ExperienceCard({
  jobIndex,
  title,
  company,
  period,
  type,
  logo,
  color,
  achievements,
  skills,
  links,
  isMobile,
  activeJobIndex,
}) {
  const cardRef = useRef(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  // Check if this is the current job (first job in the list)
  const isCurrentJob = jobIndex === 0

  // Format period - abbreviate months for non-current jobs
  const formatPeriod = (periodText) => {
    if (isCurrentJob) return periodText
    return periodText.replace(
      /(January|February|March|April|May|June|July|August|September|October|November|December)/g,
      (match) => match.substring(0, 3),
    )
  }

  // Use Intersection Observer to detect when card is visible
  useEffect(() => {
    if (isMobile) return // Don't use intersection observer on mobile

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Dispatch custom event when card becomes visible
            window.dispatchEvent(new CustomEvent("job-visible", { detail: jobIndex }))
          }
        })
      },
      {
        threshold: 0.5, // Trigger when 50% of the card is visible
        rootMargin: "-20% 0px -20% 0px", // Add some margin to make it more precise
      },
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    }
  }, [jobIndex, isMobile])

  const isActive = activeJobIndex === jobIndex

  const toggleCard = () => {
    if (!isMobile) return
    if (isExpanded) {
      setIsClosing(true)
      setTimeout(() => {
        setIsExpanded(false)
        setIsClosing(false)
      }, 300)
    } else {
      setIsExpanded(true)
    }
  }

  const showDetails = !isMobile || isExpanded || isClosing

  return (
    <Card
      ref={cardRef}
      className={`hover:shadow-lg transition-shadow ${isMobile ? "cursor-pointer" : ""} ${isActive ? "ring-2 ring-blue-500" : ""}`}
      onClick={toggleCard}
    >
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0 overflow-hidden">
              {typeof logo === "string" && logo.startsWith("/") ? (
                <img src={logo || "/placeholder.svg"} alt={company} className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full ${color} flex items-center justify-center`}>{logo}</div>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
              <p className="text-gray-600 font-medium">{company}</p>
              <p className="text-gray-500 text-sm">{type}</p>
            </div>
          </div>
          <div className="text-left md:text-right flex items-center">
            {isCurrentJob ? (
              <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-md font-medium">Current</span>
            ) : (
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar className="w-4 h-4 mr-1" />
                {formatPeriod(period)}
              </div>
            )}
            {isMobile && (
              <div className={`ml-2 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-500"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Show achievements on desktop or if mobile and expanded */}
        {showDetails && (
          <div
            className={`space-y-4 ${
              isMobile
                ? isClosing
                  ? "animate-fadeOut mt-4 pt-4 border-t border-gray-100"
                  : isExpanded
                  ? "animate-fadeIn mt-4 pt-4 border-t border-gray-100"
                  : ""
                : ""
            }`}
          >
            <div>
              <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                <Trophy className="w-4 h-4 text-blue-500 mr-2" />
                Key Achievements
              </h4>
              <ul className="space-y-2">
                {achievements.map((achievement, index) => {
                  const linkRegex = /\(link:\s*(https?:\/\/[^)]+)\)/
                  const linkMatch = achievement.match(linkRegex)
                  const linkUrl = linkMatch ? linkMatch[1] : null
                  let textWithoutLink = achievement.replace(linkRegex, "").trim()
                  let linkText: string | null = null
                  if (linkUrl) {
                    const prMatch = textWithoutLink.match(/PR #\d+:.*$/)
                    if (prMatch) {
                      linkText = prMatch[0].trim()
                      textWithoutLink = textWithoutLink.replace(prMatch[0], "").trim()
                    }
                  }
                  let prNumber: string | null = null
                  let prTitle: string | null = null
                  if (linkText) {
                    const numberMatch = linkText.match(/PR #(\d+)/)
                    if (numberMatch) {
                      prNumber = numberMatch[0]
                      prTitle = linkText
                        .replace(numberMatch[0], "")
                        .replace(/^:\s*/, "")
                        .trim()
                    } else {
                      prTitle = linkText
                    }
                  }
                  return (
                    <li key={index} className="text-gray-600 text-sm flex items-start">
                      <span className="text-blue-500 mr-2 mt-1">•</span>
                      <span className="flex flex-wrap items-center gap-2">
                        {textWithoutLink}
                        {linkUrl && linkText && (
                          <a
                            href={linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center bg-white shadow px-2 py-1 rounded-md border mb-2 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
                          >
                            <GitHubIcon className="w-3 h-3 mr-1 inline-block align-middle" />
                            <span>
                              {prNumber ? (
                                <>
                                  <strong>{prNumber}</strong>
                                  {prTitle && `: ${prTitle}`}
                                </>
                              ) : (
                                linkText
                              )}
                            </span>
                          </a>
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {isMobile && (isExpanded || isClosing) && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                  <Wrench className="w-4 h-4 text-blue-500 mr-2" />
                  Skills Applied
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {links && links.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                  <Link className="w-4 h-4 text-blue-500 mr-2" />
                  Links
                </h4>
                <div className="flex flex-wrap gap-2">
                  {links.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-600 text-sm flex items-center"
                    >
                      {link.type === "github" ? (
                        <GitHubIcon className="w-3 h-3 mr-1" />
                      ) : (
                        <Globe className="w-3 h-3 mr-1" />
                      )}
                      {link.text}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Mobile view - show skills when not expanded */}
        {isMobile && !isExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex flex-wrap gap-2">
              {skills.slice(0, 3).map((skill, index) => (
                <span key={index} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                  {skill}
                </span>
              ))}
              {skills.length > 3 && (
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                  +{skills.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
