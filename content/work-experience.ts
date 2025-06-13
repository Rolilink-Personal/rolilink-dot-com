export interface Skill {
  name: string
  jobs: number[]
  count: number
  importance: "high" | "medium" | "small"
}

export interface AISkill {
  name: string
  importance: "high" | "medium" | "small"
}

export const aiSkills: AISkill[] = [
  { name: "MCP", importance: "high" },
  { name: "Langgraph", importance: "high" },
  { name: "Agents", importance: "medium" },
  { name: "Langchain", importance: "medium" },
  { name: "OpenAI Models", importance: "high" },
  { name: "Claude Models", importance: "high" },
  { name: "Prompt Engineering", importance: "medium" },
  { name: "RAG", importance: "small" },
  { name: "Coding Agents", importance: "small" },
  { name: "Local Models", importance: "small" },
  { name: "Vector Databases", importance: "small" },
]

export interface JobExperience {
  title: string
  company: string
  period: string
  type: string
  logo: string
  color: string
  achievements: string[]
  skills: string[]
  links: { text: string; url: string; type: string }[]
}

export const jobExperience: JobExperience[] = [
  {
    title: "Senior Frontend Software Engineer",
    company: "Capital Markets Gateway",
    period: "November 2022 - Present",
    type: "Full-Time, Remote",
    logo: "/images/cmg-logo-full.jpeg",
    color: "bg-blue-500",
    achievements: [
      "Contributed to feature development and maintenance across CMG's multi-platform ecosystem serving institutional investors and investment banks, rapidly mastering complex ECM domain knowledge to work autonomously while ensuring compliance with financial regulations and performance standards demanded by tier-one banking clients",
      "Architected a multi-certificate compliance tracking system enabling banks to verify inter-institutional relationships and prevent regulatory violations. Built extensible frontend infrastructure supporting multiple certificate types and financial instruments, directly enabling new client adoption",
      "Delivered targeted frontend modifications across multiple applications to address evolving compliance requirements, completing all deliverables one week ahead of strict regulatory deadlines while working with new cross-functional teams",
      "Developed a reusable modal component with configurable confirmation workflows to prevent critical action errors in financial transactions. Identified cross-team implementation opportunities, reducing duplicate development efforts across multiple products",
    ],
    skills: [
      "JavaScript",
      "React.js",
      "TypeScript",
      "GraphQL",
      "Hot Chocolate",
      "MUI",
      "AG Grid",
      "React Admin",
      "Apollo Client",
      "React Testing Library",
      "Playwright",
      "Jest",
    ],
    links: [{ text: "CMG Website", url: "https://cmgx.io/", type: "website" }],
  },
  {
    title: "Senior Frontend Software Engineer",
    company: "WordPress.com - Automattic",
    period: "October 2021 - August 2022",
    type: "Full-Time, Remote",
    logo: "/images/automattic-logo.jpeg",
    color: "bg-green-500",
    achievements: [
      "Contributed to WordPress.com's marketplace infrastructure development across UK, USA, Brazil, and Australia timezones, successfully implementing PR handoff approach with Australian teammate while building plugin discovery features including responsive search functionality, category navigation, and user experience optimizations serving millions of users.",
      "Built responsive marketplace category selector with AirBnB-inspired design patterns, enabling intuitive plugin discovery navigation for millions of WordPress users across desktop and mobile platforms. PR #63592: Marketplace: Adds Categories Responsive Menu (link: https://github.com/Automattic/wp-calypso/pull/63592)",
      "Executed systematic marketplace component refactoring, reducing core plugin browser component complexity by 77% while improving code maintainability and development velocity. PR #66668: Separate PluginsSearchResults page from PluginsBrowser (link: https://github.com/Automattic/wp-calypso/pull/66668)",
      "Developed data analysis scripts using SQL and JavaScript to extract marketplace search insights, informing UX improvements and popular search optimizations that enhanced plugin discovery. PR #64529: Marketplace: Add scripts to derive data snapshots from the top 100 searches (link: https://github.com/Automattic/wp-calypso/pull/64529)",
      "Refactored central search component used across multiple product areas, implementing \"search on hit enter\" functionality that improved user interaction patterns throughout the WordPress.com platform. PR #62573: Marketplace: \"search on hit enter\" search component (link: https://github.com/Automattic/wp-calypso/pull/62573)",
    ],
    skills: ["JavaScript", "React.js", "Storybook", "Node.js", "Jest", "Wordpress", "SQL"],
    links: [
      { text: "Company Site", url: "https://automattic.com/", type: "website" },
      { text: "Product Site", url: "https://wordpress.com", type: "website" },
      { text: "Wordpress Plugins", url: "https://wordpress.com/plugins", type: "website" },
      { text: "Calypso Repository", url: "https://github.com/Automattic/wp-calypso", type: "github" },
    ],
  },
  {
    title: "Manager of Software Development",
    company: "Nimbus9, Inc. - Cloud Team",
    period: "November 2018 - April 2021",
    type: "Full-Time, Remote",
    logo: "/images/nimbus9-logo.jpeg",
    color: "bg-purple-500",
    achievements: [
      "Led and mentored fully remote development team across multiple countries",
      "Directed implementation of complete web application with CRUD, authentication, and real-time SVG maps",
      "Created internal npm package centralizing business logic through Redux modules",
      "Developed UI component library with Storybook, increasing development velocity by 70%",
      "Managed 20+ Node.js microservices with Docker Compose",
    ],
    skills: [
      "React.js",
      "JavaScript",
      "Redux",
      "Node.js",
      "Docker",
      "Storybook",
      "Microservices",
      "SVG",
    ],
    links: [{ text: "Nimbus9 Website", url: "https://nimbus9.com/", type: "website" }],
  },
  {
    title: "Senior Full-Stack Software Engineer",
    company: "Nimbus9, Inc.",
    period: "May 2018 - November 2018",
    type: "Full-Time, Remote",
    logo: "/images/nimbus9-logo.jpeg",
    color: "bg-orange-500",
    achievements: [
      "Collaborated with hardware/software engineers on IoT microservices using Zigbee gateway",
      "Built iOS app with React Native + Redux reducing smart lighting commissioning time by 75%",
    ],
    skills: ["React.js", "React Native", "JavaScript", "Redux", "Node.js", "IoT", "WebSockets"],
    links: [{ text: "Nimbus9 Website", url: "https://nimbus9.com/", type: "website" }],
  },
  {
    title: "Full Stack Engineer - Consultant",
    company: "Various Clients",
    period: "May 2017 - May 2018",
    type: "Full-Time, Remote",
    logo: "💻",
    color: "bg-indigo-500",
    achievements: [
      "Architected admin dashboard for Panamanian YC-backed fintech startup Cuanto",
      "Developed server-side rendering for book social network using Node, Express, and Puppeteer",
    ],
    skills: ["React.js", "JavaScript", "Redux", "Node.js", "Express", "Firebase", "Webpack", "Puppeteer"],
    links: [{ text: "Cuanto App", url: "https://web.cuanto.app/", type: "website" }],
  },
  {
    title: "Full Stack Engineer",
    company: "Revelry Labs",
    period: "March 2016 - March 2017",
    type: "Full-Time, Remote",
    logo: "/images/revelry-logo.jpeg",
    color: "bg-red-500",
    achievements: [
      "Developed franchise management platform/eCommerce for Spacewalks Inflatable",
      "Created custom marketing section for HPZ Laptop with scroll parallax and mobile optimization",
      "Built internal booking platform using loyalty points for Hyatt with mock APIs",
    ],
    skills: ["Ruby on Rails", "React.js", "JavaScript", "Redux", "SASS"],
    links: [
      { text: "Revelry Labs", url: "https://revelry.co/", type: "website" },
      { text: "Here Comes Fun", url: "https://herecomesfun.com/", type: "website" },
      {
        text: "HP Mars Campaign",
        url: "https://www8.hp.com/us/en/campaigns/mars/index.html",
        type: "website",
      },
    ],
  },
]

// Generate skills dynamically from the job experience entries
const skillMap: Record<string, { count: number; jobs: number[] }> = {}

jobExperience.forEach((job, index) => {
  job.skills.forEach((skill) => {
    if (!skillMap[skill]) {
      skillMap[skill] = { count: 0, jobs: [] }
    }
    skillMap[skill].count++
    skillMap[skill].jobs.push(index)
  })
})

export const skills: Skill[] = Object.entries(skillMap)
  .map(([name, info]) => {
    let importance: Skill["importance"]
    if (info.count >= 4) importance = "high"
    else if (info.count >= 2) importance = "medium"
    else importance = "small"

    return { name, jobs: info.jobs, count: info.count, importance }
  })
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
