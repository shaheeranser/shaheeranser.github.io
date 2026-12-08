import { profile } from "@/lib/content";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyBody } from "@/components/CaseStudyBody";
import { ArrowLeft, ArrowUpRight, Github } from "@/components/icons";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};
  return {
    title: project.searchTitle,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: {
      title: `${project.searchTitle} · ${profile.name}`,
      description: project.summary,
      type: "article",
      url: `/projects/${project.slug}/`,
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
      title: `${project.searchTitle} · ${profile.name}`,
      description: project.summary,
      images: ["/og.png"],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  return (
    <article className="cs">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: project.searchTitle,
            description: project.summary,
            mainEntityOfPage: `${profile.site}/projects/${project.slug}/`,
            author: { "@id": `${profile.site}/#person` },
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <Link className="cs-back" href="/projects/">
        <ArrowLeft />
        All projects
      </Link>

      <header className="cs-hero">
        {project.logo ? (
          <Image
            className="cs-logo"
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.logo}`}
            alt={`${project.name} logo`}
            width={432}
            height={272}
            priority
          />
        ) : null}
        <h1 className="cs-title">{project.name}</h1>
        <p className="cs-tagline">{project.tagline}</p>
        <p className="cs-lede">{project.summary}</p>
        <p className="cs-byline">By <Link className="evidence-link" href="/#about">{profile.name}</Link></p>

        <div className="cs-meta">
          <span className="tag">{project.status}</span>
          <ul className="cs-chips">
            {project.stack.map((tech) => (
              <li className="cs-chip" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="cs-actions">
          {project.links.map((link) => (
            <a
              className={`btn ${link.kind === "live" ? "accent" : ""}`}
              href={link.href}
              key={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.kind === "repo" ? <Github /> : <ArrowUpRight />}
              {link.label}
            </a>
          ))}
        </div>
      </header>

      <CaseStudyBody sections={project.body} />
    </article>
  );
}
