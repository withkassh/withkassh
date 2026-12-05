import { stack } from "@/lib/site";
import SectionHead from "./SectionHead";

export default function Stack() {
  return (
    <section className="section">
      <SectionHead title="Stack" />
      <div className="chips">
        {stack.map((s) => (
          <span key={s} className="stack-chip">{s}</span>
        ))}
      </div>
    </section>
  );
}
