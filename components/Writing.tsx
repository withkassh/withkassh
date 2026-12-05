import { notes } from "@/lib/site";
import SectionHead from "./SectionHead";

export default function Writing() {
  return (
    <section id="writing" className="section">
      <SectionHead title="Writing" count={notes.length} note="Notes on what I’m making and learning." />
      <ul className="notes">
        {notes.map((n) => (
          <li key={n.title}>
            <a href={n.href ?? "#"} className="note">
              <div>
                <h3>{n.title}</h3>
                <p>{n.excerpt}</p>
              </div>
              <time>{n.date}</time>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
