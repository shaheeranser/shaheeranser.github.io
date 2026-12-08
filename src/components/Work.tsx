import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { SectionHeader } from "@/components/SectionHeader";
import { caseStudies } from "@/lib/caseStudies";
import { contributions, engineeringExamples } from "@/lib/content";

export function Work() {
  return (
    <section className="sect" id="work">
      <SectionHeader
        title="Selected engineering work"
        aside={<Link className="text-link" href="/projects/">All case studies</Link>}
      />

      <div className="project-grid">
        {caseStudies.map((project) => (
          <Link className="project-card" href={`/projects/${project.slug}/`} key={project.slug}>
            <div className="card-top">
              <span className="tag">{project.status}</span>
              <span className="card-arrow" aria-hidden="true"><ArrowRight /></span>
            </div>
            <h3 className="card-name">{project.name}</h3>
            <p className="card-desc">{project.tagline}</p>
          </Link>
        ))}
      </div>

      {[
        { title: "More engineering projects", items: engineeringExamples },
        { title: "Open-source contributions", items: contributions },
      ].map(({ title, items }) => (
        <div className="oss" key={title}>
          <div className="oss-head">
            <h3>{title}</h3>
            {items === contributions ? (
              <a className="text-link" href="https://github.com/shaheeranser/opensource-contributions">
                Contribution log
              </a>
            ) : null}
          </div>
          <ul className="oss-list">
            {items.map((item) => (
              <li key={item.href}>
                <a className="oss-row" href={item.href}>
                  <span className="oss-main">
                    <span className="oss-name">{item.name}</span>
                    <span className="oss-desc">{item.description}</span>
                  </span>
                  <span className="oss-right">
                    <span className="tag">{item.status}</span>
                    <span className="oss-arrow" aria-hidden="true"><ArrowUpRight /></span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
