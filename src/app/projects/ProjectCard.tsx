"use client";
import type { Project } from "./data";

export const linkProps = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

// One project as a row in a results list. The title button stretches over the row, so the
// whole row opens the details; links sit above it and stay separately clickable.
export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <li className="group relative grid gap-x-8 gap-y-2 py-6 border-t border-line md:grid-cols-[9.5rem_minmax(0,1fr)_auto] transition-colors hover:bg-raised/60 md:px-4 md:-mx-4 rounded-xl">
      <p className="text-sm text-faint tabular-nums">
        {project.year ?? "Ongoing"}
        <span className="block">{project.category}</span>
      </p>

      <div className="max-w-2xl">
        <h3 className="text-lg font-semibold text-ink leading-snug">
          <button
            onClick={onOpen}
            className="text-left after:absolute after:inset-0 after:rounded-xl group-hover:text-accent transition-colors"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-1 text-sm text-muted">{project.role}</p>
        <p className="mt-3 text-[15px] leading-6 text-muted line-clamp-2">{project.description}</p>
      </div>

      {project.links && (
        <ul className="relative z-10 flex flex-wrap gap-x-4 gap-y-1 md:flex-col md:items-end text-sm">
          {project.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} {...linkProps(l.href)} className="text-accent underline-offset-4 hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
