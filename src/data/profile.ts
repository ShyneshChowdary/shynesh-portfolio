// Edit only this file to update the site.
const email = "raparlashynesh75@gmail.com";

export const profile = {
  name: "Shynesh Raparla",
  title: "QA Engineer | QA Automation",
  tagline: "I build quality software.",
  hero: {
    intro: "Hi, my name is",
    title: "QA Engineer | QA Automation",
    description:
      "QA Engineer at Wysera since May 2026, focused on test automation with Playwright, Python, and TypeScript. Passionate about software quality and seamless digital experiences.",
    contactLabel: "Get In Touch",
    contactHref: "#contact",
  },
  navigation: {
    logoAlt: "Shynesh Raparla",
    menuLabel: "Toggle menu",
    themeToggleLabel: "Toggle theme",
    links: [
      { label: "About", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Education", href: "#education" },
      { label: "Certifications", href: "#certifications" },
      { label: "Resume", href: "#resume" },
      { label: "Contact", href: "#contact" },
    ],
  },
  sections: {
    about: { number: "01.", title: "About Me" },
    experience: { number: "02.", title: "Experience" },
    skills: { number: "03.", title: "Skills" },
    projects: { number: "04.", title: "Projects" },
    education: { number: "05.", title: "Education" },
    certifications: { number: "06.", title: "Certifications" },
    resume: { number: "07.", title: "Resume" },
    contact: { number: "08.", eyebrow: "What's Next?", title: "Get In Touch" },
  },
  about: [
    "I work as a QA Engineer at Wysera, focusing on Playwright test automation with Python and TypeScript.",
    "I have worked in quality assurance since joining Wysera in May 2026, helping deliver reliable software and seamless digital experiences.",
  ],
  experience: [
    {
      company: "Wysera",
      role: "QA Engineer",
      dates: "May 2026 – Present",
    },
    {
      company: "Connexr Solutions Pvt. Ltd.",
      role: "Quality Assurance Analyst",
      dates: "Jan 2026 – Apr 2026",
    },
  ],
  skills: [
    "QA Automation",
    "Playwright",
    "API Testing",
  ],
  projects: [
    {
      category: "Current Project",
      title: "OpsWyse / Wysera platform",
      description: "QA automation and testing for the Wysera platform.",
      tags: ["Playwright", "Python", "TypeScript", "AI Agents"],
      url: "https://wysera.ai/",
      linkLabel: "Visit Wysera",
    },
    {
      category: "Final Year Project",
      title: "Automated Animal Detection System",
      description:
        "A real-time animal detection system using YOLOv8 across 10 animal classes, achieving 95% precision and a 93% F1-score.",
      tags: ["Computer Vision", "YOLOv8", "Real-time Detection"],
    },
    {
      category: "Full Stack Project",
      title: "Cars Info",
      description:
        "An HTML, CSS, and JavaScript app for exploring car models, fuel types, transmission options, and prices.",
      tags: ["HTML", "CSS", "JavaScript"],
    },
  ],
  education: [
    {
      qualification: "B.Tech in Computer Science and Engineering",
      institution: "Lakireddy Bali Reddy College of Engineering",
      dates: "Nov 2021 – Apr 2026",
    },
  ],
  certifications: [
    {
      title: "Artificial Intelligence Internship",
      organization: "AIMER Society",
      collaboration: "Andhra Pradesh State Council of Higher Education",
      dates: "July 18, 2024",
      details: "120 hours over 8 weeks",
    },
    {
      title: "Machine Learning Internship",
      organization: "SkillDzire",
      collaboration: "Andhra Pradesh State Council of Higher Education",
      dates: "December 16, 2024 – April 12, 2025",
    },
  ],
  resume: {
    url: "/Shynesh_Resume.pdf",
    downloadLabel: "Download Resume",
    description: "Explore my experience, projects, and technical background.",
  },
  contact: {
    email,
    mailto: `mailto:${email}`,
    emailLabel: email,
    copyLabel: "Copy Email",
    copiedLabel: "Copied!",
    copyAriaLabel: "Copy email address",
    copyPrompt: "Copy this email address:",
    mailtoLabel: "Get In Touch",
    linkedin: "https://www.linkedin.com/in/shyneshraparla/",
    linkedinLabel: "LinkedIn",
    linkedinAriaLabel: "Open LinkedIn profile",
    github: "https://github.com/ShyneshChowdary",
    githubLabel: "GitHub",
    githubAriaLabel: "Open GitHub profile",
    description: "I'm open to new opportunities and interesting conversations.",
    copySuccessDurationMs: 2000,
  },
  footer: {
    copyrightPrefix: "©",
  },
  seo: {
    title: "Shynesh Raparla — QA Engineer | QA Automation",
    description:
      "Shynesh Raparla is a QA Engineer at Wysera, focused on test automation and software quality. Explore experience, projects, skills, education, certifications, and resume.",
    author: "Shynesh Raparla",
    openGraphType: "website",
    twitterCard: "summary_large_image",
    robots: "index, follow",
  },
} as const;