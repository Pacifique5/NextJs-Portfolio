"use client";
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const experiences = [
  {
    title: "eFiche",
    role: "Software Engineer",
    period: "2025 – Present",
    description: "Build and maintain full-stack hospital operations platforms and electronic medical record workflows, with strict role-based access for Super Admin, Medical Officer, and Registrar.",
    icon: "🏥",
    color: "from-primary-500 to-primary-600"
  },
  {
    title: "Nyaruka",
    role: "Software Developer · Nyaruka.rw & Mobile",
    period: "2026",
    description: "Developed ordering modules, live dispatch, and dynamic cart flows for consumers, vendors, and delivery agents on the web and on mobile.",
    icon: "🚚",
    color: "from-secondary-500 to-secondary-600"
  },
  {
    title: "E-Record",
    role: "Lead Architect & Systems Developer",
    period: "In production",
    description: "Deployed a student records platform with Next.js, NestJS, and MongoDB for Mère du Verbe and Marie Merci, cutting semester reporting from days to minutes.",
    icon: "🎓",
    color: "from-accent-purple to-accent-pink"
  },
  {
    title: "BioAccess",
    role: "Lead Engineer · Identity & Attendance",
    period: "Systems architecture",
    description: "Hardware-free attendance on Next.js, TypeScript, PostgreSQL, and WebAuthn, binding public keys to server challenges so one person cannot clock in for another.",
    icon: "🔐",
    color: "from-accent-orange to-red-500"
  },
  {
    title: "CacheNet",
    role: "Full-Stack Engineer · Offline-First Delivery",
    period: "Field deployment",
    description: "Web and mobile architecture with Next.js, React Native, Java, and Node.js so rural schools can open curriculum files through a local edge proxy without cellular data.",
    icon: "📡",
    color: "from-blue-500 to-indigo-600"
  }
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
        <div className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500">
          <div className={`absolute inset-0 bg-gradient-to-r ${experience.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2" style={{ justifyContent: isEven ? 'flex-end' : 'flex-start' }}>
              <span className="text-3xl">{experience.icon}</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{experience.title}</h3>
            </div>
            <p className="text-primary-600 dark:text-primary-400 font-semibold mb-2">{experience.role}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{experience.period}</p>
            <p className="text-gray-600 dark:text-gray-300">{experience.description}</p>
          </div>
        </div>
      </div>

      {/* Timeline Dot */}
      <div className="relative flex items-center justify-center">
        <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${experience.color} z-10 ring-4 ring-white dark:ring-gray-900`}></div>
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
              Experience & Training
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Production work and systems I have designed, from hospital records at eFiche to offline delivery in rural schools. Advanced Diploma at Rwanda Coding Academy, September 2023 – July 2026.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-500 via-secondary-500 to-accent-purple opacity-20"></div>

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
          <div className="inline-block bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-6 shadow-xl">
            <p className="text-white text-lg font-semibold mb-2">🏆 25+ Verified Credentials</p>
            <p className="text-white/90 text-sm">ALX Africa · ThinkCyber · DTP Academy · Code Alpha · Cyberium · HackerRank · Harvard · Yale Young African Scholars</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ExperienceTimeline;
