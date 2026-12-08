import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "@/components/icons";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <p className="hero-role">{profile.positioning}</p>
        <h1 className="hero-title" id="hero-title">
          Muhammad<br />Shaheer
        </h1>
        <p className="hero-lede">
          I build backend systems and the tools that help teams run them. I work across API design,
          data modeling, and deployment, and publish open-source tools for document processing and
          incident diagnosis.
        </p>
        <div className="hero-actions">
          <Link className="btn primary" href="#work">View selected work</Link>
          <a className="btn" href={profile.resume} download>
            <Download />
            Résumé
          </a>
        </div>
      </div>

      <Link className="hero-feature" href="/projects/watcher/">
        <div className="hero-feature-art">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/projects/watcher.svg`}
            alt=""
            width={432}
            height={272}
            unoptimized
          />
        </div>
        <div className="hero-feature-caption">
          <div>
            <p className="hero-feature-title">watcher</p>
            <p>Local crash analysis for self-hosted services</p>
          </div>
          <ArrowUpRight />
        </div>
      </Link>
    </section>
  );
}
