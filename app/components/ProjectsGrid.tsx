"use client"
import { AnimatedCard, HeroOffset } from "./ProjectCard/AnimatedCard"
import fintrackPreview from "@/app/images/hirko-fintrack.png"
import journiPreview from "@/app/images/hirko-journi.jpeg"
import pricevisionPreview from "@/app/images/hirko-pricevision.png"
import medsconnectPreview from "@/app/images/hirko-medsconnect.png"
import clsx from "clsx"
import { useOffset } from "../hooks/useOffset"
import { useIsMobile } from "../hooks/useMediaQuery"
import { useRef, useEffect } from "react"
import { useScroll, useSpring } from "motion/react"
import { useUI } from "@react-zero-ui/core"
import { externalLinks } from "@/config/siteConfig"

const ids = ["fintrack", "journi", "pricevision", "medsconnect"]

export function ProjectsGrid({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const rawOffsets = useOffset(ids)
  const isMobile = useIsMobile()
  const isSmallScreen = useIsMobile(576)
  const responsiveScale = isMobile ? 0.34 : 0.72
  const [, setReveal] = useUI<"true" | "false">("reveal", "false")

  const { scrollYProgress } = useScroll({
    offset: isMobile ? ["start start", "10% start"] : ["start start", "15% start"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: isMobile ? 120 : 220, damping: isMobile ? 50 : 90 })

  const OFFSET_TUNING: Record<string, Partial<HeroOffset>> = {
    fintrack: { rot: 8, s: responsiveScale, dx: isMobile ? -220 : -30, dy: isMobile ? -120 : -35 },
    journi: { rot: 11, s: responsiveScale, dx: isMobile ? -230 : -45, dy: isMobile ? -110 : -15 },
    pricevision: { rot: 4, s: responsiveScale, dx: isMobile ? -225 : -40, dy: isMobile ? -130 : -25 },
    medsconnect: { rot: -5, s: responsiveScale, dx: isMobile ? -230 : -55, dy: isMobile ? -130 : -35 },
  }

  const offsets = Object.fromEntries(
    ids.map((id) => {
      const base = rawOffsets[id] ?? { x: 0, y: 0 }
      const t = OFFSET_TUNING[id]
      return [id, { x: base.x! + t.dx!, y: base.y! + t.dy!, rot: t.rot!, s: t.s ?? 1 }]
    })
  )

  const triggerProgress = isMobile ? (isSmallScreen ? 0.15 : 0.2) : 0.5
  useEffect(() => {
    return progress.on("change", (latest) => setReveal(latest >= triggerProgress ? "true" : "false"))
  }, [progress, setReveal, triggerProgress])

  return (
    <section id="projects-grid" className={clsx("relative scroll-mt-36", className)} ref={ref}>
      <div className="relative z-4 grid grid-cols-1 gap-8 md:grid-cols-2">
        <AnimatedCard
          key="fintrack"
          src={fintrackPreview}
          alt="FinTrack Preview"
          offset={offsets["fintrack"]}
          gridId="fintrack"
          color="#10B981"
          type="AI Financial Forecasting"
          progress={progress}
          href={externalLinks.fintrack}
          dataText="View Live App"
          stackZ="z-30"
          description="Tracks everyday expenses, forecasts future account balances, and explains spending trends using AI."
          techStack={["Ruby on Rails", "PostgreSQL", "Python", "scikit-learn", "Chart.js", "OpenAI API"]}
        />
        <AnimatedCard
          key="journi"
          src={journiPreview}
          alt="Journi Preview"
          offset={offsets["journi"]}
          gridId="journi"
          color="#024EFC"
          type="AI Travel Planner"
          progress={progress}
          href={externalLinks.journi}
          dataText="View Live App"
          stackZ="z-40"
          description="Builds personalized multi-modal travel itineraries tailored to your budget, pace, and trip preferences."
          techStack={["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "OpenAI API"]}
        />
        <AnimatedCard
          key="pricevision"
          src={pricevisionPreview}
          alt="PriceVision Preview"
          offset={offsets["pricevision"]}
          gridId="pricevision"
          color="#DA961A"
          type="Equity Trend Intelligence"
          progress={progress}
          href={externalLinks.pricevision}
          dataText="View Live App"
          stackZ="z-20"
          description="Analyzes historical price regimes and technical indicators to forecast next-day stock price direction."
          techStack={["Python", "Streamlit", "scikit-learn", "pandas", "Plotly", "yfinance"]}
        />
        <AnimatedCard
          key="medsconnect"
          src={medsconnectPreview}
          alt="MedsConnect Preview"
          offset={offsets["medsconnect"]}
          gridId="medsconnect"
          color="#13739C"
          type="Mobile Medication Adherence"
          progress={progress}
          href={externalLinks.medsconnect}
          dataText="View on GitHub"
          stackZ="z-10"
          imgPosition="object-[50%_30%]"
          description="Helps patients and caregivers manage daily medication schedules and stay on top of adherence in real time."
          techStack={["C#", "XAML", ".NET MAUI", "MVVM", "SQLite", "Entity Framework Core"]}
        />
      </div>
    </section>
  )
}