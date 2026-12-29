"use client"
import { MotionValue } from "motion/react"
import { StaticImageData } from "next/image"
import { Card } from "./Card"
import clsx from "clsx"
import { Link } from "../../utils/Link"
import { useRef } from "react"
import { useCompositorSpring } from "../../hooks/useCompositorSpring"
import { SITE_SLUGS } from "@/config/siteConfig"

export type HeroOffset = {
  x: number
  y: number
  rot: number
  s: number
  dx?: number
  dy?: number
}

interface AnimatedCardProps {
  src: StaticImageData
  alt: string
  offset: HeroOffset
  color: string
  type: string
  gridId: string
  progress: MotionValue<number>
  dataText?: string
  href?: string
  description?: string
  techStack?: string[]
  stackZ?: string
  imgPosition?: string
}

export function AnimatedCard({
  src,
  alt,
  offset,
  color,
  type,
  gridId,
  progress,
  dataText = "View Website ↗",
  href,
  description,
  techStack = [],
  stackZ = "z-10",
  imgPosition = "object-top",
}: AnimatedCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  useCompositorSpring(ref, progress)
  return (
    <div className={clsx("relative flex flex-col gap-4", stackZ)}>
      <Link
        data-text={dataText}
        aria-label={alt}
        target={href ? "_blank" : undefined}
        href={href ?? `${SITE_SLUGS.projects}/${gridId}`}
        data-grid-id={gridId}
        className="reveal-false:pointer-events-none block"
      >
        <div
          ref={ref}
          style={
            {
              "--tx": `${offset.x}px`,
              "--ty": `${offset.y}px`,
              "--rot": `${offset.rot}deg`,
              "--sc": `${offset.s}`,
            } as React.CSSProperties
          }
          className={clsx("group relative w-full transform-gpu opacity-1 will-change-[transform,opacity] contain-content backface-hidden")}
        >
          <Card src={src} alt={alt} color={color} type={type} text={dataText} imgPosition={imgPosition} />
        </div>
      </Link>
      {(description || techStack.length > 0) && (
        <div className="reveal-false:opacity-0 flex flex-col gap-3 rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-slate-900/90 via-sky-950/70 to-indigo-950/80 p-5 shadow-lg shadow-cyan-950/30 backdrop-blur-md transition-opacity duration-300">
          {description && <p className="text-sm leading-relaxed text-slate-100 sm:text-base">{description}</p>}
          {techStack.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span key={tech} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}