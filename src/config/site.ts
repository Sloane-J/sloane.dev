export const siteConfig = {
  name: "Samuel Dorkey",
  title: "Samuel Dorkey — Freelance Software Developer",
  description:
    "Helping creative brands and studios gain an unfair advantage with story-driven and results-focused websites. Based in Ghana. Working globally.",
  url: "https://samuel-dorkey.vercel.app/",
  ogImage: "https://samuel-dorkey.vercel.app/og.jpg",
  links: {
    twitter: "https://twitter.com/sloanejnr",
    github: "https://github.com/Sloane-J",
    linkedin: "https://www.linkedin.com/in/samueldorkey9a88901bb",
  },
  creator: {
    name: "Samuel Dorkey",
    role: "Software Developer",
    location: "Ghana",
    availability: "Open to opportunities",
    email: "samueldorkeyjr@gmail.com",
  },
  metadata: {
    keywords: [
      "Software Developer",
      "Web Developer",
      "React",
      "TypeScript",
      "PHP",
      "Laravel",
      "Astro",
      "Samuel Dorkey",
      "Sloane Jnr",
      "Ghana",
      "Freelance",
    ],
    themeColor: "#121212",
  },
  navigation: {
    main: [
      { name: "Home", href: "#home" },
      { name: "About", href: "#about" },
      { name: "Services", href: "#services" },
      { name: "Projects", href: "#projects" },
      { name: "Testimonials", href: "#testimonials" },
      { name: "Contact", href: "#contact" },
    ],
    social: [
      {
        name: "GitHub",
        href: "https://github.com/Sloane-J",
        icon: "Github",
      },
      {
        name: "Twitter",
        href: "https://twitter.com/sloanejnr",
        icon: "Twitter",
      },
      {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/samueldorkey9a88901bb",
        icon: "Linkedin",
      },
    ],
  },
  theme: {
    colors: {
      primary: {
        background: "#121212",
        foreground: "#FFFFFF",
      },
      secondary: {
        background: "#1A1A1A",
        foreground: "#E5E5E5",
      },
      accent: {
        default: "#FFD700",
        hover: "#FFC700",
      },
      muted: {
        background: "#2A2A2A",
        foreground: "#A3A3A3",
      },
    },
    fonts: {
      heading: "'Playfair Display', serif",
      body: "'Manrope', sans-serif",
      mono: "'JetBrains Mono', monospace",
    },
    spacing: {
      container: {
        default: "max-w-7xl",
        sm: "max-w-5xl",
        lg: "max-w-8xl",
      },
      section: {
        sm: "py-12",
        default: "py-20",
        lg: "py-32",
      },
    },
    animation: {
      duration: {
        fast: 0.2,
        default: 0.3,
        slow: 0.5,
      },
      timing: "cubic-bezier(0.4, 0, 0.2, 1)",
    },
  },
  features: {
    darkMode: true,
    analytics: true,
    searchEnabled: false,
    newsletterEnabled: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;
