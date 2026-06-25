// Mock data for the portfolio website
// This data will be replaced with backend API calls later

export const personalInfo = {
  name: "Lakshya Mittal",
  roles: ["Full-Stack Developer", "LFX'26 Mentee @ Magma Core", "GSSoC'26 Contributor"],
  bio: "Full-Stack Developer & AI/Cloud enthusiast at LNMIIT Jaipur. LFX 2026 Mentee at Magma Core (Linux Foundation) working on cloud-native telecom infrastructure. GSSoC '26 Contributor and Full-Stack Developer Intern at AZCURE Technologies. Building production-grade AI & Web products.",
  email: "lakshyamittal583@gmail.com",
  phone: "+91 9461504250",
  location: "Jaipur, Rajasthan, India",
  profileImage: process.env.PUBLIC_URL + "/profile_pic.jpeg",
  social: {
    github: "https://github.com/Hashtag-Fr",
    linkedin: "https://www.linkedin.com/in/lakshya-mittal-369120327/",
    email: "mailto:lakshyamittal583@gmail.com"
  },
  resumeUrl: "/resume.pdf"
};

export const skills = [
  {
    id: 1,
    title: "Frontend Development",
    description: "Building responsive, animated, and high-performance user interfaces",
    technologies: [
      { name: "React 19", level: 90 },
      { name: "Next.js 16", level: 88 },
      { name: "TypeScript", level: 84 },
      { name: "Tailwind CSS v4", level: 88 },
      { name: "HTML5/CSS3", level: 90 },
      { name: "JavaScript", level: 92 }
    ],
    icon: "code"
  },
  {
    id: 2,
    title: "Backend & Databases",
    description: "Creating scalable APIs, real-time application backends, and robust database layers",
    technologies: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "PostgreSQL", level: 82 },
      { name: "Amazon Aurora", level: 78 },
      { name: "Firebase", level: 84 },
      { name: "MongoDB", level: 80 },
      { name: "REST APIs", level: 88 }
    ],
    icon: "blocks"
  },
  {
    id: 3,
    title: "AI, Cloud & DevOps",
    description: "Developing AI-powered systems and managing cloud-native containerized infrastructure",
    technologies: [
      { name: "NVIDIA NIM", level: 76 },
      { name: "AI Integration", level: 85 },
      { name: "Kubernetes", level: 72 },
      { name: "Docker", level: 74 },
      { name: "AWS", level: 75 },
      { name: "Stripe Escrow", level: 76 },
      { name: "Python", level: 78 }
    ],
    icon: "brain"
  }
];

export const projects = [
  {
    id: 1,
    title: "Bridgr",
    description: "AI-powered freelance marketplace connecting startups with verified early-career developers using transparent skill matching, AI-assisted project planning, NVIDIA NIM, Stripe escrow payments, and Amazon Aurora PostgreSQL.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop",
    tags: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "NVIDIA NIM", "Stripe", "AWS"],
    githubUrl: "https://github.com/Hashtag-Fr/bridgr-marketplace",
    liveUrl: "https://bridgr-marketplace.vercel.app/"
  },
  {
    id: 2,
    title: "KleosAI",
    description: "An intelligent financial companion for smarter student spending with a Smart Purchase Validator, goal tracking, transaction visualization, behavioral insights, and quick onboarding via transaction JSON upload.",
    image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600&h=400&fit=crop",
    tags: ["Next.js", "React", "Node.js", "Firebase", "FinTech", "AI"],
    githubUrl: "https://github.com/Hashtag-Fr/Kleos-AI",
    liveUrl: "https://kleosai-delta.vercel.app/"
  }
];

export const experience = [
  {
    id: 1,
    type: "work",
    title: "Full-Stack Developer Intern",
    company: "AZCURE Technologies",
    location: "Remote, India",
    period: "2026 - Present",
    description: "Building production-grade features using Next.js, React, TypeScript, and Firebase. Implementing authentication flows, REST APIs, and full-stack modules shipped to real users."
  },
  {
    id: 2,
    type: "work",
    title: "LFX 2026 Mentee",
    company: "Magma Core — Linux Foundation",
    location: "Remote",
    period: "2026",
    description: "Selected for the Linux Foundation Mentorship (LFX) program contributing to cloud-native telecom infrastructure. Working with Kubernetes, Docker, and networking layers; contributing documentation, debugging, and open-source collaboration."
  },
  {
    id: 3,
    type: "work",
    title: "Open Source Contributor",
    company: "GirlScript Summer of Code 2026",
    location: "Remote",
    period: "2026",
    description: "Contributing bug fixes, documentation improvements, and feature development across open-source repositories. Participating in code reviews and collaborating with the GSSoC community."
  },
  {
    id: 4,
    type: "work",
    title: "Full Stack Developer",
    company: "Personal Projects",
    location: "India",
    period: "2025 - Present",
    description: "Building innovative web applications including KleosAI - an AI-powered financial intelligence platform. Specializing in React, Next.js, and modern web technologies with focus on user experience and AI integration."
  }
];

export const education = [
  {
    id: 1,
    type: "education",
    degree: "Bachelor of Technology - BTech",
    institution: "The LNM Institute of Information Technology",
    location: "Jaipur, Rajasthan, India",
    period: "2024 - 2028",
    description: "Computer Science and Engineering. Focus on software development, algorithms, data structures, and web technologies. Active involvement in technical projects and skill development."
  }
];

export const achievements = [
  { id: 1, title: "LFX 2026 Mentee", org: "Linux Foundation", year: "2026" },
  { id: 2, title: "GSSoC 2026 Contributor", org: "GirlScript Summer of Code", year: "2026" },
  { id: 3, title: "OCI AI Foundations Associate", org: "Oracle Cloud Infrastructure", year: "2025" },
  { id: 4, title: "OCI 2025 AI Foundations Associate", org: "Oracle Cloud Infrastructure", year: "2025" },
  { id: 5, title: "Software Engineering Job Simulation", org: "JPMorgan Chase", year: "2025" },
  { id: 6, title: "Investment Banking Job Simulation", org: "JPMorgan Chase", year: "2025" },
  { id: 7, title: "Operations Job Simulation", org: "Goldman Sachs", year: "2025" }
];


