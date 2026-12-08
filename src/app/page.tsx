import Link from "next/link";
import { Competencies } from "@/components/Competencies";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteShell } from "@/components/SiteShell";
import { Work } from "@/components/Work";
import { watcherTalk } from "@/lib/content";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Work />

      <section className="sect" id="about">
        <SectionHeader title="About" />
        <div className="portfolio-prose">
          <p>
            I’m a software engineer based in Lahore, Pakistan. At Inspirit360, I helped take
            an invoicing platform from an empty repository to deployment and continue to work
            on its data models, API, and release workflow.
          </p>
          <p>
            I work in public as <strong>shaheeranser</strong>. I built{" "}
            <Link href="/projects/reamify/">Reamify</Link> to convert large PDF tables into usable Excel
            workbooks and <Link href="/projects/watcher/">Watcher</Link> to make application logs
            easier to diagnose with a local model.
          </p>
        </div>
      </section>

      <Experience />
      <Competencies />

      <section className="sect" id="community">
        <SectionHeader title="Community & talks" />
        <div className="portfolio-prose">
          <h3>{watcherTalk.title}</h3>
          <p>{watcherTalk.event} · <time dateTime={watcherTalk.date}>{watcherTalk.label}</time></p>
          <p>
            I demoed how Watcher detects crashes in application logs and turns the surrounding
            context into a short explanation using a local model.
          </p>
          <p>
            <a href={watcherTalk.href}>Event program</a>
            {" · "}
            <Link href="/projects/watcher/">Watcher case study</Link>
          </p>
        </div>
      </section>

      <Contact />
    </SiteShell>
  );
}
