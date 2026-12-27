import Image from "next/image";
import Link from "next/link";

type StorySection = {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
};

export type CaseStudy = {
  id: string;
  title: string;
  deck: string;
  year: string;
  role: string;
  status: string;
  stack: string;
  heroImage: string;
  heroAlt?: string;
  imageBackground?: string;
  gallery: Array<{ src: string; alt: string }>;
  sections: StorySection[];
  next: { title: string; href: string };
};

export default function CaseStudyPage({ project }: { project: CaseStudy }) {
  return (
    <main className="case-page">
      <header className="case-nav">
        <Link href="/">FAIZAN ALI</Link>
        <div>
          <Link href="/#work">WORK</Link>
          <a href="mailto:faizanalimu8@gmail.com">CONTACT ↗</a>
        </div>
      </header>

      <section className="case-hero">
        <p className="case-kicker">
          {project.id} / CASE STUDY / {project.year}
        </p>
        <h1 className="case-title">{project.title}</h1>
        <p className="case-deck">{project.deck}</p>
        <div className="case-meta">
          <div>
            <span>ROLE</span>
            <strong>{project.role}</strong>
          </div>
          <div>
            <span>STATUS</span>
            <strong>{project.status}</strong>
          </div>
          <div>
            <span>YEAR</span>
            <strong>{project.year}</strong>
          </div>
          <div>
            <span>STACK</span>
            <strong>{project.stack}</strong>
          </div>
        </div>
      </section>

      <figure
        className="case-visual"
        style={{ background: project.imageBackground }}
      >
        <Image
          src={project.heroImage}
          alt={project.heroAlt ?? `${project.title} product interface`}
          fill
          unoptimized
          priority
          sizes="90vw"
        />
      </figure>

      <div className="case-story">
        {project.sections.map((section) => (
          <section className="case-section" key={section.id}>
            <div className="case-index">
              <span>{section.id}</span>
              <span>[{section.label}]</span>
            </div>
            <div className="case-copy">
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              {section.points.length > 0 ? (
                <ul className="case-points">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}
      </div>

      <div className="case-gallery">
        {project.gallery.map((image) => (
          <figure
            key={image.src}
            style={{ background: project.imageBackground }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              unoptimized
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </figure>
        ))}
      </div>

      <footer className="case-footer">
        <Link href="/">← BACK HOME</Link>
        <Link href={project.next.href}>{project.next.title} ↗</Link>
      </footer>
    </main>
  );
}
