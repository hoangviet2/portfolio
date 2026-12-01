import type { Metadata } from "next";
import ProjectsLibrary from "./ProjectsLibrary";
import ContactSection from "../components/ContactSection";

export const metadata: Metadata = {
  title: "Projects | Viet Hoang",
  description: "Viet Hoang's projects: ThreadNews, BEVIJEN, Gator Guide, AskDMV, PayTogether and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsLibrary />
      <ContactSection />
    </>
  );
}
