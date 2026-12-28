import { getAllPosts } from "@/lib/blog"
import { AUTHOR, pageMetadata, SITE_URL } from "@/lib/site"
import HomeClient from "./home-client"

export const metadata = pageMetadata({
  path: "/",
  title: "Rolando Perez | Senior Software Engineer & Contractor in Panama",
  description:
    "I’m open to remote React and Node.js contracts with U.S. teams. In Panama, I help teams use coding agents and build AI-powered products.",
  image: "/images/coding.webp",
})

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL + "/",
  mainEntity: {
    "@type": "Person",
    name: AUTHOR,
    alternateName: "Rolilink",
    url: SITE_URL + "/",
    image: SITE_URL + "/images/author.webp",
    jobTitle: "Senior Software Engineer",
    homeLocation: { "@type": "City", name: "Panama City, Panama" },
    knowsLanguage: ["en", "es"],
    knowsAbout: ["TypeScript", "React", "Node.js", "AI-assisted software development", "AI product development"],
    sameAs: ["https://github.com/rolilink", "https://linkedin.com/in/rolilink"],
  },
}

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <HomeClient posts={getAllPosts()} />
    </>
  )
}
