import Image from "next/image"
import profilePhoto from "@/app/images/hirko-headshot.jpg"
import clsx from "clsx"
import type { Variants } from "motion"
import { MotionButton, MotionDiv } from "@/app/utils/lazy-ui"
import { SITE_NAP } from "@/config/siteConfig"
import { Mail } from "@react-zero-ui/icon-sprite"

export const CallToActionButton = () => {
  const buttonVariants: Variants = {
    initial: {
      opacity: 0,
      filter: `blur(5px)`,
      scale: 0.8,
    },
    animate: {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        delay: 0.7,
      },
    },
    hover: {
      boxShadow: "none",
      y: 4,
      transition: {
        duration: 0.2,
      },
    },
  }

  const youVariants: Variants = {
    initial: {
      opacity: 0,
      x: -10,

      width: 0,
    },
    animate: {
      opacity: 0,
      x: -10,

      width: 0,
    },
    hover: {
      opacity: 1,
      x: 0,
      width: 45,

      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
        opacity: {
          delay: 0.1,
        },
      },
    },
  }

  return (
    <a href="/#contact" aria-label="Let's Connect">
      <MotionButton
        initial="initial"
        animate="animate"
        whileHover="hover"
        variants={buttonVariants}
        className="group bubble-hover-cta active relative z-1 inline-flex w-max items-center gap-2 rounded-full bg-black px-5 py-3.5 text-lg border border-white/15 font-medium tracking-tight text-white shadow-xl shadow-black/20"
      >
        <div className="pointer-events-none absolute inset-0.5 -z-1 rounded-full [background-image:url('/assets/framer-noise.png')] [background-size:164px] bg-repeat opacity-12" />
        <div className="relative flex items-center gap-1">
          {/* Avatar */}
          <div className="relative h-8 w-8 rounded-full">
            <Image src={profilePhoto} alt="Hirko Joba" fill sizes="50px" className="rounded-full object-cover ring-2 ring-white/75" />
          </div>

          {/* + You entrance */}
          <MotionDiv variants={youVariants} className={clsx("hidden items-center gap-1 md:flex")}>
            <span className="text-xl">+</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-semibold text-black ring-1 ring-black/50"><Mail height={16} width={16} /></span>
          </MotionDiv>
        </div>
        Let&apos;s Connect
      </MotionButton>
    </a>
  )
}

// === VARIANTS ===
