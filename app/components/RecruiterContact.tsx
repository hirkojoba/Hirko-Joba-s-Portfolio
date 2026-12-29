import Image from "next/image"
import { H3, Text } from "@/app/ui/Elements"
import { MotionDiv } from "@/app/utils/lazy-ui"
import { Icon } from "./Icon"
import profilePhoto from "@/app/images/hirko-headshot.jpg"
import { SITE_NAP } from "@/config/siteConfig"
import { Mail } from "@react-zero-ui/icon-sprite"
import { BlackButtonLink } from "./ui/BlackButtonLink"
import { WhiteButtonLink } from "./ui/WhiteButtonLink"

export const RecruiterContact: React.FC = () => {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-white/10 bg-transparent">
      <div className="inside-container-small">
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 14 }}
          viewport={{ once: true, amount: 0.5 }}
          className="relative z-1 mx-auto flex w-full max-w-3xl flex-col items-center gap-8 rounded-3xl border border-white/15 bg-slate-950/75 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur-md max-lg:text-center sm:p-12"
        >
          <div className="flex w-fit items-center gap-3.5 p-2 max-lg:justify-center">
            <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-cyan-400/60">
              <Image src={profilePhoto} alt="Hirko Joba" fill sizes="80px" className="object-cover" />
            </div>
            <div className="flex flex-col items-start text-base whitespace-nowrap">
              <h2 className="font-semibold text-white">Hirko Joba</h2>
              <p className="text-sm text-slate-400">Full Stack Software Engineer</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 max-lg:items-center">
            <H3 className="font-display text-center text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s Connect!
            </H3>
            <Text className="max-w-2xl text-center text-base leading-relaxed text-balance text-slate-200 sm:text-lg">
              I&apos;m currently open to new opportunities and would love to hear from you. Whether you have a question about my work or want to discuss a potential role, feel free to reach out!
            </Text>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 max-lg:justify-center">
            <BlackButtonLink href={"mailto:" + SITE_NAP.email}>
              <Mail height={20} width={20} className="h-[20px] w-[20px] text-white" />
              Email me
            </BlackButtonLink>
            <WhiteButtonLink href={SITE_NAP.profiles.linkedIn}>
              <Icon name="linkedin" height={20} width={20} className="h-[20px] w-[20px]" />
              LinkedIn
            </WhiteButtonLink>
            <WhiteButtonLink href={SITE_NAP.profiles.github}>
              <Icon name="github" height={20} width={20} className="h-[20px] w-[20px]" />
              GitHub
            </WhiteButtonLink>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}