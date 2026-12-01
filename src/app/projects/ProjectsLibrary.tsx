"use client";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { categories, projects, type Project } from "./data";

export default function ProjectsLibrary() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <main className="w-full max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-4">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-ink">Projects</h1>
      <p className="mt-3 max-w-xl text-lg text-muted">
        Hackathon builds, published apps and personal projects.
      </p>

      <div
        role="tablist"
        aria-label="Filter projects by type"
        className="mt-10 mb-4 inline-flex flex-wrap gap-1 p-1 rounded-xl bg-raised"
      >
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={`h-9 px-4 rounded-lg text-sm font-medium transition-colors ${
              filter === c ? "bg-surface text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]" : "text-muted hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="border-b border-line">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} onOpen={() => setOpen(p)} />
        ))}
      </ul>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </main>
  );
}
