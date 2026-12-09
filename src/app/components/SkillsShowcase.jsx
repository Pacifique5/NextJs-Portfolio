"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  FaReact, FaNodeJs, FaPython, FaJava, FaPhp, FaDocker, 
  FaGitAlt, FaLinux, FaDatabase, FaLock 
} from "react-icons/fa";
import { 
  SiNextdotjs, SiTypescript, SiTailwindcss, SiMongodb, 
  SiPostgresql, SiDjango, SiLaravel, SiExpress, SiNestjs, SiRedis
} from "react-icons/si";

const skillCategories = [
  {
    name: "Frontend",
    icon: "🎨",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "React", icon: <FaReact /> },
      { name: "React Native", icon: "📱" },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "HTML5 / CSS3", icon: "🌐" },
    ]
  },
  {
    name: "Backend",
    icon: "⚙️",
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "NestJS", icon: <SiNestjs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "Python", icon: <FaPython /> },
      { name: "Java", icon: <FaJava /> },
      { name: "PHP", icon: <FaPhp /> },
      { name: "Django", icon: <SiDjango /> },
      { name: "Laravel", icon: <SiLaravel /> },
    ]
  },
  {
    name: "Databases",
    icon: "🗄️",
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <FaDatabase /> },
      { name: "Redis", icon: <SiRedis /> },
      { name: "SQLite", icon: "💾" },
    ]
  },
  {
    name: "DevOps & Tools",
    icon: "🛠️",
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "Git & GitHub Actions", icon: <FaGitAlt /> },
      { name: "Docker", icon: <FaDocker /> },
      { name: "Linux", icon: <FaLinux /> },
      { name: "Vercel", icon: "▲" },
      { name: "Postman", icon: "🧪" },
      { name: "Figma", icon: "🎨" },
    ]
  },
  {
    name: "Security",
    icon: "🔐",
    color: "from-indigo-500 to-purple-500",
    skills: [
      { name: "WebAuthn", icon: <FaLock /> },
      { name: "RBAC", icon: "🛡️" },
      { name: "Offline-first caching", icon: "📡" },
      { name: "Threat modeling", icon: "🧠" },
    ]
  },
  {
    name: "AI & Data",
    icon: "🤖",
    color: "from-pink-500 to-rose-500",
    skills: [
      { name: "Python", icon: <FaPython /> },
      { name: "TensorFlow", icon: "🧠" },
      { name: "OpenAI APIs", icon: "🤖" },
      { name: "Data analysis", icon: "📊" },
    ]
  }
];

const SkillCard = ({ category, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-transparent overflow-hidden"
    >
      {/* Gradient Border on Hover */}
      <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}></div>
      <div className="absolute inset-[2px] bg-white dark:bg-gray-800 rounded-2xl -z-10"></div>

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-4xl">{category.icon}</span>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{category.name}</h3>
      </div>

      {/* Skills List */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 dark:bg-gray-700/60 text-gray-700 dark:text-gray-200 text-sm font-medium"
          >
            <span className="text-base text-gray-600 dark:text-gray-300">{skill.icon}</span>
            {skill.name}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const SkillsShowcase = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="py-20 relative">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
              Technical Skills
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Languages, frameworks, and systems from production work and the Rwanda Coding Academy curriculum
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={index} category={category} index={index} />
          ))}
        </div>

        {/* Soft Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Languages
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Kinyarwanda · Native",
              "English · Professional",
              "French · Professional",
              "Swahili · Conversational",
              "C / C++",
              "Bash",
              "SQL",
              "Agile / Scrum"
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
                className="px-6 py-3 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-500/20 rounded-full text-gray-700 dark:text-gray-300 font-medium hover:scale-105 transition-transform duration-300"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SkillsShowcase;
