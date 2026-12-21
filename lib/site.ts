// Shared by server and client code.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/vishal-canvas";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vishalrai123.github.io/vishal-canvas";

export const RESUME_URL = `${BASE_PATH}/resume/vishal-rai-resume.pdf`;

// Top-level sections on the home page, in order.
export const SCENES = [
  { id: "topology", label: "Overview & Topology" },
  { id: "work", label: "Selected work" },
  { id: "lab", label: "Personal lab" },
  { id: "projects", label: "All projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About & Education" },
  { id: "contact", label: "Contact" },
] as const;
