import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { capabilities } from "@/lib/content";

export function Competencies() {
  return (
    <section className="sect" id="stack">
      <SectionHeader title="Technical capabilities" />

      <div className="skill-grid">
        {capabilities.map(({ label, note, example }) => (
          <article className="skill-card" key={label}>
            <div className="skill-head">
              <div>
                <h3>{label}</h3>
                <p>{note}</p>
              </div>
            </div>
            <Link className="evidence-link" href={example.href}>{example.label}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
