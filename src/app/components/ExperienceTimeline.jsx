"use client";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const experiences = [
  {
    title: "ALX Africa",
    role: "Software Engineering & AI Internship",
    period: "2024",
    description: "Advanced software engineering practices and AI/ML implementation",
    icon: "🎓",
  },
  {
    title: "Harvard Remote Internship",
    role: "Global Remote Work & Professional Skills",
    period: "2024",
    description: "Remote collaboration, professional development, and global teamwork",
    icon: "🌍",
  },
  {
    title: "Code Alpha",
    role: "Python & Web Development Internship",
    period: "2023-2024",
    description: "Full-stack web development with Python frameworks",
    icon: "💻",
  },
  {
    title: "ThinkCyber",
    role: "Cybersecurity & Systems Security",
    period: "2023",
    description: "Security protocols, penetration testing, and system hardening",
    icon: "🔒",
  },
  {
    title: "DTP Academy",
    role: "DevOps & Software Engineering",
    period: "2023",
    description: "CI/CD pipelines, containerization, and cloud infrastructure",
    icon: "⚙️",
  },
  {
    title: "Cyberium",
    role: "Linux, Python & Networking",
    period: "2022-2023",
    description: "System administration, scripting, and network architecture",
    icon: "🐧",
  },
  {
    title: "E-Record",
    role: "Lead Architect & Systems Developer",
    period: "In production",
    description: "Student records platform with Next.js, NestJS, and MongoDB, running at Mère du Verbe and Marie Merci.",
    icon: "📋",
  },
  {
    title: "BioAccess",
    role: "Lead Engineer · Identity & Attendance",
    period: "Systems architecture",
    description: "Hardware-free attendance on Next.js, TypeScript, PostgreSQL, and WebAuthn.",
    icon: "🔐",
  },
  {
    title: "CacheNet",
    role: "Full-Stack Engineer · Offline-First Delivery",
    period: "Field deployment",
    description: "Offline-first web and mobile app so rural schools can open curriculum files without cellular data.",
    icon: "📡",
  },
];

const ExperienceCard = ({ experience, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`flex items-center gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'} mb-12`}
    >
      {/* Content Card */}
      <div className={`flex-1 ${isEven ? 'text-right' : 'text-left'}`}>
        <div className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2" style={{ justifyContent: isEven ? 'flex-end' : 'flex-start' }}>
              <span className="text-3xl">{experience.icon}</span>
              <h3 className="text-xl font-bold text-ink dark:text-paper">{experience.title}</h3>
            </div>
            <p className="font-semibold mb-2">{experience.role}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{experience.period}</p>
            <p className="text-gray-600 dark:text-gray-300">{experience.description}</p>
          </div>
        </div>
      </div>

      {/* Timeline Dot */}
      <div className="relative flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-ink dark:bg-paper z-10 ring-4 ring-paper dark:ring-ink"></div>
      </div>

      {/* Spacer */}
      <div className="flex-1"></div>
    </motion.div>
  );
};

const ExperienceTimeline = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-20 relative">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span>Experience & Training</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            My journey through internships, training programs, and the systems I have built.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-ink/20 dark:bg-paper/25"></div>

          {/* Experience Cards */}
          <div className="relative">
            {experiences.map((experience, index) => (
              <ExperienceCard key={index} experience={experience} index={index} />
            ))}
          </div>
        </div>

        {/* Additional Certifications Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-block border border-ink/20 dark:border-paper/25 rounded-2xl p-6">
            <p className="text-lg font-semibold mb-2">25+ Verified Credentials</p>
            <p className="text-ink/70 dark:text-paper/70 text-sm">ALX Africa · ThinkCyber · DTP Academy · Code Alpha · Cyberium · HackerRank · Harvard · Yale Young African Scholars</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ExperienceTimeline;
