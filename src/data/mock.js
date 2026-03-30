// Mock data for the portfolio website
// This data will be replaced with backend API calls later

import profilePic from './profile_pic.jpeg';

export const personalInfo = {
  name: "Lakshya Mittal",
  roles: ["Full Stack Developer", "AI Engineer", "Financial Tech Enthusiast"],
  bio: "Computer Science Engineering student at LNMIT with a passion for building innovative solutions. Creator of KleosAI - an AI-powered financial intelligence platform. Experienced with modern web technologies and AI integration.",
  email: "lakshyamittal583@gmail.com",
  phone: "+91 9461504250",
  location: "Hindaun, Rajasthan, India",
  profileImage: profilePic,
  social: {
    github: "https://github.com/Hashtag-Fr",
    linkedin: "https://www.linkedin.com/in/lakshya-mittal-369120327",
    email: "mailto:lakshyamittal583@gmail.com"
  },
  resumeUrl: "/resume.html"
};

export const skills = [
  {
    id: 1,
    title: "Frontend Development",
    description: "Building responsive, animated, and accessible user interfaces",
    technologies: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 84 },
      { name: "Tailwind CSS", level: 88 },
      { name: "Framer Motion", level: 81 },
      { name: "JavaScript", level: 92 }
    ],
    icon: "code"
  },
  {
    id: 2,
    title: "Backend & API Development",
    description: "Creating scalable APIs and real-time application backends",
    technologies: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "FastAPI", level: 82 },
      { name: "Firebase", level: 84 },
      { name: "Realtime Sync", level: 83 },
      { name: "MongoDB", level: 80 },
      { name: "REST APIs", level: 88 }
    ],
    icon: "blocks"
  },
  {
    id: 3,
    title: "AI & Financial Tech",
    description: "Developing AI-powered products and financial decision tools",
    technologies: [
      { name: "AI Integration", level: 85 },
      { name: "Google Gemini API", level: 82 },
      { name: "LiveKit + OpenAI Voice", level: 78 },
      { name: "Data Analysis", level: 80 },
      { name: "Financial APIs", level: 82 },
      { name: "Python", level: 78 }
    ],
    icon: "brain"
  }
];

export const projects = [
  {
    id: 1,
    title: "Ivy - Private Space for Two",
    description: "A romantic, private, and interactive digital world built for two people, with a passcode lock layer, private chat, reminders, notes, mood tracker, memory timeline, theme toggle, and ambient interactions.",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&h=400&fit=crop",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/Hashtag-Fr/love-space",
    liveUrl: "https://love-space-ruby.vercel.app/"
  },
  {
    id: 2,
    title: "Lxya Blog",
    description: "A modern, SEO-optimized blog built with Hugo and the PaperMod theme, featuring fast load times, search, social sharing, table of contents, and automated deployment via GitHub Actions.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
    tags: ["Hugo", "PaperMod", "GitHub Actions", "SEO"],
    githubUrl: "https://github.com/Hashtag-Fr/ai-with-lxya",
    liveUrl: "https://hashtag-fr.github.io/lxya.github.io/"
  },
  {
    id: 3,
    title: "Elyra Chat",
    description: "A fully customizable AI chat assistant with both text and voice capabilities. Text chat uses Google Gemini, while voice conversations use LiveKit + OpenAI with real-time streaming.",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop",
    tags: ["React", "Node.js", "Python", "Google Gemini", "LiveKit", "OpenAI"],
    githubUrl: "https://github.com/Hashtag-Fr/Elyra",
    liveUrl: "#"
  },
  {
    id: 4,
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
    title: "JPMorgan Chase - Investment Banking Simulation",
    company: "JPMorgan Chase & Co.",
    location: "Remote",
    period: "2024",
    description: "Completed comprehensive job simulation program focused on investment banking operations, financial analysis, and client relationship management. Gained insights into deal structuring and market dynamics."
  },
  {
    id: 2,
    type: "work",
    title: "Goldman Sachs - Operations Job Simulation",
    company: "Goldman Sachs",
    location: "Remote",
    period: "2024",
    description: "Participated in operations-focused simulation covering trade lifecycle, risk management, and operational excellence. Developed understanding of back-office processes and technology infrastructure."
  },
  {
    id: 3,
    type: "work",
    title: "Full Stack Developer",
    company: "Personal Projects",
    location: "India",
    period: "2023 - Present",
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
    period: "2020 - 2024",
    description: "Computer Science and Engineering. Focus on software development, algorithms, data structures, and web technologies. Active involvement in technical projects and skill development."
  }
];


