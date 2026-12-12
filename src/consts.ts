import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "willuhmjs",
  GOVNAME: "William Faircloth",
  EMAIL: "will@willuhmjs.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "William is a cybersecurity student and systems administrator at Old Dominion University.",
};

// Single source of truth for the home-page intro, shared by the pretty and
// plain builds so they can never drift apart.
export const INTRO = "I'm a cybersecurity student at Old Dominion University and a systems administrator for its Computer Science department, where I run Linux, Windows, and Kubernetes infrastructure for 100+ servers and 2,000+ users. I learn through hands-on projects, from AI-driven 3D printing to my own home lab.";

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const RESUME: Metadata = {
  TITLE: "Resume",
  DESCRIPTION: "My work, education, and projects in systems administration and cybersecurity.",
};

export const SKILLS = [
  { LABEL: "Certifications", ITEMS: "CompTIA Security+, GIAC Foundational Cybersecurity Technologies, Microsoft Office Specialist" },
  { LABEL: "Systems", ITEMS: "Linux, Windows Server, Active Directory, PowerShell, Bash" },
  { LABEL: "Infrastructure & DevOps", ITEMS: "Ansible, Kubernetes, Harvester, Longhorn, GitOps (Fleet, Flux), GitLab CI/CD, Docker, Proxmox, DNS, GPU Clusters" },
  { LABEL: "Development", ITEMS: "TypeScript, SvelteKit, Rust, Python, JavaScript, Web Development, Git/GitHub" },
  { LABEL: "Languages", ITEMS: "English, German" },
];

export const CONTACT: Metadata = {
  TITLE: "Contact",
  DESCRIPTION: "Get in touch with me!",
};

export const SOCIALS: Socials = [
  {
    NAME: "github",
    HREF: "https://github.com/willuhmjs",
  },
  {
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/williamfaircloth",
  },
  {
    NAME: "email",
    HREF: "mailto:will@willuhmjs.com"
  }
];
