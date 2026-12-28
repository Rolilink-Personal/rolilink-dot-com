import { getAllPosts } from "@/lib/blog"
import { AUTHOR, SITE_URL } from "@/lib/site"
import { localPath, type Language } from "@/lib/language"
import { jobExperience } from "@/content/work-experience"
import { jobExperienceEs } from "@/content/work-experience.es"
import HomeClient from "./home-client"

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL + "/",
  mainEntity: {
    "@type": "Person",
    name: AUTHOR,
    alternateName: "Rolilink",
    url: SITE_URL + "/",
    image: SITE_URL + "/images/blog/hello-world.webp",
    jobTitle: "Senior Software Engineer",
    homeLocation: { "@type": "City", name: "Panama City, Panama" },
    knowsLanguage: ["en", "es"],
    knowsAbout: ["TypeScript", "React", "Node.js", "AI-assisted software development", "Harness engineering", "Software testing", "AI product development"],
    sameAs: ["https://github.com/rolilink", "https://linkedin.com/in/rolilink"],
  },
}

export default function HomePage({ lang }: { lang: Language }) {
  const data = { ...profile, url: SITE_URL + localPath("/", lang), inLanguage: lang }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
      <HomeClient posts={getAllPosts(lang)} jobs={lang === "es" ? jobExperienceEs : jobExperience} />
    </>
  )
}
