"use client";
import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";

const githubProfile = "https://github.com/Pacifique5";

const projectsData = [
  {
    id: 1,
    title: "Nyaruka Platform",
    description: "Ordering, live dispatch, and cart flows for Nyaruka.rw and mobile",
    image: "/images/projects/nyaruka.svg",
    tag: ["All", "Web"],
    gitUrl: githubProfile,
    previewUrl: "https://nyaruka.rw",
  },
  {
    id: 2,
    title: "E-Record",
    description: "Student records platform for Mère du Verbe and Marie Merci",
    image: "/images/projects/erecord.svg",
    tag: ["All", "Web"],
    gitUrl: githubProfile,
    previewUrl: githubProfile,
  },
  {
    id: 3,
    title: "BioAccess",
    description: "WebAuthn biometric identity and attendance",
    image: "/images/projects/bioaccess.svg",
    tag: ["All", "Web"],
    gitUrl: githubProfile,
    previewUrl: githubProfile,
  },
  {
    id: 4,
    title: "CacheNet",
    description: "Offline-first curriculum delivery for low-connectivity schools",
    image: "/images/projects/4.png",
    tag: ["All", "Mobile"],
    gitUrl: githubProfile,
    previewUrl: githubProfile,
  },
  {
    id: 5,
    title: "Umurava",
    description: "Youth mentorship interface in Next.js and Tailwind CSS",
    image: "/images/projects/12.png",
    tag: ["All", "Web"],
    gitUrl: githubProfile,
    previewUrl: githubProfile,
  },
  {
    id: 6,
    title: "AI Health Assistant",
    description: "Symptom triage prototype with Python, TensorFlow, and OpenAI",
    image: "/images/projects/ai-health.svg",
    tag: ["All", "AI"],
    gitUrl: githubProfile,
    previewUrl: githubProfile,
  },
];
const ProjectsSection = () => {
  const [tag, setTag] = useState("All");

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-black dark:text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-black dark:text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Mobile"
          isSelected={tag === "Mobile"}
        />
      </div>
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            imgUrl={project.image}
            title={project.title}
            description={project.description}
            gitUrl={project.gitUrl}
            previewUrl={project.previewUrl}
          />
        ))}
      </div>
    </section>
  );
};
export default ProjectsSection;