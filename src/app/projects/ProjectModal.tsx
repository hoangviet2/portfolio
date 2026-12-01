"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Project } from "./data";
import { linkProps } from "./ProjectCard";

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-surface border border-line shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
          >
            <div className="flex items-start justify-between gap-6 p-6 pb-0">
              <div>
                <h2 id="project-title" className="text-2xl font-semibold text-ink">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {project.role}
                  {project.year && `, ${project.year}`}
                </p>
              </div>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close"
                className="shrink-0 w-10 h-10 -mr-2 -mt-1 grid place-items-center rounded-lg text-muted hover:text-ink hover:bg-raised transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="p-6">
              <p className="text-[15px] leading-7 text-ink">{project.description}</p>

              <dl className="mt-6 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-3 text-sm">
                <dt className="text-faint">Built with</dt>
                <dd className="text-muted">{project.tech.join(", ")}</dd>
                <dt className="text-faint">Category</dt>
                <dd className="text-muted">{project.category}</dd>
                {project.note && (
                  <>
                    <dt className="text-faint">Note</dt>
                    <dd className="text-muted">{project.note}</dd>
                  </>
                )}
              </dl>

              {project.links && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      {...linkProps(l.href)}
                      className="h-9 px-4 inline-flex items-center rounded-lg border border-line text-sm font-medium text-ink hover:bg-raised transition-colors"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
