"use client";
import { useState } from "react";
import ProjectCard from "../projects/ProjectCard";
import ProjectModal from "../projects/ProjectModal";
import { projects, type Project } from "../projects/data";
import Section from "./Section";

// Home-page selection; the full, filterable list lives at /projects/.
export default function ProjectsSection() {
  const [open, setOpen] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.featured);

  return (
    <Section
      id="projects"
      title="Selected projects"
      aside={
        <a href="/projects/" className="text-sm font-medium text-accent underline-offset-4 hover:underline">
          All {projects.length} projects
        </a>
      }
    >
      <ul className="border-b border-line">
        {featured.map((p) => (
          <ProjectCard key={p.slug} project={p} onOpen={() => setOpen(p)} />
        ))}
      </ul>
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
