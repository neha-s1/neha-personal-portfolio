import { useState, useRef, useEffect } from "react";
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
  Wrench,
  GraduationCap,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import HomeAnimation from "../components/ui/homeanimation";
import { Button } from "../components/ui/movingborder";
import ThemeToggle from "../components/ui/theme-toggle";
import NetworkBackground from "../components/ui/network-background";
import ScrambleText from "../components/ui/scramble-text";
import Terminal, { type TerminalLine } from "../components/ui/terminal";
import CountUp from "../components/ui/count-up";
import { motion } from "framer-motion";
import { AuroraBackground, ScrollProgress, SpotlightCard } from "../components/ui/site-effects";
import { staggerParent, staggerChild } from "@/lib/motion";

// Sections fade up once as they scroll into view.
const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
} as const;

// The rule under each section heading draws in from the left.
const drawLine = {
  initial: { scaleX: 0 },
  whileInView: { scaleX: 1 },
  viewport: { once: true },
  transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
} as const;

// Numbered section heading: mono index, title, and a rule that draws in.
const SectionHeading = ({ index, title }: { index: string; title: string }) => (
  <div className="mb-10">
    <h2 className="text-2xl md:text-3xl font-bold flex items-baseline gap-3">
      <motion.span
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-mono text-base md:text-lg font-medium text-brand"
      >
        {index}.
      </motion.span>
      {title}
    </h2>
    <motion.div {...drawLine} className="h-px w-full mt-3 origin-left bg-gradient-to-r from-brand/60 via-iris/30 to-ink/10" />
  </div>
);

// Headline numbers from the resume, shown in the strip under the hero.
const metrics: { value: number; prefix?: string; suffix?: string; label: string; source: string }[] = [
  { value: 200000, label: "operations verified with zero false positives", source: "Hourglass" },
  { value: 30, suffix: "%", label: "faster page loads after profiling and optimization", source: "Rise Consultancy" },
  { value: 99, suffix: "%+", label: "uptime across integrated REST services", source: "Rise Consultancy" },
  { value: 300, suffix: "+", label: "users unblocked by same-day production fixes", source: "Airstitch" },
];

// Scripted Hourglass session for the terminal. Numbers match the resume.
const hourglassSession: TerminalLine[] = [
  { kind: "command", text: "hourglass sweep --seed 42 --runs 2000" },
  { kind: "output", text: "▸ deterministic scheduler · fault injection on", tone: "muted" },
  { kind: "progress", label: "  runs", total: 2000, duration: 2200 },
  { kind: "output", text: "▸ linearizability check (Wing-Gong, per-key)", tone: "muted", delay: 400 },
  { kind: "output", text: "  ✓ 200,000 operations · 0 false positives", tone: "ok", delay: 500 },
  { kind: "output", text: "▸ quorum KV store violations: 372 → 0", tone: "accent", delay: 450 },
  { kind: "output", text: "  fixes: distinct-replica quorums, ABD write-back", tone: "muted", delay: 300 },
  { kind: "output", text: "✓ 143 tests passed · Python 3.12, 3.13", tone: "ok", delay: 500 },
];

// Hero elements rise in one after another on first load.
const heroIn = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
});

const Index = () => {
  const [activeExperience, setActiveExperience] = useState("company1");
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    education: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
  };

  // Track which section is in view so the nav can highlight it.
  const [activeSection, setActiveSection] = useState<keyof typeof sectionRefs>("home");
  useEffect(() => {
    const entries = Object.entries(sectionRefs) as [keyof typeof sectionRefs, React.RefObject<HTMLDivElement>][];
    const observer = new IntersectionObserver(
      (observed) => {
        for (const entry of observed) {
          if (!entry.isIntersecting) continue;
          const match = entries.find(([, ref]) => ref.current === entry.target);
          if (match) setActiveSection(match[0]);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    entries.forEach(([, ref]) => ref.current && observer.observe(ref.current));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollToSection = (sectionId: keyof typeof sectionRefs) => {
    setMenuOpen(false);
    sectionRefs[sectionId]?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems: { id: keyof typeof sectionRefs; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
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
      skills: ["LangChain", "LangGraph", "RAG", "PyTorch", "TensorFlow"],
    },
    {
      title: "Backend & Systems",
      icon: Server,
      skills: ["Spring Boot", "FastAPI", "REST APIs", "Microservices", "API Design", "Caching"],
    },
    {
      title: "Cloud & Architecture",
      icon: Cloud,
      skills: ["AWS EC2", "S3", "Lambda", "RDS", "Docker", "CI/CD", "Distributed Systems"],
    },
    {
      title: "Core",
      icon: Wrench,
      skills: ["Data Pipelines", "Automation", "Workflows", "Data Analytics", "Visualization", "Debugging", "Troubleshooting"],
    },
  ];

  // Relevant coursework from the GMU B.S. in Computer Science.
  const courseworkGroups: { title: string; courses: string[] }[] = [
    {
      title: "Systems",
      courses: ["Operating Systems", "Computer Networking", "Computer Systems & Programming", "Low-Level Programming", "Compilers"],
    },
    {
      title: "Core CS",
      courses: ["Data Structures", "Analysis of Algorithms", "Formal Methods & Models", "Object-Oriented Programming"],
    },
    {
      title: "Software & Data",
      courses: ["Software Engineering", "Database Concepts"],
    },
    {
      title: "AI & Math",
      courses: ["Natural Language Processing", "Linear Algebra", "Probability & Statistics", "Stochastic Models", "Numerical Analysis"],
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
    session?: TerminalLine[];
  }[] = [
    {
      title: "Hourglass",
      year: "2026",
      description: "A deterministic testing framework that makes concurrency bugs in distributed systems reproducible from a single integer seed. Its linearizability checker validated 200,000 operations with zero false positives and exposed two data-loss bugs in a quorum-replicated key-value store, cutting violations from 372 of 2,000 runs to zero.",
      technologies: "Python, Coroutines, Distributed Systems, Linearizability, Fault Injection, GitHub Actions",
      github: "https://github.com/neha-s1/hourglass",
      session: hourglassSession,
    },
    {
      title: "Collaborative Note-Taking & Task Management App",
      year: "2025",
      description: "A real-time collaboration tool in the spirit of Notion and Trello, built with Node.js, Socket.io, and React. Integrates the Google Drive API for file storage and Redis for caching live updates, with offline-first capability backed by IndexedDB.",
      technologies: "Node.js, Socket.io, React, Google Drive API, Redis, IndexedDB",
    }
  ];

  return (
    <div className="relative isolate min-h-screen bg-page text-ink transition-colors duration-300">
      <AuroraBackground />
      <ScrollProgress />
      {/* Header - Sticky Navigation */}
      <header className="fixed top-0 w-full bg-page/75 backdrop-blur-md border-b border-ink/5 z-50 py-4 px-6 md:px-16 transition-colors duration-300">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-xl font-bold mr-8">Neha</h1>
            <nav className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-1 transition-colors ${
                    activeSection === item.id ? "text-brand" : "text-ink/70 hover:text-brand"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-brand to-iris"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center space-x-3 sm:space-x-4">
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
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="md:hidden text-ink/70 hover:text-brand transition-colors"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="md:hidden mt-4 flex flex-col border-t border-ink/10 pt-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="py-2 text-left text-ink/70 hover:text-brand transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Home Section */}
      <section ref={sectionRefs.home} className="relative overflow-hidden min-h-screen pt-8 px-6 md:px-16 mb:8 flex flex-col justify-center items-center">
        {/* Network frames the edges; the centre stays clear so the content leads. */}
        <NetworkBackground className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_42%_48%_at_50%_50%,transparent_55%,black_100%)]" />
        <div className="relative z-10 text-center max-w-2xl">
          <motion.div {...heroIn(0)} className="w-full flex justify-center">
            <HomeAnimation />
          </motion.div>

          <motion.div {...heroIn(0.15)} className="mt-6 mb-8 flex flex-wrap justify-center gap-3 text-sm text-ink/70">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand/20 bg-brand/5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>
              Open to full-time roles and relocation
            </span>
          </motion.div>

          <motion.h2 {...heroIn(0.3)} className="text-4xl md:text-6xl font-bold mb-2 tracking-tight">
            <span className="text-ink">Hi, I'm </span>
            <span className="text-gradient">Neha Sharma.</span>
          </motion.h2>
          <motion.p {...heroIn(0.45)} className="text-ink/60 text-2xl mb-2 text-center">
            <ScrambleText text="Software engineer. Systems builder. Problem solver." delay={700} />
          </motion.p>

          {/* Teal-to-iris rule with a soft glow, drawn in from the centre */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
            className="relative w-full flex justify-center -mt-1 mb-8"
          >
            <div className="absolute w-[80%] h-px bg-gradient-to-r from-transparent via-iris to-transparent blur-md"></div>
            <div className="w-[80%] h-px bg-gradient-to-r from-transparent via-brand to-transparent"></div>
          </motion.div>
          <motion.p {...heroIn(0.6)} className="text-ink/60 text-xl max-w-8xl mx-auto mb-8">I build reliable software end to end, from auth flows for LLM agents to deterministic testing tools for distributed systems.</motion.p>

          <motion.div {...heroIn(0.75)} className="flex flex-wrap justify-center items-center gap-4">
            <a
              href="/Neha-Sharma-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border border-brand text-brand bg-brand/5 hover:bg-brand/10 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgb(var(--brand)/0.45)] transition-all duration-300 rounded"
            >
              <FileText size={20} className="mr-2" /> View Resume
            </a>
            <a
              href="mailto:neha.sharma.ns1@outlook.com"
              className="inline-flex items-center px-6 py-3 border border-brand text-brand hover:bg-brand/10 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgb(var(--iris)/0.45)] transition-all duration-300 rounded"
            >
              <Mail size={20} className="mr-2" /> Let's Collaborate
            </a>
          </motion.div>
        </div>
      </section>

      {/* Impact metrics */}
      <section aria-label="Impact" className="px-6 md:px-16 py-8">
        <motion.div {...staggerParent} className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-xl border border-ink/[0.07] bg-ink/[0.07]">
          {metrics.map((m) => (
            <motion.div key={m.label} {...staggerChild} className="bg-page/90 backdrop-blur-sm p-5 md:p-6">
              <CountUp
                value={m.value}
                prefix={m.prefix}
                suffix={m.suffix}
                className="text-gradient font-mono text-2xl md:text-3xl font-semibold"
              />
              <p className="mt-2 text-sm leading-snug text-ink/65">{m.label}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink/40">{m.source}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* About Section */}
      <section ref={sectionRefs.about} className="py-16 px-6 md:px-16 flex flex-col justify-center">
        <motion.div {...reveal} className="max-w-4xl mx-auto w-full min-w-0">
          <SectionHeading index="01" title="About me" />

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <p className="text-ink/60 text-lg mb-6">
                I am a <span className="text-brand">Software Engineer</span> and a graduate of <span className="text-brand">George Mason University</span>, where I earned my <span className="text-brand">B.S. in Computer Science</span> in <span className="text-brand">December 2026</span>. Most recently, I built OAuth flows that let LLM agents connect to external apps at an AI startup. On my own, I built Hourglass, a framework that makes distributed-systems bugs reproducible. I like working across the stack, from React frontends to backend APIs and the systems underneath them.
              </p>

              <p className="text-ink/60 text-lg mb-4">Some of the technologies I work with most:</p>
              <motion.div {...staggerParent} className="grid grid-cols-3 gap-3 mb-6">
                {featuredTech.map((tech) => (
                  <motion.div key={tech} {...staggerChild}>
                  <Button
                    borderRadius="1rem"
                    className="bg-page border-brand/20 h-10 w-28 text-sm"
                    containerClassName="h-10 w-28"
                    borderClassName="bg-[radial-gradient(rgb(var(--brand))_40%,transparent_60%)]"
                    duration={4000}
                  >
                    <span className="text-ink/80">{tech}</span>
                  </Button>
                  </motion.div>
                ))}
              </motion.div>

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
        </motion.div>
      </section>

      {/* Education Section */}
      <section ref={sectionRefs.education} className="py-16 px-6 md:px-16 flex flex-col justify-center">
        <motion.div {...reveal} className="max-w-4xl mx-auto w-full min-w-0">
          <SectionHeading index="02" title="Education" />

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-8">
            <div className="flex items-start">
              <div className="text-brand mr-4 mt-1">
                <GraduationCap size={26} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-bold">George Mason University</h3>
                <p className="text-ink/70">Bachelor of Science in Computer Science</p>
                <p className="text-ink/60 text-sm">College of Engineering and Computing</p>
              </div>
            </div>
            <p className="text-ink/60 text-sm sm:text-right sm:mt-1 ml-[42px] sm:ml-0">
              DEC 2026 · FAIRFAX, VA
            </p>
          </div>

          <p className="text-ink/60 text-lg mb-4">Relevant coursework</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {courseworkGroups.map((group) => (
              <div key={group.title}>
                <h4 className="text-sm font-semibold text-brand mb-2">{group.title}</h4>
                <motion.div {...staggerParent} className="flex flex-wrap gap-2">
                  {group.courses.map((course) => (
                    <motion.span
                      key={course}
                      {...staggerChild}
                      className="rounded-full border border-brand/25 bg-brand/5 px-2.5 py-1 text-xs text-ink/70 transition-colors hover:border-iris/50 hover:text-ink"
                    >
                      {course}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section ref={sectionRefs.experience} className="py-16 px-6 md:px-16 flex flex-col justify-center">
        <motion.div {...reveal} className="max-w-4xl mx-auto w-full min-w-0">
          <SectionHeading index="03" title="My Experience" />

          <div className="flex flex-col md:flex-row gap-8">
            {/* Company Tabs */}
            <div className="md:w-48 flex-shrink-0 min-w-0">
              <div className="flex flex-row md:flex-col overflow-x-auto">
                {Object.entries(experiences).map(([key, exp]) => (
                  <button
                    key={key}
                    className={`py-3 px-4 text-left whitespace-nowrap md:whitespace-normal border-b-2 md:border-l-2 md:border-b-0 border-ink/15 transition-colors duration-300 relative ${
                      activeExperience === key
                        ? "text-brand bg-brand/5"
                        : "text-ink/60 hover:text-ink/80 hover:bg-ink/5"
                    }`}
                    onClick={() => setActiveExperience(key)}
                  >
                    {exp.company}
                    {activeExperience === key && (
                      <motion.span
                        layoutId="experience-indicator"
                        className="absolute left-0 right-0 -bottom-[2px] h-[2px] md:right-auto md:top-0 md:bottom-0 md:-left-[2px] md:h-auto md:w-[2px] bg-gradient-to-r md:bg-gradient-to-b from-brand to-iris"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Content */}
            <div className="flex-1 min-w-0 min-h-[280px] relative">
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
        </motion.div>
      </section>

      {/* Projects Section */}
      <section ref={sectionRefs.projects} className="py-16 px-6 md:px-16 flex flex-col justify-center">
        <motion.div {...reveal} className="max-w-4xl mx-auto w-full min-w-0">
          <SectionHeading index="04" title="Projects" />

          {/* Project Cards */}
          <motion.div {...staggerParent} className="grid grid-cols-1 gap-6 mt-8">
            {projects.map((project) => (
              <motion.div key={project.title} {...staggerChild}>
              <SpotlightCard
                className={`h-full rounded-xl bg-surface/80 border border-ink/[0.06] shadow-sm p-5 sm:p-8 md:p-10 transition-transform duration-500 ease-out hover:-translate-y-1 ${
                  project.session ? "md:grid md:grid-cols-[1fr_1.2fr] md:gap-10 md:items-center" : ""
                }`}
              >
                <div>
                {project.session && (
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-iris">Featured project</p>
                )}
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
                </div>
                {project.session && (
                  <div className="mt-8 md:mt-0">
                    <Terminal title="hourglass — zsh" lines={project.session} />
                  </div>
                )}
              </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Technical Skills Section */}
      <section ref={sectionRefs.skills} className="py-16 px-6 md:px-16 flex flex-col justify-center mb-16">
        <motion.div {...reveal} className="max-w-4xl mx-auto w-full min-w-0">
          <SectionHeading index="05" title="Technical Skills" />

          <motion.div {...staggerParent} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <motion.div key={group.title} {...staggerChild}>
                <SpotlightCard className="h-full rounded-xl bg-surface/80 border border-ink/[0.06] shadow-sm p-6 transition-transform duration-500 ease-out hover:-translate-y-1">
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
                </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-6 md:px-16 text-center text-ink/60 dark:text-ink/40 text-sm">
        <p>Designed and built by Neha Sharma.</p>
        <p>© {new Date().getFullYear()} Neha Sharma. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
