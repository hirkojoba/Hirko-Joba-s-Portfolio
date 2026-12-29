import clsx from "clsx"
import profilePhoto from "../images/hirko-headshot.jpg"
import { Text, Typography } from "../ui/Elements"
import { AnimatedH2 } from "./ui/AnimatedH2"
import { ImageReveal } from "./ImageReveal"
import { MotionDiv } from "../utils/lazy-ui"

export const AboutSectionV2 = ({ className = "" }: { className?: string }) => {
  return (
    <section id="about-hirko-joba" className={clsx("border-y border-white/10 bg-slate-950/45 backdrop-blur-sm", className)}>
      <div className="inside-container relative z-2">
        <AnimatedH2 className="text-5xl text-white md:text-6xl">
          <span className="text-slate-300">About</span>
          <br />
          Hirko Joba
        </AnimatedH2>
        <div className="flex flex-col-reverse gap-12 md:flex-row md:gap-16">
          <div className="flex [flex:1_0_0px] flex-col gap-6">
            <ImageReveal src={profilePhoto} alt="Hirko Joba Headshot" className="custom-shadow aspect-[4/4.5] ring-1 ring-white/15" />
            <MotionDiv initial={{ opacity: 0, filter: "blur(10px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true, margin: "0px 0px -100px 0px" }}>
              <Text as="h2" size="lg" className="text-xl font-semibold text-white">Hirko Joba</Text>
              <p className="text-base text-slate-200">Full Stack Software Engineer · Winnipeg, MB, Canada</p>
            </MotionDiv>
          </div>
          <Typography as="article" size="lg" className="[flex:1.5_0_0px] space-y-7 text-lg leading-relaxed !text-slate-100 md:text-xl">
            <p className="text-slate-100">
              I&apos;m a Full-Stack Software Engineer based in Canada and completed my studies in Software Engineering with a 4.0 GPA and Honours. I enjoy turning complicated ideas into software that feels simple and reliable for the people using it, and I care about building technology that genuinely helps people in their everyday lives. I like working across the full stack, from clean user interfaces to the backend systems and AI features behind them, and I enjoy seeing a project all the way through from the first idea to deployment.
            </p>
            <p className="text-slate-100">
              I approach problems carefully and like to understand what&apos;s actually happening before I start fixing things, whether that means reading logs, checking the database, or reproducing an issue myself. I use AI tools such as Claude Code to move faster, but I review everything closely and make sure I understand the code I&apos;m shipping. What matters most to me is building software that works well, is easy for people to use, and holds up after it launches.
            </p>
            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">Core Focus</div>
                <div className="mt-1 text-base font-medium text-white">Full-Stack &amp; AI</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">Education</div>
                <div className="mt-1 text-base font-medium text-white">4.0 GPA Software Engineering Graduate</div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">Availability</div>
                <div className="mt-1 text-base font-medium text-white">Remote &amp; Relocation</div>
              </div>
            </div>
          </Typography>
        </div>
      </div>
    </section>
  )
}