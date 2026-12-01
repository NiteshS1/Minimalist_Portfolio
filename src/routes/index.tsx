import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useEffect, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Download, Github, Menu, Moon, Sun, X } from "lucide-react";
import resume from "@/assets/resume.pdf.asset.json";
import { HeroCanvas } from "@/components/HeroCanvas";
import { HeroStats } from "@/components/HeroStats";
import { Preloader } from "@/components/Preloader";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Marquee } from "@/components/Marquee";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SkillStack } from "@/components/SkillStack";
import { education, profile, projects } from "@/lib/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nitesh Singh — Full Stack Engineer" },
      {
        name: "description",
        content:
          "Nitesh Singh is a full stack engineer in Pune, India, building web products with React, Node.js, Go, PostgreSQL and AWS. Team lead at GTsetu.",
      },
      { property: "og:title", content: "Nitesh Singh — Full Stack Engineer" },
      {
        property: "og:description",
        content: "Full stack engineer in Pune, India. React, Node.js, Go, PostgreSQL and AWS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["about", "About"],
] as const;

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* The theme still switches when storage is unavailable. */
    }
  };
  return { dark, toggle };
}

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

const HEADLINE = "Full stack engineer building web products that hold up in production.";

/** Reveals [data-reveal] blocks once as they scroll into view. Content stays visible without JS. */
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

/** Feeds the pointer position to cards so their spotlight follows it. */
function useSpotlight() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
}

function Index() {
  const { dark, toggle } = useTheme();
  const active = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();
  useSpotlight();

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  const featured = projects[0]!;
  const rest = projects.slice(1);

  return (
    <div className="site">
      <Preloader />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="header">
        <nav className="header-inner wrap" aria-label="Main">
          <a href="#top" className="wordmark">
            Nitesh Singh
          </a>
          <div className="nav-links">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
                {label}
              </a>
            ))}
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggle}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a href="#contact" className="btn btn-primary btn-sm header-cta">
              Get in touch
            </a>
            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <nav id="mobile-menu" className="mobile-menu wrap" aria-label="Mobile">
            {[...NAV, ["contact", "Contact"] as const].map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
        <section id="top" className="hero">
          <HeroCanvas />
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-inner wrap">
            <h1 aria-label={HEADLINE}>
              {HEADLINE.split(" ").map((word, index) => (
                <Fragment key={index}>
                  <span className="word" aria-hidden="true">
                    <span style={{ animationDelay: `calc(var(--intro) + ${index * 45}ms)` }}>
                      {word}
                    </span>
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="hero-lede enter">
              I’m Nitesh Singh. I build with React, Node.js and Go, and spend most of my time on the
              parts users never see: APIs, real-time features, search and AWS infrastructure. Today
              I lead engineering at GTsetu.
            </p>
            <div className="hero-actions enter">
              <a href="#work" className="btn btn-primary">
                See my work <ArrowDown size={16} />
              </a>
              <a
                href={resume.url}
                download="Nitesh_Singh_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Download size={16} /> Download resume
              </a>
            </div>
            <HeroStats />
          </div>
        </section>

        <Marquee />

        <section id="work" className="section wrap">
          <div className="section-head" data-reveal>
            <h2>Selected projects</h2>
            <p>
              The B2B platform I work on at GTsetu, and three services I built on my own to go
              deeper on Go, queues and APIs.
            </p>
          </div>

          <article className="project project-featured" data-reveal data-spotlight>
            <a
              href={featured.link?.href}
              target="_blank"
              rel="noreferrer"
              className="project-media"
              aria-label={`Visit ${featured.name}`}
            >
              <ProjectVisual variant={0} />
            </a>
            <div className="project-body">
              <p className="project-meta">
                <span>{featured.kind}</span>
                <span>Team lead</span>
              </p>
              <h3>{featured.name}</h3>
              <p className="project-summary">{featured.problem}</p>
              <ul className="project-points">
                {featured.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="tags" aria-label="Technologies">
                {featured.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {featured.link && (
                <a href={featured.link.href} target="_blank" rel="noreferrer" className="link">
                  Visit the platform <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </article>

          <div className="project-grid">
            {rest.map((project, i) => (
              <article
                key={project.name}
                className="project"
                data-reveal
                data-spotlight
                style={{ "--d": `${i * 90}ms` } as CSSProperties}
              >
                <a
                  href={project.link?.href}
                  target="_blank"
                  rel="noreferrer"
                  className="project-media"
                  aria-label={`View ${project.name} source on GitHub`}
                >
                  <ProjectVisual variant={i + 1} />
                </a>
                <div className="project-body">
                  <p className="project-meta">
                    <span>{project.kind}</span>
                    <span>Open source</span>
                  </p>
                  <h3>{project.name}</h3>
                  <p className="project-summary">{project.problem}</p>
                  <ul className="tags" aria-label="Technologies">
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {project.link && (
                    <a href={project.link.href} target="_blank" rel="noreferrer" className="link">
                      View source <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="more-work"
            data-reveal
          >
            <span className="more-work-icon" aria-hidden="true">
              <Github size={22} />
            </span>
            <span className="more-work-text">
              <strong>See more on GitHub</strong>
              <span>More projects, experiments and the source behind them.</span>
            </span>
            <ArrowUpRight size={22} className="more-work-arrow" />
          </a>
        </section>

        <Experience />

        <SkillStack />

        <section id="about" className="section wrap about">
          <div className="section-head" data-reveal>
            <h2>About me</h2>
          </div>
          <div className="about-body" data-reveal>
            <div className="about-text">
              <p>
                I’m a full stack engineer based in Pune, India, with about two years of building
                software that runs in production. I started on MERN apps and moved deeper into the
                backend: service boundaries, queues, caching and the infrastructure underneath.
              </p>
              <p>
                At GTsetu I lead a small team building a B2B platform: access control, payments,
                real-time chat, search and AI-assisted workflows, deployed on AWS with Docker and
                Jenkins.
              </p>
              <p>
                I care about clear boundaries between services, logs that explain what happened, and
                deployments nobody has to worry about. Right now I’m going deeper on Go, distributed
                systems and system design.
              </p>
            </div>
            <div className="education">
              <h3>Education</h3>
              {education.map((item) => (
                <div key={item.degree} className="edu-item">
                  <p className="edu-degree">{item.degree}</p>
                  <p className="edu-school">{item.school}</p>
                  <p className="edu-dates">{item.dates}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
