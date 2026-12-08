import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/lib/caseStudies";

const description =
  "Engineering case studies by Muhammad Shaheer on streaming PDF tables to Excel, local AI for crash analysis, Moodle integration, and Pakistan’s Hijri calendar API.";

export const metadata: Metadata = {
  title: "Engineering case studies",
  description,
  alternates: { canonical: "/projects/" },
  openGraph: {
    type: "website",
    url: "/projects/",
    title: "Engineering case studies · Muhammad Shaheer",
    description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Shaheer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering case studies · Muhammad Shaheer",
    description,
    images: ["/og.png"],
  },
};

export default function ProjectsIndex() {
  return (
    <div className="cs-index">
      <header className="cs-hero cs-hero-index">
        <h1 className="cs-title">Engineering case studies</h1>
        <p className="cs-lede">
          How each system works, the decisions behind it, and what’s been shipped.
        </p>
      </header>

      <ul className="cs-cards">
        {caseStudies.map((project) => (
          <li key={project.slug}>
            <Link className="cs-card" href={`/projects/${project.slug}`}>
              <div className="cs-card-top">
                <h2 className="cs-card-name">{project.name}</h2>
                <span className="cs-card-status">{project.status}</span>
              </div>
              <span className="cs-card-summary">{project.summary}</span>
              <span className="cs-card-stack">{project.stack.join(" · ")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
