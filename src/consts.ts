// SPDX-License-Identifier: AGPL-3.0-or-later
// SPDX-FileCopyrightText: 2024-2026 William Faircloth and astro-nano contributors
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
