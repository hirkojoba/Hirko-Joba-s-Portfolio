import { HeroV2 } from "../components/HeroV2"
import { ProjectsSection } from "../components/ProjectsSection"
import { AboutSectionV2 } from "../components/AboutSectionV2"
import { ServicesSectionV2 } from "../components/ServicesSectionV2"
import { RecruiterContact } from "../components/RecruiterContact"
import { AnimatedBackground } from "../components/AnimatedBackground"
import { Metadata } from "next"
import { SITE_CONFIG, SITE_SLUGS } from "@/config/siteConfig"

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  authors: [{ name: "Hirko Joba" }],
  creator: "Hirko Joba",
  alternates: { canonical: SITE_SLUGS.home },
}

export default function PortfolioPage() {
  return (
    <main className="relative overflow-hidden text-slate-100">
      <AnimatedBackground />
      <div className="relative z-10">
        <HeroV2 />
        <div className="border-b border-white/10" />
        <ProjectsSection />
        <AboutSectionV2 />
        <ServicesSectionV2 />
        <RecruiterContact />
      </div>
    </main>
  )
}