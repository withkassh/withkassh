import { projects, type Project } from "@/lib/site";
import SectionHead from "./SectionHead";

function Card({ p }: { p: Project }) {
  return (
    <>
      <div className="thumb">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={p.name} />
        ) : (
          <>
            <span className="thumb-title">{p.name}</span>
            <span className="thumb-note">add screenshot</span>
          </>
        )}
      </div>
      <div className="project-head">
        <h3>{p.name}</h3>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
      <p className="project-desc">{p.description}</p>
    </>
  );
}

export default function Work() {
  return (
    <section id="work" className="section">
      <SectionHead title="Work" count={projects.length} note="Things I’ve built and shipped." />
      <div className="work-grid">
        {projects.map((p) =>
          p.href ? (
            <a key={p.name} className="project" href={p.href} target="_blank" rel="noreferrer">
              <Card p={p} />
            </a>
          ) : (
            <div key={p.name} className="project">
              <Card p={p} />
            </div>
          )
        )}
      </div>
    </section>
  );
}
