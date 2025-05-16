
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Github, Mail, Linkedin } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";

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

  // Sample data
  const experiences = {
    company1: {
      role: "Software Developer Intern",
      company: "Orange Gate",
      period: "MAY 2019 - AUG 2019",
      highlights: [
        "Developed a Node.js smart home system through Facebook's Messenger integrated with Bocco sensors and other smart devices (Nest camera, TPLink smart plugs) to derive conclusions about the current state of the home",
        "Identified continuous improvements in data quality, design reports and coding activities, presenting results and findings to internal business stakeholders",
        "Relevant technologies/tools used: DialogFlow, Vision, AutoML, Messenger Bot API, MongoDB"
      ]
    },
    company2: {
      role: "Frontend Developer",
      company: "Amazon",
      period: "JAN 2020 - DEC 2021",
      highlights: [
        "Led development of responsive interfaces using React",
        "Optimized application performance by 40% through code refactoring",
        "Collaborated with UX team to implement new design system"
      ]
    },
    company3: {
      role: "Software Engineer",
      company: "Wattpad",
      period: "JAN 2022 - Present",
      highlights: [
        "Architected and implemented microservices using Node.js",
        "Developed automated testing framework cutting testing time by 30%",
        "Mentored junior developers on best practices and code quality"
      ]
    }
  };

  const projects = [
    {
      title: "TDSB Homework Management Interface",
      description: "An application created for Toronto District School Board, with a Flask back-end and a Vue front-end.",
      technologies: "Python (Flask), Vue.js, Bootstrap, SQL",
      github: "#",
      demo: "#"
    },
    {
      title: "Adam A.I.",
      description: "A self-learning A.I. that learns to traverse through a complex maze using the genetic algorithm.",
      technologies: "Javascript, HTML / CSS",
      github: "#"
    },
    {
      title: "Distributed Logging and Monitoring System",
      description: "A system that establishes an ORM connection to a Prisma client in order to communicate logs from microservices.",
      technologies: "Node.js (Express.js), React.js, PostgreSQL",
      github: "#"
    },
    {
      title: "Odin Bot",
      description: "A Telegram bot that helps you excel on your daily tasks through Node NLP.",
      technologies: "Javascript, Node.js, Natural NLP, Telegram API",
      github: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0E182E] text-white">
      {/* Header - Sticky Navigation */}
      <header className="fixed top-0 w-full bg-[#0E182E] z-50 py-4 px-6 md:px-16">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-xl font-bold mr-8">Neha Jarin</h1>
            <nav className="hidden md:flex space-x-6">
              <button onClick={() => scrollToSection("home")} className="text-white/70 hover:text-[#90FBDB] transition-colors">Home</button>
              <button onClick={() => scrollToSection("about")} className="text-white/70 hover:text-[#90FBDB] transition-colors">About</button>
              <button onClick={() => scrollToSection("experience")} className="text-white/70 hover:text-[#90FBDB] transition-colors">Experience</button>
              <button onClick={() => scrollToSection("projects")} className="text-white/70 hover:text-[#90FBDB] transition-colors">Projects</button>
            </nav>
          </div>
          <div className="flex space-x-4">
            <a href="mailto:example@email.com" className="text-white/70 hover:text-[#90FBDB] transition-colors">
              <Mail size={20} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#90FBDB] transition-colors">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#90FBDB] transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </header>

      {/* Home Section */}
      <section ref={sectionRefs.home} className="min-h-screen pt-24 px-6 md:px-16 flex flex-col justify-center items-center">
        <div className="text-center max-w-2xl">
          {/* Animated Tree SVG */}
          <div className="mb-8 w-32 h-32 mx-auto">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#90FBDB]">
              <g className="animate-pulse">
                <path
                  fill="currentColor"
                  d="M50 10 L60 30 L55 30 L65 50 L55 50 L70 75 L30 75 L45 50 L35 50 L45 30 L40 30 Z"
                />
                <rect x="45" y="75" width="10" height="15" fill="currentColor" />
              </g>
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-2">
            <span className="text-white">hi, </span>
            <span className="text-[#90FBDB]">neha</span>
            <span className="text-white"> here.</span>
            <span className="text-[#90FBDB] animate-pulse">|</span>
          </h2>
          <p className="text-white/60 text-lg mt-2 mb-8">I create stuff sometimes.</p>
          <p className="text-white/60 text-base max-w-lg mx-auto mb-8">
            I'm a software engineer fascinated by large-scale, high-impact products and contributed to major feature launches in industry-leading services.
          </p>

          <a 
            href="mailto:example@email.com"
            className="inline-flex items-center px-6 py-3 border border-[#90FBDB] text-[#90FBDB] hover:bg-[#90FBDB]/10 transition-colors rounded"
          >
            <Mail size={16} className="mr-2" /> Say hi!
          </a>
        </div>
      </section>

      {/* About Section */}
      <section ref={sectionRefs.about} className="min-h-screen py-16 px-6 md:px-16 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center">
              <span className="text-[#90FBDB] mr-2">/</span> about me
            </h2>
            <div className="h-px bg-white/20 w-full mt-2"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <p className="text-white/60 text-base mb-6">
                I am currently a <span className="text-[#90FBDB]">Software Development Engineer</span> at <span className="text-[#90FBDB]">Amazon</span>, working in the AWS sector under team Route 53. At the same time, I am undertaking a part-time <span className="text-[#90FBDB]">Master's of Science</span> in Software Engineering at <span className="text-[#90FBDB]">University of Oxford</span>.
              </p>

              <p className="text-white/60 text-base mb-4">Here are some technologies I have been working with:</p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                <div className="flex items-center">
                  <span className="text-[#90FBDB] mr-2">▹</span>
                  <span className="text-white/60 text-base">Typescript</span>
                </div>
                <div className="flex items-center">
                  <span className="text-[#90FBDB] mr-2">▹</span>
                  <span className="text-white/60 text-base">Python</span>
                </div>
                <div className="flex items-center">
                  <span className="text-[#90FBDB] mr-2">▹</span>
                  <span className="text-white/60 text-base">React.js</span>
                </div>
                <div className="flex items-center">
                  <span className="text-[#90FBDB] mr-2">▹</span>
                  <span className="text-white/60 text-base">Java</span>
                </div>
                <div className="flex items-center">
                  <span className="text-[#90FBDB] mr-2">▹</span>
                  <span className="text-white/60 text-base">Javascript ES6+</span>
                </div>
                <div className="flex items-center">
                  <span className="text-[#90FBDB] mr-2">▹</span>
                  <span className="text-white/60 text-base">C#</span>
                </div>
              </div>

              <p className="text-white/60 text-base">
                Outside of work, I'm interested in following the developments of science. I also play a lot of video games. And make TikToks.
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
              alt="Neha" 
              className="w-64 h-64 object-cover rounded"
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={sectionRefs.experience} className="min-h-screen py-16 px-6 md:px-16 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center">
              <span className="text-[#90FBDB] mr-2">/</span> experience
            </h2>
            <div className="h-px bg-white/20 w-full mt-2"></div>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Company Tabs */}
            <div className="md:w-48">
              <div className="flex flex-row md:flex-col">
                {Object.entries(experiences).map(([key, exp]) => (
                  <button
                    key={key}
                    className={`py-2 px-4 text-left border-b-2 md:border-l-2 md:border-b-0 border-white/20 transition-colors ${
                      activeExperience === key 
                        ? "text-[#90FBDB] border-[#90FBDB]" 
                        : "text-white/60 hover:text-white/80 hover:border-white/40"
                    }`}
                    onClick={() => setActiveExperience(key)}
                  >
                    {exp.company}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Content */}
            <div className="flex-1 min-h-[300px]">
              <h3 className="text-xl font-bold">
                {experiences[activeExperience as keyof typeof experiences].role}
                <span className="text-[#90FBDB]"> @ {experiences[activeExperience as keyof typeof experiences].company}</span>
              </h3>
              <p className="text-white/60 text-base mt-1 mb-4">
                {experiences[activeExperience as keyof typeof experiences].period}
              </p>
              <ul>
                {experiences[activeExperience as keyof typeof experiences].highlights.map((highlight, idx) => (
                  <li key={idx} className="flex mb-3">
                    <span className="text-[#90FBDB] mr-2 mt-1">▹</span>
                    <p className="text-white/60 text-base">{highlight}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={sectionRefs.projects} className="min-h-screen py-16 px-6 md:px-16 flex flex-col justify-center mb-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center">
              <span className="text-[#90FBDB] mr-2">/</span> projects
            </h2>
            <div className="h-px bg-white/20 w-full mt-2"></div>
          </div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-[#1A1F2C] border-none hover:shadow-lg transition-shadow p-6">
                <div className="flex items-start mb-4">
                  <div className="text-[#90FBDB] mr-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 11V17C22 21 21 22 17 22H7C3 22 2 21 2 17V7C2 3 3 2 7 2H8.5C10 2 10.33 2.44 10.9 3.2L12.4 5.2C12.78 5.7 13 6 14 6H17C21 6 22 7 22 11Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                </div>
                
                <p className="text-white/60 text-base mb-4">{project.description}</p>
                <p className="text-white/40 text-sm mb-4">{project.technologies}</p>
                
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
        <p>Built and designed by Neha Jarin.</p>
        <p>All rights reserved. ©</p>
      </footer>
    </div>
  );
};

export default Index;
