
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Github, Mail, Linkedin, Instagram, FileText, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SparklesCore } from "../components/ui/SparklesCore";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import HomeAnimation from "../components/ui/homeanimation";
import { Button } from "../components/ui/movingborder";
import { HoverEffect } from "../components/ui/cardhovereffect";
import { motion, AnimatePresence } from "framer-motion";
import { PinContainer } from "../components/ui/3dpin";

export function MovingBorderDemo() {
  return (
    <div>
      <Button
        borderRadius="1.75rem"
        className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800"
      >
        Borders are cool
      </Button>
    </div>
  );
}

const Index = () => {
  const [activeExperience, setActiveExperience] = useState("company1");
  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
  };

  const scrollToSection = (sectionId: keyof typeof sectionRefs) => {
    sectionRefs[sectionId]?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const experiences = {
    company1: {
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
    company2: {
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
    <div className="min-h-screen bg-[#050D1A] text-white">
      {/* Header - Sticky Navigation */}
      <header className="fixed top-0 w-full bg-[#050D1A] z-50 py-4 px-6 md:px-16">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-xl font-bold mr-8">Neha</h1>
            <nav className="hidden md:flex space-x-6">
              <button onClick={() => scrollToSection("home")} className="text-white/70 hover:text-[#90FBDB] transition-colors">Home</button>
              <button onClick={() => scrollToSection("about")} className="text-white/70 hover:text-[#90FBDB] transition-colors">About</button>
              <button onClick={() => scrollToSection("experience")} className="text-white/70 hover:text-[#90FBDB] transition-colors">Experience</button>
              <button onClick={() => scrollToSection("projects")} className="text-white/70 hover:text-[#90FBDB] transition-colors">Projects</button>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="/Neha-Sharma-Resume.pdf"
              download="Neha-Sharma-Resume.pdf"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 border border-[#90FBDB] text-[#90FBDB] text-sm rounded hover:bg-[#90FBDB]/10 transition-colors"
            >
              <FileText size={16} />
              <span className="hidden sm:inline">Resume</span>
            </a>
            <a href="mailto:neha.sharma.ns1@outlook.com" className="text-white/70 hover:text-[#90FBDB] transition-colors">
              <Mail size={20} />
            </a>
            <a href="https://github.com/neha-s1" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#90FBDB] transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/neha-cs" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#90FBDB] transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/neha._.z/" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#90FBDB] transition-colors">
              <Instagram size={20} />
            </a>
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
            <span className="text-white">Hi, </span>
            <span className="text-white"> I'm </span>
            <span className="text-[#90FBDB]">Neha Sharma</span>
            <span className="text-[#90FBDB] animate-pulse">.</span>
          </h2>
          <p className="text-white/60 text-2xl mb-2 text-center">Developer, designer, problem solver.</p>
          
          {/* Glowing Blue Line with Stronger Center Glow */}
          <div className="relative w-full flex justify-center -mt-1 mb-8">
            {/* Outer glow */}
            <div className="absolute w-[80%] h-px bg-gradient-to-r from-transparent via-blue-600 to-transparent blur-md opacity-100"></div>

            {/* Core bright line */}
            <div className="w-[80%] h-px bg-gradient-to-r from-transparent via-blue-600 to-transparent"></div>
          </div>
          <p className="text-white/60 text-xl max-w-8xl mx-auto mb-8">I am a software developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful design with robust engineering.</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="mailto:neha.sharma.ns1@outlook.com"
              className="inline-flex items-center px-6 py-3 border border-[#90FBDB] text-[#90FBDB] hover:bg-[#90FBDB]/10 transition-colors rounded"
            >
              <Mail size={20} className="mr-2" /> Let's Collaborate
            </a>

            <a
              href="/Neha-Sharma-Resume.pdf"
              download="Neha-Sharma-Resume.pdf"
              className="inline-flex items-center px-6 py-3 bg-[#90FBDB] text-[#050D1A] font-medium hover:bg-[#90FBDB]/85 transition-colors rounded"
            >
              <Download size={20} className="mr-2" /> Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={sectionRefs.about} className="min-h-screen py-16 px-6 md:px-16 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-6xl md:text-3xl font-bold flex items-center">
              <span className="text-[#90FBDB] mr-2">♢</span> About me
            </h2>
            <div className="h-px bg-white/20 w-full mt-2"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <p className="text-white/60 text-lg mb-6">
                I am currently a <span className="text-[#90FBDB]">Senior</span> at <span className="text-[#90FBDB]">George Mason University</span>, completing my <span className="text-[#90FBDB]">B.S. in Computer Science</span> in <span className="text-[#90FBDB]">December 2026</span>. I am passionate about the intersection of design and development, creating experiences that are built for performance and usability.  I am focused on software development and building user-centered, data-driven solutions.
              </p>

              <p className="text-white/60 text-lg mb-4">Here are some technologies I have been working with:</p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">Python</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">Java</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">TypeScript</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">JavaScript</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">Go</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">C/C++</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">SQL</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">React</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">Node.js</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">FastAPI</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">AWS</span>
                </Button>
                <Button
                  borderRadius="1rem"
                  className="bg-[#050D1A] border-[#90FBDB]/20 h-10 w-28 text-sm"
                  containerClassName="h-10 w-28"
                  borderClassName="bg-[radial-gradient(#90FBDB_40%,transparent_60%)]"
                  duration={4000}
                >
                  <span className="text-white/80">Docker</span>
                </Button>
              </div>

              <p className="text-white/60 text-lg">
                Outside of work, I like exploring new ideas across design, culture, and technology. I also enjoy watching comedy shows and anime series.
              </p>
            </div>
            <PinContainer
              title="Neha"
              href="#" // You can change this to any link you want, or remove it
              className="w-64 h-80"
            >
              <img 
                src="/images/neha-photo.jpeg" 
                alt="Neha" 
                className="w-full h-full object-cover rounded-xl"
              />
            </PinContainer>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={sectionRefs.experience} className="min-h-screen py-16 px-6 md:px-16 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center">
              <span className="text-[#90FBDB] mr-2">♢</span> My Experience
            </h2>
            <div className="h-px bg-white/20 w-full mt-2"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Company Tabs */}
            <div className="md:w-48 flex-shrink-0">
              <div className="flex flex-row md:flex-col">
                {Object.entries(experiences).map(([key, exp]) => (
                  <button
                    key={key}
                    className={`py-3 px-4 text-left border-b-2 md:border-l-2 md:border-b-0 border-white/20 transition-all duration-300 ease-in-out relative ${
                      activeExperience === key 
                        ? "text-[#90FBDB] border-[#90FBDB] bg-[#90FBDB]/5" 
                        : "text-white/60 hover:text-white/80 hover:border-white/40 hover:bg-white/5"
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
                  <span className="text-[#90FBDB]"> @ {experiences[activeExperience as keyof typeof experiences].company}</span>
                </motion.h3>
                
                <motion.p 
                  className="text-white/60 text-base mt-1 mb-4"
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
                      <span className="text-[#90FBDB] mr-2 mt-1 flex-shrink-0">▹</span>
                      <p className="text-white/60 text-base">{highlight}</p>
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
              <span className="text-[#90FBDB] mr-2">♢</span> Projects
            </h2>
            <div className="h-px bg-white/20 w-full mt-2"></div>
          </div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-[#1A1F2C] border border-transparent hover:border-[#FFFFFF] hover:shadow-[0_0_10px_#90FBDB] hover:scale-105 transition-transform duration-300 p-10 relative z-20">
                <div className="flex items-start mb-4">
                  <div className="text-[#90FBDB] mr-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 11V17C22 21 21 22 17 22H7C3 22 2 21 2 17V7C2 3 3 2 7 2H8.5C10 2 10.33 2.44 10.9 3.2L12.4 5.2C12.78 5.7 13 6 14 6H17C21 6 22 7 22 11Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#90FBDB]">{project.title}</h3>
                    <p className="text-white/40 text-xs mt-1">{project.year}</p>
                  </div>
                </div>
                
                <p className="text-white/60 text-base mb-4">{project.description}</p>
                <p className="text-white/50 text-sm mb-4">{project.technologies}</p>
                
                <div className="flex space-x-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#90FBDB] transition-colors">
                      <Github size={18} />
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#90FBDB] transition-colors">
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

      {/* Footer */}
      <footer className="py-6 px-6 md:px-16 text-center text-white/40 text-sm">
        <p>Built and designed by Neha Sharma.</p>
        <p>All rights reserved. ©</p>
      </footer>
    </div>
  );
};

export default Index;
