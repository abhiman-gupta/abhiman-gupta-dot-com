// Content for the Professional page. Facts come from Abhiman's internship profile; the wording is a draft he refines.

export const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhiman-gupta/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "GitHub",
    href: "https://github.com/abhiman-gupta",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?hl=en&user=Y-umYyEAAAAJ",
    path: "M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z",
  },
];

export type Role = { role: string; org: string; when: string; line: string };

export const roles: Role[] = [
  {
    role: "Graduate Research Assistant",
    org: "Polarization Lab, University of Arizona",
    when: "2025 – now",
    line: "Building a polarization ray-tracing model of the cornea that reproduces in-vivo Mueller matrix images, and co-designed a GPU-accelerated polarization renderer.",
  },
  {
    role: "Optical Engineering Intern",
    org: "Alcon, Lake Forest, California",
    when: "2025",
    line: "Investigated failures in mid-infrared laser fibers for cataract surgery, aligned sub-250 µm fibers, and built an interferometric protocol for profiling fiber end faces.",
  },
  {
    role: "Biomedical Engineering Intern",
    org: "Microvascular Therapeutics, Tucson, Arizona",
    when: "2024",
    line: "Designed and toleranced parts for a vial pressurization system built for 100,000+ vials a month, and made ultrasound contrast agents in an ISO Class 7 cleanroom.",
  },
];

export type Project = { name: string; tagline: string; image: string; imageAlt: string; live: string; code: string };

export const featured: Project = {
  name: "Pocket Pol",
  tagline: "A physically based polarization renderer that runs entirely in your browser.",
  image: "/projects/pocket-pol.jpg",
  imageAlt: "Pocket Pol render of a Cornell box with red and green walls, with its RGB, R, G and B channel toggle",
  live: "https://pocket-pol.abhimangupta.com",
  code: "https://github.com/abhiman-gupta/pocket-pol",
};

// Skills grouped by area: the only place skills are listed on the Professional page (not under each role).
// Regrouped 2026-12-09 around the fields in his Summer 2027 search (computational imaging, near-eye displays,
// silicon photonics, semiconductor metrology) and named in common job-posting wording. Only skills he has used.
export type SkillArea = { area: string; skills: string[] };

export const skillAreas: SkillArea[] = [
  {
    area: "Optical Design & Simulation",
    skills: ["Polarization ray tracing", "Mueller & Jones calculus", "Physical optics modeling", "AR waveguide modeling", "FRED", "Zemax OpticStudio"],
  },
  {
    area: "Computational Imaging",
    skills: ["Physically based rendering", "GPU computing", "Image processing", "Polarization imaging"],
  },
  {
    area: "Optical Metrology & Test",
    skills: ["Interferometry", "Polarimetry", "Optical alignment", "Beam profiling", "MTF analysis"],
  },
  {
    area: "Fiber Optics & Lasers",
    skills: ["Fiber coupling", "Optical fiber characterization", "Laser systems", "Class 4 laser safety"],
  },
  {
    area: "Programming",
    skills: ["Python", "MATLAB", "C++", "Git", "AI coding agents (Claude Code, Codex)"],
  },
  {
    area: "Mechanical & Manufacturing",
    skills: ["SOLIDWORKS", "GD&T", "Cleanroom manufacturing", "Technical writing"],
  },
];
