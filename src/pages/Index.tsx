import { useState, useRef } from "react";
import {
  Github,
  Mail,
  Linkedin,
  Instagram,
  FileText,
  Code2,
  Blocks,
  BrainCircuit,
  Cloud,
  Server,
  Network,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import HomeAnimation from "../components/ui/homeanimation";
import { Button } from "../components/ui/movingborder";
import ThemeToggle from "../components/ui/theme-toggle";
import { motion } from "framer-motion";

const Index = () => {
  const [activeExperience, setActiveExperience] = useState("company1");
  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
  };

  const scrollToSection = (sectionId: keyof typeof sectionRefs) => {
    sectionRefs[sectionId]?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems: { id: keyof typeof sectionRefs; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
  ];

  // Shown in About me — a short view of the day-to-day stack.
  const featuredTech = [
    "Python",
    "Java",
    "TypeScript",
    "JavaScript",
    "Go",
    "C/C++",
    "SQL",
    "React",
    "Node.js",
    "FastAPI",
    "AWS",
    "Docker",
  ];

  // Full technical skills, grouped the way they are grouped on the resume.
  const skillGroups: { title: string; icon: LucideIcon; skills: string[] }[] = [
    {
      title: "Languages",
      icon: Code2,
      skills: ["Python", "Java", "JavaScript", "TypeScript", "C/C++", "Go", "SQL", "HTML", "CSS", "JSON"],
    },
    {
      title: "Frameworks & Libraries",
      icon: Blocks,
      skills: ["React", "Node.js", "Express", "JUnit", "NumPy"],
    },
    {
      title: "AI / ML",
      icon: BrainCircuit,
      skills: ["LangChain", "LangGraph", "RAG", "PyTorch", "TensorFlow", "Hugging Face", "OpenAI APIs"],
    },
    {
      title: "AWS & DevOps",
      icon: Cloud,
      skills: ["EC2", "S3", "Lambda", "RDS", "Docker", "Kubernetes", "CI/CD", "Observability", "Telemetry"],
    },
    {
      title: "Backend & Systems",
      icon: Server,
      skills: ["Spring Boot", "FastAPI", "REST APIs", "Microservices", "API Design", "Caching"],
    },
    {
      title: "Cloud & Architecture",
      icon: Network,
      skills: ["AWS", "Cloud Architecture", "Scalable Systems", "Distributed Systems", "Fault-Tolerant Design"],
    },
    {
      title: "Core",
      icon: Wrench,
      skills: ["Data Pipelines", "Automation", "Workflows", "Data Analytics", "Visualization", "Debugging", "Troubleshooting"],
    },
  ];

  const experiences = {
    company1: {
      role: "Software Engineer Intern",
      company: "Airstitch",
      period: "JAN 2026 - MAR 2026 · REMOTE (SF BAY AREA)",
      highlights: [
        "Built OAuth 2.0 authentication and authorization flows connecting LLM agents to external apps via Composio and MCP.",
        "Shipped UI and reviewed pull requests at an AI startup (acquired); debugged auth and REST API edge cases across frontend and backend services, resolving production issues for 300+ users the same day."
      ]
    },
    company2: {
      role: "Software Engineer Intern",
      company: "Rise Consultancy Edu",
      period: "MAY 2025 - JAN 2026 · REMOTE",
      highlights: [
        "Developed and deployed responsive web applications in React.js, JavaScript, HTML, and CSS, partnering with design and backend engineers to scope and ship sprint-based feature releases.",
        "Cut page load times by 30% by profiling application logs and system metrics to isolate bottlenecks, then optimized frontend render paths and backend request handling.",
        "Delivered a complete web module end to end, from scoping through deployment, and authored the API contracts and architecture documentation the team used to extend it.",
        "Integrated and maintained REST API connections across services using Git branching and pull request workflows, sustaining 99%+ uptime throughout the engagement.",
        "Analyzed large SQL and Excel datasets to inform data infrastructure decisions and surface usage patterns that guided feature prioritization."
      ]
    },
    company3: {
      role: "IT Services Support Analyst",
      company: "George Mason University",
      period: "APR 2023 - DEC 2024 · FAIRFAX, VA",
      highlights: [
        "Resolved 96% of technical issues on first contact for staff, faculty, and students across hardware, software, and network problems.",
        "Logged and triaged tickets from phone, chat, and in-person channels, escalating complex cases to keep resolution times low.",
        "Data Analysis for Operational Decisions - Analyzed 5,000+ rows of Vonage call data over three months, cleaning non-standard date/time fields to surface evening and weekend volume trends."
      ]
    }
  };

  const projects: {
    title: string;
    year: string;
    description: string;
    technologies: string;
    github?: string;
    demo?: string;
  }[] = [
    {
      title: "Hourglass",
      year: "2026",
      description: "A deterministic simulation testing framework in Python with zero runtime dependencies, using a custom coroutine scheduler, virtual clock, and seeded fault injection to make concurrency bugs in distributed systems reproducible from a single integer seed. Its linearizability checker (Wing-Gong search with state memoization and per-key decomposition) validated 200,000 operations with zero false positives, and surfaced two data-loss defects in a quorum-replicated key-value store — cutting violations from 372 of 2,000 randomized runs to zero.",
      technologies: "Python, Coroutines, Distributed Systems, Linearizability, Fault Injection, GitHub Actions",
      github: "https://github.com/neha-s1/hourglass",
    },
    {
      title: "Collaborative Note-Taking & Task Management App",
      year: "2025",
      description: "A real-time collaboration tool in the spirit of Notion and Trello, built with Node.js, Socket.io, and React. Integrates the Google Drive API for file storage and Redis for caching live updates, with offline-first capability backed by IndexedDB.",
      technologies: "Node.js, Socket.io, React, Google Drive API, Redis, IndexedDB",
    }
  ];

  return (
    <div className="min-h-screen bg-page text-ink transition-colors duration-300">
      {/* Header - Sticky Navigation */}
      <header className="fixed top-0 w-full bg-page z-50 py-4 px-6 md:px-16 transition-colors duration-300">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-xl font-bold mr-8">Neha</h1>
            <nav className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-ink/70 hover:text-brand transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="/Neha-Sharma-Resume.pdf"
              download="Neha-Sharma-Resume.pdf"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 border border-brand text-brand text-sm rounded hover:bg-brand/10 transition-colors"
            >
              <FileText size={16} />
              <span className="hidden sm:inline">Resume</span>
            </a>
            <a href="mailto:neha.sharma.ns1@outlook.com" className="text-ink/70 hover:text-brand transition-colors">
              <Mail size={20} />
            </a>
            <a href="https://github.com/neha-s1" target="_blank" rel="noopener noreferrer" className="text-ink/70 hover:text-brand transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/neha-cs" target="_blank" rel="noopener noreferrer" className="text-ink/70 hover:text-brand transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/neha._.z/" target="_blank" rel="noopener noreferrer" className="text-ink/70 hover:text-brand transition-colors">
              <Instagram size={20} />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Home Section */}
      <section ref={sectionRefs.home} className="min-h-screen pt-8 px-6 md:px-16 mb:8 flex flex-col justify-center items-center">
        <div className="text-center max-w-2xl">
          <div className="w-full flex justify-center">
            <HomeAnimation />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-2">
            <span className="text-ink">Hi, </span>
            <span className="text-ink"> I'm </span>
            <span className="text-brand">Neha Sharma</span>
            <span className="text-brand animate-pulse">.</span>
          </h2>
          <p className="text-ink/60 text-2xl mb-2 text-center">Software engineer. Systems builder. Problem solver.</p>

          {/* Glowing Blue Line with Stronger Center Glow */}
          <div className="relative w-full flex justify-center -mt-1 mb-8">
            {/* Outer glow */}
            <div className="absolute w-[80%] h-px bg-gradient-to-r from-transparent via-blue-600 to-transparent blur-md opacity-100"></div>

            {/* Core bright line */}
            <div className="w-[80%] h-px bg-gradient-to-r from-transparent via-blue-600 to-transparent"></div>
          </div>
          <p className="text-ink/60 text-xl max-w-8xl mx-auto mb-8">I build reliable software end to end, from auth flows for LLM agents to deterministic testing tools for distributed systems.</p>

          <div className="flex justify-center items-center">
            <a
              href="mailto:neha.sharma.ns1@outlook.com"
              className="inline-flex items-center px-6 py-3 border border-brand text-brand hover:bg-brand/10 transition-colors rounded"
            >
              <Mail size={20} className="mr-2" /> Let's Collaborate
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={sectionRefs.about} className="min-h-screen py-16 px-6 md:px-16 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-6xl md:text-3xl font-bold flex items-center">
              <span className="text-brand mr-2">♢</span> About me
            </h2>
            <div className="h-px bg-ink/20 w-full mt-2"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <p className="text-ink/60 text-lg mb-6">
                I am a <span className="text-brand">Software Engineer</span> and a graduate of <span className="text-brand">George Mason University</span>, where I earned my <span className="text-brand">B.S. in Computer Science</span> in <span className="text-brand">December 2026</span>. I am passionate about the intersection of design and development, creating experiences that are built for performance and usability.  I am focused on software development and building user-centered, data-driven solutions.
              </p>

              <p className="text-ink/60 text-lg mb-4">Here are some technologies I have been working with:</p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {featuredTech.map((tech) => (
                  <Button
                    key={tech}
                    borderRadius="1rem"
                    className="bg-page border-brand/20 h-10 w-28 text-sm"
                    containerClassName="h-10 w-28"
                    borderClassName="bg-[radial-gradient(rgb(var(--brand))_40%,transparent_60%)]"
                    duration={4000}
                  >
                    <span className="text-ink/80">{tech}</span>
                  </Button>
                ))}
              </div>

              <p className="text-ink/60 text-lg">
                Outside of work, I like exploring new ideas across design, culture, and technology. I also enjoy watching comedy shows and anime series.
              </p>
            </div>
            {/* Portrait: an offset accent frame that settles into place on hover. */}
            <div className="group relative w-64 h-80 shrink-0 mx-auto md:mx-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl border border-brand/70 translate-x-3 translate-y-3 transition-transform duration-500 ease-out motion-safe:group-hover:translate-x-0 motion-safe:group-hover:translate-y-0"
              />
              <div className="relative h-full w-full overflow-hidden rounded-xl ring-1 ring-ink/10 transition-shadow duration-500 group-hover:shadow-[0_0_30px_rgb(var(--brand)/0.35)]">
                <img
                  src="/images/neha-photo.jpeg"
                  alt="Neha Sharma"
                  width={632}
                  height={790}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={sectionRefs.experience} className="min-h-screen py-16 px-6 md:px-16 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center">
              <span className="text-brand mr-2">♢</span> My Experience
            </h2>
            <div className="h-px bg-ink/20 w-full mt-2"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Company Tabs */}
            <div className="md:w-48 flex-shrink-0">
              <div className="flex flex-row md:flex-col overflow-x-auto">
                {Object.entries(experiences).map(([key, exp]) => (
                  <button
                    key={key}
                    className={`py-3 px-4 text-left border-b-2 md:border-l-2 md:border-b-0 border-ink/20 transition-all duration-300 ease-in-out relative ${
                      activeExperience === key
                        ? "text-brand border-brand bg-brand/5"
                        : "text-ink/60 hover:text-ink/80 hover:border-ink/40 hover:bg-ink/5"
                    }`}
                    onClick={() => setActiveExperience(key)}
                  >
                    {exp.company}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Content */}
            <div className="flex-1 min-h-[400px] md:min-h-[350px] relative">
              <motion.div
                key={activeExperience}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <motion.h3
                  className="text-xl font-bold"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                >
                  {experiences[activeExperience as keyof typeof experiences].role}
                  <span className="text-brand"> @ {experiences[activeExperience as keyof typeof experiences].company}</span>
                </motion.h3>

                <motion.p
                  className="text-ink/60 text-base mt-1 mb-4"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15, duration: 0.3 }}
                >
                  {experiences[activeExperience as keyof typeof experiences].period}
                </motion.p>

                <motion.ul
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                >
                  {experiences[activeExperience as keyof typeof experiences].highlights.map((highlight, idx) => (
                    <motion.li
                      key={idx}
                      className="flex mb-3"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{
                        delay: 0.25 + (idx * 0.1),
                        duration: 0.3,
                        ease: "easeOut"
                      }}
                    >
                      <span className="text-brand mr-2 mt-1 flex-shrink-0">▹</span>
                      <p className="text-ink/60 text-base">{highlight}</p>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={sectionRefs.projects} className="min-h-screen py-16 px-6 md:px-16 flex flex-col justify-center mb-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center">
              <span className="text-brand mr-2">♢</span> Projects
            </h2>
            <div className="h-px bg-ink/20 w-full mt-2"></div>
          </div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-surface border border-transparent hover:border-brand dark:hover:border-ink hover:shadow-[0_0_10px_rgb(var(--brand))] hover:scale-105 transition-transform duration-300 p-10 relative z-20">
                <div className="flex items-start mb-4">
                  <div className="text-brand mr-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 11V17C22 21 21 22 17 22H7C3 22 2 21 2 17V7C2 3 3 2 7 2H8.5C10 2 10.33 2.44 10.9 3.2L12.4 5.2C12.78 5.7 13 6 14 6H17C21 6 22 7 22 11Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-brand">{project.title}</h3>
                    <p className="text-ink/60 dark:text-ink/40 text-xs mt-1">{project.year}</p>
                  </div>
                </div>

                <p className="text-ink/60 text-base mb-4">{project.description}</p>
                <p className="text-ink/65 dark:text-ink/50 text-sm mb-4">{project.technologies}</p>

                <div className="flex space-x-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-ink/70 hover:text-brand transition-colors">
                      <Github size={18} />
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-ink/70 hover:text-brand transition-colors">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 13V19C18 21.2 16.2 23 14 23H5C2.8 23 1 21.2 1 19V10C1 7.8 2.8 6 5 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M23 1L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M15 1H23V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section ref={sectionRefs.skills} className="py-16 px-6 md:px-16 flex flex-col justify-center mb-16">
        <div className="max-w-4xl mx-auto w-full">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center">
              <span className="text-brand mr-2">♢</span> Technical Skills
            </h2>
            <div className="h-px bg-ink/20 w-full mt-2"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <Card
                  key={group.title}
                  className="bg-surface border border-transparent hover:border-brand dark:hover:border-ink hover:shadow-[0_0_10px_rgb(var(--brand))] hover:scale-105 transition-transform duration-300 p-6 relative z-20"
                >
                  <div className="flex items-start mb-4">
                    <div className="text-brand mr-3">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-base font-semibold text-brand flex-1">{group.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-brand/25 bg-brand/5 px-2.5 py-1 text-xs text-ink/70"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-6 md:px-16 text-center text-ink/60 dark:text-ink/40 text-sm">
        <p>Built and designed by Neha Sharma.</p>
        <p>All rights reserved. ©</p>
      </footer>
    </div>
  );
};

export default Index;
