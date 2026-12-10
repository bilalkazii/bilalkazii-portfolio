export const siteConfig = {
  name: "Bilal Kazi",
  firstName: "Bilal",
  lastName: "Kazi",
  role: "Engineer | Technology Builder | Problem Solver",
  shortRole: "Technology Builder",
  tagline: "Building Technology That Creates Real Impact.",
  intro:
    "I turn ideas into products, intelligent systems, scalable infrastructure and real-world solutions across software, AI, cloud, motorsport and security.",
  bio: "I turn ideas into working products, intelligent systems and scalable infrastructure.",
  github: "https://github.com/bilalkazii",
  githubHandle: "bilalkazii",
  linkedin: "https://www.linkedin.com/in/bilalkazii/",
  linkedinHandle: "bilalkazii",
  professionalHeadline:
    "Technology Builder | Software Engineer | AI | Cloud | Cybersecurity",
} as const;

export const socialLinks = [
  {
    label: "GitHub",
    href: siteConfig.github,
    handle: `@${siteConfig.githubHandle}`,
    description: "Repositories and open-source work",
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    handle: siteConfig.linkedinHandle,
    description: "Professional profile and connections",
  },
] as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Journey", href: "#journey" },
  { label: "About", href: "#about" },
  { label: "Domains", href: "#domains" },
  { label: "Projects", href: "#projects" },
  { label: "Open Source", href: "#open-source" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerLinks = navLinks.filter((link) => link.href !== "#home");
