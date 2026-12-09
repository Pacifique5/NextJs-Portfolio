"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projectsData = [
  {
    id: "erecord",
    title: "E-Record",
    description:
      "School management platform for fees, payroll, inventory, and budgets. Built with Next.js and NestJS, and running at Mère du Verbe and Marie Merci.",
    image: "/images/projects/erecord.png",
    tags: ["Next.js", "NestJS", "MongoDB"],
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/E-RECORD",
    lead: true,
  },
  {
    id: "nyaruka",
    title: "Nyaruka",
    description:
      "Food ordering in Kigali: restaurant search, delivery or pickup, and live order tracking on the web and mobile.",
    image: "/images/projects/nyaruka.png",
    tags: ["Web", "Mobile", "Dispatch"],
    category: "Web",
    previewUrl: "https://nyaruka.rw",
  },
  {
    id: "bioaccess",
    title: "BioAccess",
    description:
      "Biometric attendance with Windows Hello and WebAuthn. Each person registers a fingerprint, and check-ins are tied to that key.",
    image: "/images/projects/bioaccess.svg",
    fit: "contain",
    tags: ["WebAuthn", "TypeScript", "PostgreSQL"],
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Bio-Access",
  },
  {
    id: "cachenet",
    title: "CacheNet",
    description:
      "Offline-first app so students can open curriculum files through a local cache when the school has no connection.",
    image: "/images/projects/cachenet.png",
    fit: "contain",
    tags: ["React Native", "Offline", "Node.js"],
    category: "Mobile",
  },
  {
    id: "umurava",
    title: "Umurava",
    description:
      "Youth challenge and mentorship platform. The challenges dashboard is the Next.js client in the Cyber-Forge repository.",
    image: "/images/projects/umurava.png",
    tags: ["Next.js", "Tailwind CSS"],
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Cyber-Forge/tree/main/umurava-client",
  },
  {
    id: "health",
    title: "SymptomAI",
    description:
      "Health assistant that reads reported symptoms and returns a first-pass read. The web app is live on Vercel.",
    image: "/images/projects/health-ai.png",
    tags: ["Next.js", "Python", "OpenAI"],
    category: "AI",
    gitUrl: "https://github.com/Pacifique5/Health-AI",
    previewUrl: "https://health-symptom-ai.vercel.app",
  },
  {
    id: "rwamu",
    title: "RWAMU Cleaning",
    description:
      "Company site and quote flow for Rwamu Cleaning Soap Products, a liquid-soap maker in Kigali.",
    image: "/images/projects/rwamu.png",
    tags: ["Next.js", "TypeScript"],
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Rwamu-Cleaning-Company",
    previewUrl: "https://rwamu-company.vercel.app",
  },
  {
    id: "cyberforge",
    title: "CyberForge",
    description:
      "Skills-challenge platform for hands-on work experience, hackathons, and cybersecurity practice. Live on Vercel.",
    image: "/images/projects/cyberforge.png",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    category: "Security",
    gitUrl: "https://github.com/Pacifique5/Cyber-Forge",
    previewUrl: "https://cyberforge1.vercel.app",
  },
  {
    id: "secure-campus",
    title: "SecureCampus",
    description:
      "Campus security and attendance platform with role-based dashboards and monitoring. Live on Vercel.",
    image: "/images/projects/secure-campus.png",
    tags: ["TypeScript", "NestJS", "Security"],
    category: "Security",
    gitUrl: "https://github.com/Pacifique5/Secure-Campus",
    previewUrl: "https://secure-campus.vercel.app",
  },
];

const moreRepos = [
  {
    title: "Dataset Request Desk",
    description: "Clients request robotics datasets, operators fulfil them, and clients accept or reject. FastAPI, PostgreSQL, and Next.js.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Dataset-Request-Desk",
    previewUrl: "https://dataset-request-desk.vercel.app",
  },
  {
    title: "Building Store",
    description: "Storefront deployed on Vercel.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Building-Store",
    previewUrl: "https://building-store-weld.vercel.app",
  },
  {
    title: "Green South",
    description: "TypeScript product with a live frontend on Vercel.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Green-South",
    previewUrl: "https://frontend-eta-virid-64.vercel.app",
  },
  {
    title: "UGHE",
    description: "Next.js homepage for the UGHE test app, rendered from a Django API.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/UGHE-Frontend",
  },
  {
    title: "EduSphere",
    description: "Learning platform with courses, authentication, and dashboards. Next.js, NestJS, and PostgreSQL.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/EduSphere",
  },
  {
    title: "Wallet",
    description: "Personal finance app for accounts, transactions, and budgets. React, Node, and PostgreSQL.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Wallet-Web-Application",
  },
  {
    title: "Street Dunk",
    description: "Mobile basketball arcade with dunks, layups, and combo scoring. React Native and Expo.",
    category: "Mobile",
    gitUrl: "https://github.com/Pacifique5/Street-Dunk-Game",
  },
  {
    title: "Student Grade Prediction",
    description: "Predicts student performance from study habits, sleep, and scores, with two models and validation.",
    category: "AI",
    gitUrl: "https://github.com/Pacifique5/Student-Grade-Prediction",
  },
  {
    title: "Plate Detection",
    description: "Number-plate pipeline: detection, alignment, OCR, and validation with OpenCV and Tesseract.",
    category: "AI",
    gitUrl: "https://github.com/Pacifique5/Plate-Detection",
  },
  {
    title: "Vehicle Analytics",
    description: "Vehicle sales dashboard in Django and Plotly, with profit analysis and client maps.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Vehicle-Analytics-Dashboard",
  },
  {
    title: "Fuel Route API",
    description: "Django API that plans fuel stops on long routes from thousands of truck stops.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Fuel-Route-Api-Django",
  },
  {
    title: "Equipment Management",
    description: "Requests, allocations, and returns with role-based access. Spring Boot and React.",
    category: "Web",
    gitUrl: "https://github.com/Pacifique5/Equipment-Management-System",
  },
];

const categories = ["All", "Web", "Mobile", "AI", "Security"];

const ProjectLinks = ({ project }) => (
  <div className="flex flex-wrap gap-2">
    {project.gitUrl && (
      <a
        href={project.gitUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-100 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
      >
        <FaGithub />
        Code
      </a>
    )}
    {project.previewUrl && (
      <a
        href={project.previewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:opacity-90 transition-opacity"
      >
        <FaExternalLinkAlt className="text-xs" />
        Live
      </a>
    )}
  </div>
);

const ProjectImage = ({ project, className }) => (
  <div className={`relative overflow-hidden bg-gray-100 dark:bg-gray-950 ${className}`}>
    <Image
      src={project.image}
      alt=""
      fill
      unoptimized={project.image.endsWith(".svg")}
      className={
        project.fit === "contain"
          ? "object-contain p-6"
          : "object-cover object-top"
      }
      sizes="(min-width: 1280px) 40vw, 100vw"
    />
  </div>
);

const ProjectCard = ({ project }) => (
  <article className="flex flex-col h-full rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
    <ProjectImage project={project} className="aspect-[16/10]" />
    <div className="flex flex-col flex-1 p-5 gap-3">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
          >
            {tag}
          </span>
        ))}
      </div>
      <ProjectLinks project={project} />
    </div>
  </article>
);

const LeadProject = ({ project }) => (
  <article className="grid lg:grid-cols-2 rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
    <ProjectImage project={project} className="aspect-[16/10] lg:aspect-auto lg:min-h-[380px]" />
    <div className="flex flex-col justify-center p-6 sm:p-10 gap-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-600 dark:text-primary-400">
        From the repository
      </p>
      <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
      <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
          >
            {tag}
          </span>
        ))}
      </div>
      <ProjectLinks project={project} />
    </div>
  </article>
);

const EnhancedProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  const lead = filteredProjects.find((project) => project.lead);
  const cards = filteredProjects.filter((project) => project !== lead);

  return (
    <section id="projects" className="py-20 relative">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-2xl mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
              Projects
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Screenshots and links taken from the GitHub repositories and the live sites.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                selectedCategory === category
                  ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {lead && <LeadProject project={lead} />}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {cards.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {moreRepos.filter((repo) => selectedCategory === "All" || repo.category === selectedCategory).length > 0 && (
          <div className="mt-14">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">More from GitHub</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Other repositories on the same account, with the live site when one is published.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {moreRepos
                .filter((repo) => selectedCategory === "All" || repo.category === selectedCategory)
                .map((repo) => (
                  <article
                    key={repo.gitUrl}
                    className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">{repo.title}</h4>
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                        {repo.category}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 flex-1">{repo.description}</p>
                    <ProjectLinks project={repo} />
                  </article>
                ))}
            </div>
          </div>
        )}

        <div className="mt-10">
          <a
            href="https://github.com/Pacifique5"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400"
          >
            <FaGithub />
            All repositories on GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default EnhancedProjectsSection;
