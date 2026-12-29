export const DOMAIN_URL = "https://hirko-joba-s-portfolio-production.up.railway.app"

export const SITE_CONFIG = {
  title: "Hirko Joba | Full Stack Software Engineer",
  description: "Portfolio of Hirko Joba, a Full Stack Software Engineer based in Winnipeg, MB, Canada building practical web, mobile, and AI-integrated applications.",
  url: DOMAIN_URL,
  siteName: "Hirko Joba",
  keywords: ["Hirko Joba", "Full Stack Software Engineer", "Next.js", "React", "TypeScript", "Python", "Winnipeg"],
  ogImage: "/opengraph-image.jpg",
  logo: "/favicon.ico",
} as const

export const SITE_NAP = {
  name: "Hirko Joba",
  googleBusinessType: "Person" as const,
  contact: "Hirko Joba",
  contactTitle: "Full Stack Software Engineer",
  email: "hirkojoba7@gmail.com",
  phone: "",
  formattedPhone: "",
  addressLink: "",
  street: "",
  city: "Winnipeg",
  state: "MB",
  zipCode: "",
  openingHours: [] as const,
  googleReviewLink: "",
  profiles: {
    linkedIn: "https://www.linkedin.com/in/hirko-joba/",
    github: "https://github.com/hirkojoba",
    facebook: "https://github.com/hirkojoba",
    x: "https://www.linkedin.com/in/hirko-joba/",
    yelp: "",
    pinterest: "",
    gbp: "",
  } as const,
  logo: "/favicon.ico",
  favicon: "/favicon.ico",
  images: [] as const,
} as const

export const SITE_SLUGS = {
  home: "/",
  projects: "/#projects-grid",
  contact: "/#contact",
  about: "/#about-hirko-joba",
  projectLinks: {
    iao: "https://github.com/hirkojoba/MedsConnect",
    automedics: "https://pricevision-production.up.railway.app/",
    bespoke: "https://journi-a8dsesf9h7efamfx.canadacentral-01.azurewebsites.net/",
  },
} as const

export const externalLinks = {
  fintrack: "https://fintrack-production-998b.up.railway.app/",
  journi: "https://journi-a8dsesf9h7efamfx.canadacentral-01.azurewebsites.net/",
  pricevision: "https://pricevision-production.up.railway.app/",
  medsconnect: "https://github.com/hirkojoba/MedsConnect",
  vetsChoice: "https://fintrack-production-998b.up.railway.app/",
  zeroIconSprite: "https://github.com/hirkojoba",
  zeroCore: "https://github.com/hirkojoba",
  entitled: "https://github.com/hirkojoba",
} as const

export const ALL_PAGES: string[] = ["/"]