import { Link } from "../../utils/Link"
import { MobileMenuButton } from "./MobileMenuButton"
import { MobileMenu } from "./MobileMenu"
import { SITE_SLUGS } from "@/config/siteConfig"

const navItems = [
  { name: "Projects", href: SITE_SLUGS.projects },
  { name: "About", href: SITE_SLUGS.about },
]

export const TopBarV2: React.FC = () => {
  return (
    <nav className="font-switzer fixed top-1 left-1/2 z-50 flex w-fit -translate-x-1/2 justify-center text-base text-slate-100 sm:top-2.5 md:top-5 md:text-sm">
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-950/75 shadow-lg shadow-black/40 backdrop-blur-md">
        <div className="relative flex flex-col">
          <div className="flex items-center gap-4 px-4 py-3 md:gap-8 md:py-2.5">
            <Link href="/" className="flex items-center gap-2 font-medium text-nowrap text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-indigo-500 text-xs font-semibold text-white shadow-md">HJ</span>
              Hirko Joba
            </Link>
            <ul className="md:scrolled-up:opacity-0 md:scrolled-up:max-w-0 md:scrolled-down:opacity-100 md:scrolled-down:max-w-96 hidden items-center gap-4 font-medium transition-all duration-300 ease-in-out md:flex">
              {navItems.map((item) => (
                <li key={item.name} className="flex">
                  <Link prefetch={false} href={item.href} className="bubble-hover p-1 px-2 text-slate-200 hover:text-white">{item.name}</Link>
                </li>
              ))}
              <li className="flex">
                <Link href="/#contact" className="bubble-hover hidden rounded-full border border-white/20 bg-white/10 px-3 py-1 font-medium text-white shadow-md duration-300 hover:translate-y-0.5 hover:bg-indigo-500 md:inline-block">
                  Contact
                </Link>
              </li>
            </ul>
            <MobileMenuButton />
          </div>
          <MobileMenu navItems={navItems} />
        </div>
      </div>
    </nav>
  )
}