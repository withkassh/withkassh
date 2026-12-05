// Everything you'll want to edit lives here.

export const site = {
  name: "Kasshley Vinluan",
  handle: "withkassh",
  // TODO: replace with your real email
  email: "withkassh@gmail.com",
  // TODO: put your GitHub username here (e.g. "kasshley") to show your real contributions
  githubUsername: "withkassh",
  city: "Baguio",
  timeZone: "Asia/Manila",
  links: {
    // TODO: replace with your real profile links
    linkedin: "https://www.linkedin.com/feed/",
    github: "https://github.com/withkassh",
    instagram: "https://www.instagram.com/thsxainzz",
  },
};

export type Project = {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  /** Put an image in /public and reference it here, e.g. "/quarto.png" */
  image?: string;
};

export const projects: Project[] = [
  {
    name: "Quarto",
    description: "Student-housing marketplace app for Baguio.",
    tags: ["Full-stack", "Marketplace"],
    image: "/quarto.png",
  },
  {
    name: "Somnarchitect",
    description: "Pixel-art puzzle game made for Bezi Jam 15 — theme: Unreal + Blueprint.",
    tags: ["Game jam", "HTML", "Pixel art"],
    image: "/somnarchitect.jpg",
  },
];

export type Note = { title: string; excerpt: string; date: string; href?: string };

export const notes: Note[] = [
  { title: "Designing for clarity", excerpt: "A few thoughts on making the complex feel simple.", date: "Nov 2026" },
  { title: "A brand is more than its logo", excerpt: "Finding a visual language that holds everything together.", date: "Oct 2026" },
  { title: "From first sketch to final detail", excerpt: "A closer look at an intentional design process.", date: "Oct 2026" },
];

// TODO: swap in the tools you actually use
export const stack: string[] = ["Brand strategy", "Visual identity", "Product design", "Art direction"];
