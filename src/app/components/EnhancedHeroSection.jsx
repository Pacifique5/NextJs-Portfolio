"use client";
import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

const EnhancedHeroSection = () => {
  return (
    <section className="relative lg:py-16 min-h-screen flex items-center overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="col-span-1 lg:col-span-7 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4"
          >
            <span className="px-4 py-2 rounded-full border border-ink/20 dark:border-paper/25 text-ink dark:text-paper text-sm font-medium inline-block">
              👋 Welcome to my portfolio
            </span>
          </motion.div>

          <h1 className="text-black dark:text-white mb-4 text-4xl sm:text-5xl lg:text-7xl font-extrabold">
            <span className="block mb-2">Hi, I'm</span>
            <span className="text-ink dark:text-paper">
              Mugisha Pacifique
            </span>
          </h1>

          <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 min-h-[4.5rem]">
            <TypeAnimation
              sequence={[
                "Software Engineering",
                2000,
                "Artificial Intelligence",
                2000,
                "Robotics",
                2000,
                "Cybersecurity",
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="text-ink dark:text-paper"
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-xl sm:text-2xl lg:text-3xl mb-8 max-w-3xl mx-auto lg:mx-0 leading-snug">
            Passionate about <span className="font-bold text-ink dark:text-paper">software engineering</span>,{" "}
            <span className="font-bold text-ink dark:text-paper">AI</span>,{" "}
            <span className="font-bold text-ink dark:text-paper">robotics</span>, and{" "}
            <span className="font-bold text-ink dark:text-paper">cybersecurity</span>.
            I build across the field, from intelligent systems to secure, reliable software.
          </p>

          {/* Quick Contact Info */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8 text-sm text-gray-600 dark:text-gray-400">
            <a href="mailto:Pacifiquem58@gmail.com" className="flex items-center gap-2 hover:text-ink dark:hover:text-paper transition-colors">
              <FaEnvelope /> Pacifiquem58@gmail.com
            </a>
            <a href="tel:+250795653123" className="flex items-center gap-2 hover:text-ink dark:hover:text-paper transition-colors">
              <FaPhone /> +250 795 653 123
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
            <Link
              href="/#contact"
              className="group px-8 py-4 rounded-full bg-ink text-paper dark:bg-paper dark:text-ink font-semibold hover:opacity-90 transition-opacity duration-300 text-center"
            >
              <span className="flex items-center justify-center gap-2">
                Let's Connect
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <a
              href="/Mugisha-Pacifique-CV.pdf"
              download="Mugisha Pacifique CV.pdf"
              className="px-8 py-4 rounded-full border-2 border-ink text-ink hover:bg-ink hover:text-paper dark:border-paper dark:text-paper dark:hover:bg-paper dark:hover:text-ink font-semibold transition-colors duration-300 text-center"
            >
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center lg:justify-start">
            <a
              href="https://github.com/Pacifique5"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-ink/20 dark:border-paper/25 flex items-center justify-center hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors duration-300"
            >
              <FaGithub className="text-xl" />
            </a>
            <a
              href="https://www.linkedin.com/in/pacifique-mugisha-449a4a3b0"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-ink/20 dark:border-paper/25 flex items-center justify-center hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors duration-300"
            >
              <FaLinkedin className="text-xl" />
            </a>
          </div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="col-span-1 lg:col-span-5 flex justify-center"
        >
          <div className="relative">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full border border-ink dark:border-paper"></div>
              <div className="absolute inset-2 bg-paper dark:bg-ink rounded-full overflow-hidden">
                <Image
                  src="/images/7.png"
                  alt="Mugisha Pacifique"
                  width={400}
                  height={400}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-3 border border-gray-200 dark:border-gray-700"
            >
              <div className="text-2xl">💻</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-3 border border-gray-200 dark:border-gray-700"
            >
              <div className="text-2xl">🚀</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-gray-400 dark:text-gray-500">
          <span className="text-sm">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default EnhancedHeroSection;
