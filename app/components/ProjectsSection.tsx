import React from "react"
import { ProjectsGrid } from "./ProjectsGrid"
import { AnimatedText } from "./AnimatedText"

export const ProjectsSection: React.FC = () => {
  return (
    <section className="inside-container bg-transparent">
      <div className="pointer-events-none relative z-5">
        <AnimatedText
          text="Featured Projects"
          margin={200}
          once={true}
          className="inline-block text-4xl leading-9 tracking-tighter whitespace-nowrap text-white md:text-5xl md:leading-12 lg:text-6xl"
        />
      </div>
      <ProjectsGrid />
    </section>
  )
}