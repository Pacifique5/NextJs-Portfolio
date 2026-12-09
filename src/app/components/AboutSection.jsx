"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";
import { motion } from "framer-motion";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc pl-2 text-gray-600 dark:text-[#ADB7BE]">
        <li>Languages: JavaScript, TypeScript, Python, Java, C/C++, PHP, SQL, Bash, HTML, CSS.</li>
        <li>Frameworks: Next.js, React, React Native, Node.js, NestJS, Express, Django, Laravel.</li>
        <li>Data &amp; infra: PostgreSQL, MongoDB, MySQL, Redis, SQLite, Docker, Linux, GitHub Actions.</li>
        <li>Security: WebAuthn, RBAC, offline-first caching, threat modeling.</li>
        <li>Languages spoken: Kinyarwanda, English, French, Swahili.</li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-2 text-gray-600 dark:text-[#ADB7BE]">
        <li>Advanced Diploma in Software Engineering, Embedded Systems &amp; Cybersecurity</li>
        <li>Rwanda Coding Academy (RCA), Nyabihu — September 2023 to July 2026</li>
        <li>Coursework includes software architecture, databases, networks, Linux, cryptography, and machine learning foundations.</li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-2 text-gray-600 dark:text-[#ADB7BE]">
        <li>ALX Africa — Software Engineering &amp; AI</li>
        <li>ThinkCyber — Cybersecurity &amp; Systems Defense</li>
        <li>DTP Academy — DevOps and Software Engineering</li>
        <li>Code Alpha — Python &amp; Full-Stack Web Development</li>
        <li>Cyberium — Linux, Python &amp; Network Security</li>
        <li>HackerRank — Algorithms &amp; Data Structures</li>
        <li>Harvard Remote Internship — Global Professional Skills</li>
        <li>Yale Young African Scholars Program</li>
      </ul>
    ),
  },
];

const aboutText = `I am Mugisha Pacifique, a full-stack software engineer and cybersecurity graduate of Rwanda Coding Academy, now a Software Engineer at eFiche in Kigali.
I design production systems: hospital record workflows, dispatch logistics for Nyaruka, biometric attendance with WebAuthn, and offline curriculum delivery with CacheNet.
I work across JavaScript, TypeScript, Python, and Java, and I keep learning through ALX, ThinkCyber, and the rest of a 25+ credential set.`;
// function splitTextByWords(text, wordsPerLine = 12) {
//   const words = text.split(' ');
//   let lines = [];
//   for (let i = 0; i < words.length; i += wordsPerLine) {
//     lines.push(words.slice(i, i + wordsPerLine).join(' '));
//   }
//   return lines;
// }

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-black dark:text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-4 place-self-center mt-4 lg:mt-0"
        >
          <div className="rounded-full bg-gray-100 dark:bg-[#181818] w-[250px] h-[250px] lg:w-[400px] lg:h-[400px] relative overflow-hidden border border-gray-200 dark:border-gray-800">
            <Image
              src="/images/12.png"
              alt="hero image"
              className="absolute top-1/2 left-1/2 w-full h-full object-cover rounded-full transform -translate-x-1/2 -translate-y-1/2"
              width={300}
              height={300}
            />
          </div>
        </motion.div>

        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-black dark:text-white mb-4">About Me</h2>
          <p className="text-base lg:text-lg text-gray-600 dark:text-[#ADB7BE]">
            {aboutText.split('\n').map((line, idx) => (
              <React.Fragment key={idx}>
                {line.trim()}
                <br />
              </React.Fragment>
            ))}
          </p>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              Skills
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              Education
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("certifications")}
              active={tab === "certifications"}
            >
              Certifications
            </TabButton>
          </div>
          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;