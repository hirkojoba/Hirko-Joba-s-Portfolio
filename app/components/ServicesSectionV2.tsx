import clsx from "clsx"
import { AnimatedH2 } from "./ui/AnimatedH2"
import type { Variants } from "motion"
import { MotionDiv, MotionUl, MotionLi } from "../utils/lazy-ui"

const categories = [
  {
    title: "Languages & Markup",
    accent: "hover:border-indigo-400 hover:bg-indigo-500/20 hover:text-indigo-200",
    items: ["TypeScript", "JavaScript", "Python", "Ruby", "C#", "SQL", "HTML5", "CSS3", "XAML"],
  },
  {
    title: "Frameworks & Libraries",
    accent: "hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-200",
    items: ["React", "Next.js", "Node.js", "Ruby on Rails", ".NET MAUI", "MVVM", "Tailwind CSS", "Chart.js", "Plotly", "ASP.NET"],
  },
  {
    title: "AI & Machine Learning",
    accent: "hover:border-purple-400 hover:bg-purple-500/20 hover:text-purple-200",
    items: ["OpenAI API", "Claude Code", "scikit-learn", "pandas", "NumPy", "Forecasting", "Feature Engineering", "Model Evaluation"],
  },
  {
    title: "Databases",
    accent: "hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-200",
    items: ["PostgreSQL", "SQLite", "Prisma ORM", "ActiveRecord", "Entity Framework Core"],
  },
  {
    title: "Cloud & DevOps",
    accent: "hover:border-sky-400 hover:bg-sky-500/20 hover:text-sky-200",
    items: ["Azure App Service", "Azure SQL Database", "Railway", "Docker", "GitHub Actions"],
  },
  {
    title: "Tools",
    accent: "hover:border-amber-400 hover:bg-amber-500/20 hover:text-amber-200",
    items: ["Git / GitHub", "Streamlit", "Power BI", "yfinance", "REST APIs"],
  },
]

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
}

export const ServicesSectionV2: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <section id="technologies" className={clsx("inside-container relative z-2 bg-transparent", className)}>
      <div className="flex w-full flex-col gap-12">
        <AnimatedH2 className="text-5xl text-white md:text-6xl">
          Engineering <br />
          <span className="text-slate-400">Toolkit</span>
        </AnimatedH2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <MotionDiv
              key={cat.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-white/10 bg-slate-950/55 p-7 backdrop-blur-md transition-colors hover:border-white/20"
            >
              <h3 className="mb-5 text-sm font-semibold tracking-wider text-slate-400 uppercase">{cat.title}</h3>
              <MotionUl
                className="flex flex-wrap gap-2"
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {cat.items.map((tech) => (
                  <MotionLi key={tech} variants={item}>
                    <span
                      className={clsx(
                        "inline-flex cursor-default items-center rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
                        cat.accent
                      )}
                    >
                      {tech}
                    </span>
                  </MotionLi>
                ))}
              </MotionUl>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  )
}