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
      "Contributed to WordPress.com's marketplace infrastructure development as part of a globally distributed team across Americas, EMEA, and APAC regions, implementing effective PR handoff workflows while building plugin discovery features including responsive search functionality, category navigation, and user experience optimizations serving millions of users.",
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
      "Led distributed development teams across Panama and Colombia building enterprise IoT platform for smart building automation deployed in mission-critical facilities including aerospace installations, implementing modern development practices to deliver software controlling lighting, HVAC, and energy systems.",
      "Architected and implemented Zigbee protocol integration by studying the complete specification, designing cloud services that transform hardware gateway messages into real-time data flows across microservices architecture, MongoDB data layer, and user interfaces via WebSockets.",
      "Designed and implemented Automated Demand Response (ADR) protocol integration by studying the complete specification, enabling smart buildings to participate in utility grid load balancing, architecting bidirectional communication between C++ ADR servers and cloud services while maintaining real-time synchronization across frontend, backend, and IoT hardware systems.",
      "Developed centralized business logic framework through Redux modules and internal npm packages, and built comprehensive UI component library with Storybook documentation, accelerating feature development velocity by 70% and enabling rapid deployment of new smart building interfaces.",
      "Established comprehensive quality assurance framework including automated testing strategies (unit, integration, visual), code review processes, and sprint methodology, transforming engineering culture and enabling scalable international team growth.",
      "Executed complete frontend migration from Angular 1 to React while maintaining business continuity for mission-critical smart building operations, modernizing the entire user interface architecture without disrupting IoT device management or customer building systems.",
    ],
    skills: [
      "JavaScript",
      "Typescript",
      "React.js",
      "Node.js",
      "Docker",
      "Microservices",
      "WebSockets",
      "MongoDB",
      "Team Leadership",
      "Process Implementation",
    ],
    links: [
      { text: "Nimbus9 Website", url: "https://nimbus9.co/", type: "website" },
      { text: "Zigbee Protocol", url: "https://csa-iot.org/all-solutions/zigbee/", type: "website" },
      { text: "ADR Protocol", url: "https://www.openadr.org/", type: "website" },
    ],
  },
  {
    title: "Senior Full-Stack Software Engineer",
    company: "Nimbus9, Inc.",
    period: "May 2018 - November 2018",
    type: "Full-Time, Remote",
    logo: "/images/nimbus9-logo.jpeg",
    color: "bg-orange-500",
  achievements: [
    "Architected and developed end-to-end IoT device commissioning system for smart building installations, building iPad application with QR code scanning, MAC address whitelisting, and real-time device discovery workflows that reduced commissioning time by 75%.",
    "Implemented real-time device provisioning pipeline integrating React Native mobile interface with JenNet-IP gateway microservices and cloud infrastructure, enabling automated device onboarding through WebSocket-based status updates and network join confirmations.",
    "Provided technical architecture insights and implementation feedback that influenced platform development strategies, leading to recognition for team leadership capabilities and subsequent promotion to management role.",
  ],
  skills: [
    "JavaScript",
    "React.js",
    "Node.js",
    "Redux",
    "Jest",
    "WebSockets",
    "React Native",
  ],
  links: [
    { text: "Nimbus9 Website", url: "https://nimbus9.co/", type: "website" },
  ],
  },
  {
    title: "Full Stack Engineer - Consultant",
    company: "Various Clients",
    period: "May 2017 - May 2018",
    type: "Full-Time, Remote",
    logo: "💻",
    color: "bg-indigo-500",
    achievements: [
      "Developed financial transaction dashboard for YC-backed fintech startup Cuanto, enabling secure digital wallet cash loading for MVP launch.",
      "Built selective server-side rendering system for London-based book social network using Node.js and Puppeteer, optimizing SEO while preserving React SPA user experience.",
      "Took sabbatical period for personal development and career reflection while transitioning from consulting work to startup opportunities.",
    ],
    skills: [
      "JavaScript",
      "React.js",
      "Node.js",
      "Redux",
      "Express",
      "Firebase",
      "Puppeteer",
      "Webpack",
    ],
    links: [
      { text: "Cuanto App", url: "https://web.cuanto.app/", type: "website" },
    ],
  },
  {
    title: "Full Stack Engineer",
    company: "Revelry Labs",
    period: "March 2016 - March 2017",
    type: "Full-Time, Remote",
    logo: "/images/revelry-logo.jpeg",
    color: "bg-red-500",
    achievements: [
      "Developed franchise management and lead generation platforms using Ruby on Rails, JSONAPI Resources, and React for enterprise client solutions",
      "Created interactive HP workstation marketing campaign featuring advanced scroll parallax, performance-optimized media loading, and 3D animation effects",
      "Built React Native mobile application with Node.js hardware integration for bowling alley operations, controlling pin machines and game mechanics",
      "Built full-stack React-Redux application for Hyatt consuming multiple private APIs, developing UI components with mocked data to accelerate feature delivery",
    ],
    skills: [
      "JavaScript",
      "React.js",
      "Redux",
      "Ruby on Rails",
      "SASS",
      "Node.js",
      "React Native",
    ],
    links: [
      { text: "Revelry Labs", url: "https://revelry.co/", type: "website" },
      { text: "Here Comes Fun", url: "https://herecomesfun.com/", type: "website" },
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
