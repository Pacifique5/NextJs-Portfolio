"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaCertificate } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "ALX Africa",
    role: "Software Engineering & AI Specialization",
    relationship: "Intensive training",
  },
  {
    id: 2,
    name: "ThinkCyber",
    role: "Cybersecurity & Systems Defense",
    relationship: "Intensive training",
  },
  {
    id: 3,
    name: "DTP Academy",
    role: "DevOps (Beginner, Intermediate, Advanced) & Software Engineering",
    relationship: "Intensive training",
  },
  {
    id: 4,
    name: "Code Alpha",
    role: "Python & Full-Stack Web Development",
    relationship: "Intensive training",
  },
  {
    id: 5,
    name: "Cyberium",
    role: "Linux Administration, Python & Network Security",
    relationship: "Intensive training",
  },
  {
    id: 6,
    name: "HackerRank",
    role: "Problem Solving — Algorithms & Data Structures",
    relationship: "Credential",
  },
  {
    id: 7,
    name: "Harvard",
    role: "Remote Internship — Global Professional Skills",
    relationship: "Internship",
  },
  {
    id: 8,
    name: "Yale University",
    role: "Yale Young African Scholars Program",
    relationship: "Scholars program",
  },
];

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="flex-shrink-0 w-[350px] md:w-[400px] bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300 mx-3">
      {/* Quote Icon */}
      <div className="mb-4">
        <FaCertificate className="text-3xl text-primary-500/40" />
      </div>

      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        {testimonial.name}
      </h4>
      <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed mb-4">
        {testimonial.role}
      </p>
      <p className="text-xs font-medium uppercase tracking-wide text-primary-600 dark:text-primary-400">
        {testimonial.relationship}
      </p>
    </div>
  );
};

const TestimonialsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate testimonials for infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    let scrollPosition = 0;
    const scrollSpeed = 0.5; // pixels per frame

    const animate = () => {
      if (!isPaused && scrollContainer) {
        scrollPosition += scrollSpeed;
        
        // Reset scroll position for infinite loop
        const maxScroll = scrollContainer.scrollWidth / 3;
        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollLeft = scrollPosition;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isPaused]);

  return (
    <section id="credentials" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
              Credentials & References
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Training and programs from the CV. The full set of 25+ credentials is available on request.
          </p>
        </div>

        {/* Scrolling Testimonials Container */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling Container */}
          <div
            ref={scrollRef}
            className="flex overflow-x-hidden py-4"
            style={{ scrollBehavior: 'auto' }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard key={`${testimonial.id}-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto"
        >
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 mb-2">
              25+
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">
              Verified credentials
            </div>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 mb-2">
              RCA
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">
              info@rca.ac.rw
            </div>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 mb-2">
              eFiche
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm break-all">
              info@efiche.africa
            </div>
          </div>
        </motion.div>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
          References: Rwanda Coding Academy in Nyabihu, and the eFiche engineering team in Kigali. Both are available on request.
        </p>
      </motion.div>
    </section>
  );
};

export default TestimonialsSection;
