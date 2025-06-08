"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Mail,
  Calendar,
  ExternalLink,
  Github,
  Linkedin,
  FileText,
  Presentation,
  Youtube,
  Instagram,
  BriefcaseBusiness,
  Languages,
  GraduationCap,
  User,
  Flag,
  Trophy,
  Sparkles,
  Heart,
} from "lucide-react"
import { useState, useRef, useEffect } from "react"

export default function LandingPage() {
  const experiences = [
    {
      title: "Senior Frontend Engineer",
      company: "CMG (Capital Markets Gateway)",
      period: "Nov 2022 - Present",
      logo: "/images/cmg-logo-full.jpeg",
      color: "bg-blue-500",
    },
    {
      title: "Senior Frontend Engineer",
      company: "Automattic - WordPress.com",
      period: "Oct 2021 - Aug 2022",
      logo: "/images/automattic-logo.jpeg",
      color: "bg-green-500",
    },
    {
      title: "Manager of Software Development",
      company: "nimbus 9, Inc.",
      period: "Nov 2018 - Apr 2021",
      logo: "/images/nimbus9-logo.jpeg",
      color: "bg-purple-500",
    },
    {
      title: "Full Stack Engineer",
      company: "Revelry Labs",
      period: "Mar 2016 - Mar 2017",
      logo: "/images/revelry-logo.jpeg",
      color: "bg-orange-500",
    },
  ]

  const latestContent = [
    {
      title: "Building AI-Powered Coding Tools: A Developer's Journey",
      excerpt:
        "Exploring the transition from traditional web development to AI engineering and the tools that are shaping the future.",
      date: "Dec 2024",
      type: "post",
    },
    {
      title: "Remote Work Best Practices for Distributed Teams",
      excerpt:
        "A presentation on lessons learned from over a decade of remote work across different time zones and cultures.",
      date: "Nov 2024",
      type: "deck",
    },
    {
      title: "TypeScript Advanced Patterns Workshop",
      excerpt:
        "Live coding session demonstrating advanced patterns and techniques for maintaining type safety in enterprise applications.",
      date: "Oct 2024",
      type: "video",
    },
    {
      title: "The Evolution of Frontend Architecture",
      excerpt: "A retrospective look at how frontend development has evolved over the past 12 years.",
      date: "Sep 2024",
      type: "post",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-blue-600 text-white w-full">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <a href="/">
            <div className="flex items-center space-x-1">
              <img src="/images/rolilink-logo.png" alt="Rolilink Logo" className="h-10 w-auto" />
              <span className="text-xl font-bold">Rolilink</span>
            </div>
          </a>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-gray-200 transition-colors">
              Home
            </a>
            <a href="#about" className="text-white hover:text-gray-200 transition-colors">
              About
            </a>
            <a href="#experience" className="text-white hover:text-gray-200 transition-colors">
              Experience
            </a>
            <a href="#blog" className="text-white hover:text-gray-200 transition-colors">
              Blog
            </a>
            <a href="#contact" className="text-white hover:text-gray-200 transition-colors">
              Contact
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              <button className="flex items-center px-3 py-1 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm">
                <span className="mr-1">🇺🇸</span>
                <span>EN</span>
              </button>
              <button className="flex items-center px-3 py-1 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm">
                <span className="mr-1">🇪🇸</span>
                <span>ES</span>
              </button>
            </div>
            <Button size="sm" className="bg-white text-blue-600 hover:bg-gray-100">
              Get in Touch
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="px-0 py-20 w-full bg-blue-50">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-6">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
                👋 I'm Rolando Perez,
                <br />
                <span className="text-blue-500">Full Stack Engineer</span> focused on AI Engineering
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Passionate TypeScript Full-Stack Engineer with 12+ years of experience specializing in React & Node.
                Currently transitioning into AI Engineering—learning to build coding tools & agents.{" "}
                <a
                  href="https://instagram.com/sobrevivi.ia"
                  className="text-blue-500 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  I share bite-sized AI lessons at @sobrevivi.ia
                </a>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-blue-500 hover:bg-blue-600">
                <Mail className="w-4 h-4 mr-2" />
                Get In Touch
              </Button>
              <Button variant="outline" size="lg">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Resume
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
              {/* React - Top Right */}
              <div className="absolute top-8 right-8 w-12 h-12 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-1">
                <img src="/icons/react.svg" alt="React" className="w-8 h-8" />
              </div>

              {/* TypeScript - Top Left */}
              <div className="absolute top-12 left-4 w-12 h-12 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-2">
                <img src="/icons/typescript.svg" alt="TypeScript" className="w-8 h-8" />
              </div>

              {/* Node.js - Bottom Right */}
              <div className="absolute bottom-16 right-12 w-12 h-12 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-3">
                <img src="/icons/nodejs.svg" alt="Node.js" className="w-8 h-8" />
              </div>

              {/* Tailwind - Bottom Left */}
              <div className="absolute bottom-8 left-8 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-4">
                <img src="/icons/tailwind.svg" alt="Tailwind CSS" className="w-6 h-6" />
              </div>

              {/* Claude AI - Middle Right */}
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-5">
                <img src="/icons/claude.svg" alt="Claude AI" className="w-6 h-6" />
              </div>

              {/* Jest - Middle Left */}
              <div className="absolute top-1/3 left-12 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-6">
                <img src="/icons/jest.svg" alt="Jest" className="w-6 h-6" />
              </div>

              {/* Material UI - Top Center */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-7">
                <img src="/icons/material-ui.svg" alt="Material UI" className="w-6 h-6" />
              </div>

              {/* MCP - Bottom Center */}
              <div className="absolute bottom-4 left-1/3 w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center z-30 animate-float-8">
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Content</h2>
            <p className="text-gray-600">Sharing insights through articles, talks, and presentations</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestContent.map((content, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{content.date}</span>
                      <div className="flex items-center">
                        {content.type === "post" && (
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full flex items-center">
                            <FileText className="w-3 h-3 mr-1" />
                            Article
                          </span>
                        )}
                        {content.type === "video" && (
                          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full flex items-center">
                            <Youtube className="w-3 h-3 mr-1" />
                            Talk
                          </span>
                        )}
                        {content.type === "deck" && (
                          <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full flex items-center">
                            <Presentation className="w-3 h-3 mr-1" />
                            Deck
                          </span>
                        )}
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-900 line-clamp-2">{content.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-3">{content.excerpt}</p>
                    <div className="pt-2">
                      <span className="text-blue-500 text-sm font-medium hover:underline">
                        {content.type === "post" && "Read article →"}
                        {content.type === "video" && "Watch talk →"}
                        {content.type === "deck" && "View slides →"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="px-6 pt-20 pb-0 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-6 flex justify-start h-full items-end relative">
              <img
                src="/images/rolando-portrait.png"
                alt="Rolando Perez"
                className="w-full max-w-lg object-cover rounded-2xl"
              />

              {/* Info Cards */}
              <InfoCard
                icon={<Languages className="w-4 h-4 text-green-500" />}
                title="Speaks"
                position="top-10 -left-4"
                zIndex="z-10"
              >
                Spanish, English
              </InfoCard>

              <InfoCard
                icon={<GraduationCap className="w-4 h-4 text-purple-500" />}
                title="Geeking About"
                position="top-10 right-0"
                zIndex="z-20"
              >
                AI Engineering
              </InfoCard>

              <InfoCard
                icon={<Trophy className="w-4 h-4 text-blue-600" />}
                title="Soccer Fan"
                position="bottom-10 -left-4"
                zIndex="z-30"
              >
                ⚽ Barcelona FC
              </InfoCard>

              <InfoCard
                icon={<Flag className="w-4 h-4 text-red-500" />}
                title="Proud To Be"
                position="bottom-32 right-0"
                zIndex="z-40"
              >
                🇵🇦 Panamanian
              </InfoCard>
            </div>

            <div className="md:col-span-6 space-y-4">
              <div>
                <p className="text-blue-500 font-medium text-xs uppercase tracking-wide mb-2">ABOUT ME</p>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  More Than 12+ Years Full Stack Development Experience
                </h2>
                <p className="text-gray-600 leading-relaxed text-sm mb-6">
                  I am a Frontend Engineer with over ten years of experience working on Software Development for
                  companies ranging from small startup MVPs to big companies with thousands of users as part of agile
                  remote teams or as an independent consultant. Currently transitioning into AI Engineering—learning to
                  build coding tools & agents.
                </p>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mt-8">
                <a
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
                </a>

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
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href="https://instagram.com/sobrevivi.ia"
                      className="text-gray-400 hover:text-pink-500 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <Button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 mt-4 sm:mt-0">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Send me an Email
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="px-6 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8">
            {/* Left side - Title and Skills Word Cloud (fixed position) */}
            <div className="md:col-span-5 relative">
              <div className="sticky top-24">
                <div className="mb-8">
                  <p className="text-blue-500 font-medium text-xs uppercase tracking-wide mb-2">WORK EXPERIENCE</p>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    A short timeline of my last roles
                  </h2>
                </div>

                {/* Development Skills */}
                <div className="flex flex-wrap gap-3 mb-10">
                  <SkillTag skill="React.js" jobs={[0, 1, 2, 3, 4, 5]} importance="high" />
                  <SkillTag skill="JavaScript" jobs={[0, 1, 2, 3, 4, 5]} importance="high" />
                  <SkillTag skill="TypeScript" jobs={[0, 1, 2, 3]} importance="high" />
                  <SkillTag skill="Leadership/Management" jobs={[2, 3]} importance="high" />
                  <SkillTag skill="Node.js" jobs={[2, 3, 4]} importance="medium" />
                  <SkillTag skill="Redux" jobs={[1, 2, 3, 4, 5]} importance="medium" />
                  <SkillTag skill="HTML/CSS" jobs={[0, 1, 2, 3, 4, 5]} importance="medium" />
                  <SkillTag skill="GraphQL" jobs={[0]} importance="small" />
                  <SkillTag skill="Jest" jobs={[0, 1, 2, 3]} importance="small" />
                  <SkillTag skill="@testing-library/react" jobs={[0]} importance="small" />
                  <SkillTag skill="Playwright" jobs={[0]} importance="small" />
                  <SkillTag skill="Webpack" jobs={[1, 4]} importance="small" />
                  <SkillTag skill="Vite" jobs={[]} importance="small" />
                  <SkillTag skill="Tailwind" jobs={[]} importance="small" />
                  <SkillTag skill="Docker" jobs={[0, 2]} importance="small" />
                  <SkillTag skill="Ruby on Rails" jobs={[4, 5]} importance="medium" />
                  <SkillTag skill=".NET" jobs={[0]} importance="medium" />
                  <SkillTag skill="React Native" jobs={[3]} importance="small" />
                  <SkillTag skill="Storybook" jobs={[1, 2]} importance="small" />
                  <SkillTag skill="SASS" jobs={[4, 5]} importance="small" />
                  <SkillTag skill="Express" jobs={[4]} importance="small" />
                  <SkillTag skill="Firebase" jobs={[4]} importance="small" />
                  <SkillTag skill="Shopify" jobs={[5]} importance="small" />
                  <SkillTag skill="WebSockets" jobs={[3]} importance="small" />
                  <SkillTag skill="Microservices" jobs={[2]} importance="small" />
                  <SkillTag skill="SQL" jobs={[0, 1]} importance="small" />
                  <SkillTag skill="MongoDB" jobs={[1]} importance="small" />
                </div>

                {/* AI Skills */}
                <div>
                  <div className="flex items-center mb-4">
                    <Sparkles className="w-4 h-4 text-blue-500 mr-2" />
                    <h3 className="text-lg font-semibold text-gray-900">Some AI skills I am currently learning</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <AISkillTag skill="MCP" importance="high" />
                    <AISkillTag skill="Langgraph" importance="high" />
                    <AISkillTag skill="Agents" importance="medium" />
                    <AISkillTag skill="Langchain" importance="medium" />
                    <AISkillTag skill="OpenAI Models" importance="high" />
                    <AISkillTag skill="Claude Models" importance="high" />
                    <AISkillTag skill="Prompt Engineering" importance="medium" />
                    <AISkillTag skill="RAG" importance="small" />
                    <AISkillTag skill="Coding Agents" importance="small" />
                    <AISkillTag skill="Local Models" importance="small" />
                    <AISkillTag skill="Vector Databases" importance="small" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - Timeline */}
            <div className="md:col-span-7">
              <div className="space-y-8">
                <ExperienceCard
                  jobIndex={0}
                  title="Senior Frontend Software Engineer"
                  company="Capital Markets Gateway"
                  period="November 2022 - Present"
                  type="Full-Time, Remote"
                  logo="/images/cmg-logo-full.jpeg"
                  color="bg-blue-500"
                  achievements={[
                    "Developed multiple features and bug fixes for heavily regulated investment banking platforms handling trillions in assets",
                    "Refactored deal calendar to use GraphQL with pagination, improving loading times by 90%",
                    "Led critical legal compliance project across multiple products, finishing 1 week ahead of schedule",
                    "Implemented multiple reusable components including critical action dialogs used company-wide",
                  ]}
                  skills={["React.js", "TypeScript", "GraphQL", "JavaScript", "HTML/CSS", "Git", "Jest"]}
                />

                <ExperienceCard
                  jobIndex={1}
                  title="Senior Frontend Software Engineer"
                  company="WordPress.com - Automattic"
                  period="October 2021 - August 2022"
                  type="Full-Time, Remote"
                  logo="/images/automattic-logo.jpeg"
                  color="bg-green-500"
                  achievements={[
                    "Collaborated with 5 developers across time zones on WordPress.com's React-based dashboard wp-calypso",
                    "Developed responsive category selector inspired by AirBnB, deployed to 10,000+ users",
                    "Spearheaded progressive refactor reducing central component from 700 to 160 lines of code",
                    "Created SQL queries and JavaScript scripts to analyze search data and improve marketplace conversions",
                  ]}
                  skills={[
                    "React.js",
                    "TypeScript",
                    "JavaScript",
                    "Redux",
                    "HTML/CSS",
                    "Git",
                    "Jest",
                    "SQL",
                    "Webpack",
                    "Storybook",
                  ]}
                  links={[
                    { text: "Live Site", url: "#" },
                    { text: "PR", url: "#" },
                  ]}
                />

                <ExperienceCard
                  jobIndex={2}
                  title="Manager of Software Development"
                  company="Nimbus9, Inc. - Cloud Team"
                  period="November 2018 - April 2021"
                  type="Full-Time, Remote"
                  logo="/images/nimbus9-logo.jpeg"
                  color="bg-purple-500"
                  achievements={[
                    "Led and mentored fully remote development team across multiple countries",
                    "Directed implementation of complete web application with CRUD, authentication, and real-time SVG maps",
                    "Created internal npm package centralizing business logic through Redux modules",
                    "Developed UI component library with Storybook, increasing development velocity by 70%",
                    "Managed 20+ Node.js microservices with Docker Compose",
                  ]}
                  skills={[
                    "React.js",
                    "JavaScript",
                    "Redux",
                    "Node.js",
                    "Docker",
                    "HTML/CSS",
                    "Git",
                    "Storybook",
                    "Microservices",
                    "SVG",
                  ]}
                />

                <ExperienceCard
                  jobIndex={3}
                  title="Senior Full-Stack Software Engineer"
                  company="Nimbus9, Inc."
                  period="May 2018 - November 2018"
                  type="Full-Time, Remote"
                  logo="/images/nimbus9-logo.jpeg"
                  color="bg-orange-500"
                  achievements={[
                    "Collaborated with hardware/software engineers on IoT microservices using Zigbee gateway",
                    "Built iOS app with React Native + Redux reducing smart lighting commissioning time by 75%",
                  ]}
                  skills={["React.js", "React Native", "JavaScript", "Redux", "Node.js", "IoT", "WebSockets"]}
                />

                <ExperienceCard
                  jobIndex={4}
                  title="Full Stack Engineer - Consultant"
                  company="Various Clients"
                  period="May 2017 - May 2018"
                  type="Full-Time, Remote"
                  logo="💻"
                  color="bg-indigo-500"
                  achievements={[
                    "Architected admin dashboard for Panamanian YC-backed fintech startup Cuanto",
                    "Developed server-side rendering for book social network using Node, Express, and Puppeteer",
                  ]}
                  skills={["React.js", "JavaScript", "Redux", "Node.js", "Express", "Firebase", "Webpack", "Puppeteer"]}
                  links={[{ text: "Cuanto App", url: "https://web.cuanto.app/" }]}
                />

                <ExperienceCard
                  jobIndex={5}
                  title="Full Stack Engineer"
                  company="Revelry Labs"
                  period="March 2016 - March 2017"
                  type="Full-Time, Remote"
                  logo="/images/revelry-logo.jpeg"
                  color="bg-red-500"
                  achievements={[
                    "Developed franchise management platform/eCommerce for Spacewalks Inflatable",
                    "Created custom marketing section for HPZ Laptop with scroll parallax and mobile optimization",
                    "Built internal booking platform using loyalty points for Hyatt with mock APIs",
                  ]}
                  skills={["Ruby on Rails", "React.js", "JavaScript", "Redux", "HTML/CSS", "SASS"]}
                  links={[
                    { text: "Here Comes Fun", url: "https://herecomesfun.com/" },
                    { text: "HP Mars Campaign", url: "https://www8.hp.com/us/en/campaigns/mars/index.html" },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/Footer Section */}
      <section id="contact" className="px-6 py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <img src="/images/rolilink-logo.png" alt="Rolilink Logo" className="h-32 w-auto" />
          </div>
          <p className="text-2xl font-light text-gray-300 mb-12 max-w-2xl mx-auto italic">
            "Building high quality software is my passion"
          </p>

          <div className="mt-12 pt-8 border-t border-gray-800">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="font-semibold text-white mb-3">Navigate</h3>
                <div className="flex flex-col space-y-2 text-gray-300">
                  <a href="#home" className="hover:text-blue-400 transition-colors">
                    Home
                  </a>
                  <a href="#about" className="hover:text-blue-400 transition-colors">
                    About
                  </a>
                  <a href="#experience" className="hover:text-blue-400 transition-colors">
                    Experience
                  </a>
                  <a href="#blog" className="hover:text-blue-400 transition-colors">
                    Blog
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-3">Connect</h3>
                <div className="flex justify-center space-x-4">
                  <a href="https://linkedin.com/in/rolilink" className="text-gray-400 hover:text-blue-500">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="https://github.com/rolilink" className="text-gray-400 hover:text-gray-300">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="https://instagram.com/sobrevivi.ia" className="text-gray-400 hover:text-pink-500">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div>

                <div className="text-gray-300 text-sm text-left">
                  <p>
                    Built with <Heart className="w-3 h-3 inline text-red-500" /> in 🇵🇦 PTY by Rolando Perez, V0, Cursor and ChatGPT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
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
function ExperienceCard({ jobIndex, title, company, period, type, logo, color, achievements, skills, links }) {
  const cardRef = useRef(null)

  // Use Intersection Observer to detect when card is visible
  useEffect(() => {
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
  }, [jobIndex])

  return (
    <Card ref={cardRef} className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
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
          <div className="text-right">
            <div className="flex items-center text-gray-500 text-sm">
              <Calendar className="w-4 h-4 mr-1" />
              {period}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Key Achievements:</h4>
            <ul className="space-y-2">
              {achievements.map((achievement, index) => (
                <li key={index} className="text-gray-600 text-sm flex items-start">
                  <span className="text-blue-500 mr-2 mt-1">•</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>

          {links && links.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Links:</h4>
              <div className="flex flex-wrap gap-2">
                {links.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-600 text-sm flex items-center"
                  >
                    <ExternalLink className="w-3 h-3 mr-1" />
                    {link.text}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
