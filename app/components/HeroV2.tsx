import { HeroScrollClick } from "./HeroScrollClick"
import { ActivityDot } from "./ui/ActivityDot"
import { AnimatedElement } from "./ui/AnimatedElement"
import { CallToActionButton } from "./ui/CallToActionButton"

export const HeroV2 = () => {
  return (
    <section className="w-full pt-28 sm:pt-32 md:pt-36">
      <div className="inside relative flex [flex:1.5_0_0px] px-5.5 pb-14 md:px-11 md:pb-24">
        <div className="flex max-w-2xl flex-col gap-7 md:min-w-md">
          <AnimatedElement
            element="span"
            delay={0.4}
            className="z-2 inline-flex items-center gap-2.5 self-start rounded-full border border-cyan-400/30 bg-slate-950/70 px-4 py-2 text-sm font-medium text-cyan-100 shadow-lg backdrop-blur-md"
          >
            <ActivityDot />
            Winnipeg, MB, Canada
          </AnimatedElement>

          <h1 className="font-title relative z-5 text-6xl leading-[1.08] font-normal tracking-normal text-white sm:text-8xl lg:text-9xl">
            <AnimatedElement element="span" offsetPx={20} fadeDirection="left" className="inline-block">
              Hirko<span className="inline-block w-3 sm:w-5" />Joba&apos;s
            </AnimatedElement>{" "}
            <br />
            <AnimatedElement element="span" delay={0.3} offsetPx={20} fadeDirection="left" className="inline-block bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text pr-3 pb-1 text-transparent">
              Portfolio
            </AnimatedElement>
          </h1>

          <AnimatedElement element="p" delay={0.5} className="max-w-xl text-base leading-relaxed tracking-tight text-slate-200 md:text-xl">
            <strong className="font-semibold text-white">Full Stack Software Engineer</strong> building practical web, mobile, and AI-integrated applications from architecture to production.
          </AnimatedElement>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <CallToActionButton />
          </div>

          <AnimatedElement element="div" delay={0.7} className="mt-2 grid max-w-lg grid-cols-3 gap-3">
            <div className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 backdrop-blur-md">
              <div className="font-display text-xl font-bold text-cyan-300 md:text-2xl">4.0 GPA</div>
              <div className="text-xs text-slate-400">Software Engineering</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 backdrop-blur-md">
              <div className="font-display text-xl font-bold text-sky-300 md:text-2xl">4+ Apps</div>
              <div className="text-xs text-slate-400">Web, Mobile & AI</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 backdrop-blur-md">
              <div className="font-display text-xl font-bold text-indigo-300 md:text-2xl">Open</div>
              <div className="text-xs text-slate-400">Remote & Relocation</div>
            </div>
          </AnimatedElement>
        </div>
        <span data-stack-target-id className="xs:ml-[8%] [flex:1_0_0px] xs:mt-20 mt-24 ml-[4%] h-1 w-2 sm:mt-11 xl:ml-[14%]" />
        <HeroScrollClick />
      </div>
    </section>
  )
}