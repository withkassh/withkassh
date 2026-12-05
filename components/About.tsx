import Polaroid from "./Polaroid";
import { site } from "@/lib/site";

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <rect x="1.75" y="3" width="12.5" height="10" rx="2.2" />
      <path d="M6.6 6.1v3.8l3.3-1.9z" fill="currentColor" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5M9 3l-2 10" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1.5c.5 3.3 2.2 5 5.5 5.5-3.3.5-5 2.2-5.5 5.5C7.5 9.2 5.8 7.5 2.5 7c3.3-.5 5-2.2 5.5-5.5z" fill="#2F6FED" />
      <path d="M13 10.5c.2 1.2.8 1.8 2 2-1.2.2-1.8.8-2 2-.2-1.2-.8-1.8-2-2 1.2-.2 1.8-.8 2-2z" fill="#2F6FED" />
    </svg>
  );
}

function Pill({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="pill">
      {icon}
      {children}
    </span>
  );
}

export default function About() {
  return (
    <section className="about">
      <Polaroid />
      <div className="about-text">
        <h1>Hi, I’m Kassh.</h1>
        <p className="roles">Video editor, full-stack developer &amp; AI engineer.</p>
        <p className="bio">
          I’m <strong>{site.name}</strong>, a <strong>2nd-year BSCS student at Saint Louis University</strong>,{" "}
          <Pill icon={<PlayIcon />}>freelance video editor</Pill>,{" "}
          <Pill icon={<CodeIcon />}>Full-Stack Developer</Pill>, and{" "}
          <Pill icon={<SparkleIcon />}>AI Engineer</Pill>.
        </p>
        <p className="bio">
          As a video editor, I created engaging content that generated <strong>over 1 million organic views</strong>,
          helping businesses and content creators grow their audience, establish their personal brands, and turn
          content into income. As a developer, I built full-stack applications, integrated AI, and automated workflows
          to solve real-world problems.
        </p>
        <p className="links">
          <a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={site.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </section>
  );
}
