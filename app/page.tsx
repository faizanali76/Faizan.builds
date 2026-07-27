"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const projects = [
  {
    id: "001",
    title: "OUTPOST",
    type: "JAVA / AI / PRODUCT",
    year: "2026",
    image: "/assets/work/outpost-overview.png",
    href: "/work/outpost",
    summary:
      "A remote-job intelligence dashboard that filters noise, explains eligibility, and tracks every application.",
  },
  {
    id: "002",
    title: "TX SUPER KIDS",
    type: "MULTI-TENANT / SAAS",
    year: "2025",
    image: "/assets/work/tx-super-kids-teacher.png",
    href: "/work/tx-super-kids",
    summary:
      "A production teacher-onboarding and compliance platform for childcare companies.",
  },
] as const;

const approachItems = [
  {
    id: "001",
    title: "CLEAR COMMUNICATION",
    body: "I keep decisions visible and direct, so everyone knows what is being built, what is done, and what comes next.",
  },
  {
    id: "002",
    title: "CLEAN, MAINTAINABLE CODE",
    body: "I build with structure in mind, so the product stays easy to improve, operate, and scale.",
  },
  {
    id: "003",
    title: "BUILT FOR REAL USE",
    body: "I think beyond the happy path: real workflows, real constraints, and the people who depend on the product.",
  },
  {
    id: "004",
    title: "FAST, STEADY EXECUTION",
    body: "I value momentum without trading away quality. The goal is polished, dependable work that can keep growing.",
  },
] as const;

const services = [
  {
    id: "001",
    title: "PRODUCT ENGINEERING",
    body: "Reliable applications from idea to production, designed around performance, structure, and long-term maintainability.",
  },
  {
    id: "002",
    title: "FRONTEND DEVELOPMENT",
    body: "Responsive interfaces built with careful attention to motion, speed, accessibility, and consistency across devices.",
  },
  {
    id: "003",
    title: "BACKEND SYSTEMS",
    body: "APIs, data models, background jobs, and service boundaries that are clear enough to evolve without becoming fragile.",
  },
  {
    id: "004",
    title: "DESIGN COLLABORATION",
    body: "Working closely with designers and founders to turn early ideas into useful, coherent, production-ready products.",
  },
] as const;

const proofItems = [
  {
    name: "TX SUPER KIDS",
    role: "PRODUCTION PLATFORM",
    body: "MULTI-TENANT TEACHER ONBOARDING, DOCUMENT APPROVAL, EXPIRY REMINDERS, ADOBE FORMS, AND PER-COMPANY DROPBOX STORAGE.",
  },
  {
    name: "OUTPOST",
    role: "SOLO PRODUCT",
    body: "A JAVA AND SPRING BOOT JOB INTELLIGENCE SYSTEM WITH SCHEDULED INGESTION, RULE-BASED FILTERING, LLM ENRICHMENT, AND A REACT WORKSPACE.",
  },
  {
    name: "INNOWI INC.",
    role: "SOFTWARE ENGINEERING INTERN",
    body: "BACKEND SERVICES, JPA DATA ACCESS, CACHING LAYERS, POSTGRESQL, AND MICROSERVICE-ORIENTED SYSTEM DESIGN.",
  },
] as const;

type Project = (typeof projects)[number];

function Script({ children }: { children: React.ReactNode }) {
  return <span className="script">{children}</span>;
}

function LiveClock({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={`clock ${compact ? "clock--compact" : ""}`}>
      <span className="clock__place">◎ LHR</span>
      <span>{time} PKT</span>
    </div>
  );
}

function Mark({
  size = "regular",
  light = false,
}: {
  size?: "regular" | "small";
  light?: boolean;
}) {
  return (
    <span
      className={`mark mark--${size} ${light ? "mark--light" : ""}`}
      aria-label="Faizan"
    >
      <span>FAI</span>
      <span>
        Z<Script>an</Script>
      </span>
    </span>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a href="#hero" aria-label="Back to top">
        <Mark size="small" light />
      </a>
      <nav aria-label="Primary navigation">
        <a href="#work">+ WORK</a>
        <a href="#about">+ ABOUT</a>
        <a href="#services">+ SERVICES</a>
      </nav>
      <a className="header-contact" href="#contact">
        CONTACT <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

function HeroTelevision() {
  return (
    <div className="hero-tv" aria-hidden="true">
      <video
        className="hero-tv__screen"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/assets/media/hero-screen.mp4" type="video/mp4" />
      </video>
      <Image
        className="hero-tv__frame"
        src="/assets/media/tv-footer.avif"
        alt=""
        fill
        priority
        unoptimized
        sizes="414px"
      />
    </div>
  );
}

function ScrollFillText({
  text,
  className = "",
  characterClass = "fill-char",
}: {
  text: string;
  className?: string;
  characterClass?: string;
}) {
  return (
    <p className={`scroll-fill ${className}`} aria-label={text}>
      {text.split(" ").map((word, wordIndex, words) => (
        <span className="fill-word" key={`${word}-${wordIndex}`}>
          {Array.from(word).map((character, characterIndex) => (
            <span
              className={characterClass}
              aria-hidden="true"
              key={`${character}-${characterIndex}`}
            >
              {character}
            </span>
          ))}
          {wordIndex < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  return (
    <a
      className="project-visual"
      href={project.href}
      aria-label={`Read the ${project.title} case study`}
    >
      <Image
        key={project.image}
        src={project.image}
        alt={`${project.title} interface`}
        fill
        unoptimized
        sizes="(max-width: 900px) 100vw, 58vw"
      />
      <span className="project-visual__noise" aria-hidden="true" />
      <span className="project-visual__meta">
        <span>{project.id}</span>
        <span>{project.type}</span>
        <span>VIEW CASE STUDY ↗</span>
      </span>
    </a>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const [workMode, setWorkMode] = useState<"column" | "list">("column");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isMobile = window.matchMedia("(max-width: 900px)").matches;
    const loader = loaderRef.current;
    const counter = counterRef.current;
    const hasSeenIntro = window.sessionStorage.getItem(
      "faizan-portfolio-intro-v2",
    );

    const lenis = new Lenis({
      lerp: reduceMotion ? 1 : 0.085,
      smoothWheel: !reduceMotion,
      wheelMultiplier: 0.9,
    });
    const onTick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const boundLinks = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    );
    const linkCleanup = boundLinks.map((link) => {
      const click = (event: MouseEvent) => {
        const target = link.getAttribute("href");
        if (!target || target === "#") return;
        const element = document.querySelector<HTMLElement>(target);
        if (!element) return;
        event.preventDefault();
        lenis.scrollTo(element, { offset: 0 });
      };
      link.addEventListener("click", click);
      return () => link.removeEventListener("click", click);
    });

    const context = gsap.context(() => {
      gsap.set(".hero-letter", { yPercent: 112 });
      gsap.set(".hero-tv", {
        clipPath: "inset(100% 0 0 0)",
        y: 24,
      });
      gsap.set(".hero-meta", { autoAlpha: 0, y: 10 });

      const revealHero = () => {
        gsap
          .timeline()
          .to(".hero-letter", {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.055,
            ease: "expo.out",
          })
          .to(
            ".hero-tv",
            {
              clipPath: "inset(0% 0 0 0)",
              y: 0,
              duration: 0.95,
              ease: "power4.inOut",
            },
            "-=.58",
          )
          .to(
            ".hero-meta",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.07,
              ease: "power3.out",
            },
            "-=.42",
          );
      };

      if (reduceMotion || hasSeenIntro || !loader || !counter) {
        gsap.set(loader, { display: "none" });
        revealHero();
      } else {
        document.documentElement.classList.add("is-loading");
        const progress = { value: 0 };
        const loading = gsap.timeline({
          onComplete: () => {
            document.documentElement.classList.remove("is-loading");
            window.sessionStorage.setItem(
              "faizan-portfolio-intro-v2",
              "seen",
            );
            revealHero();
          },
        });
        [
          [9, 0.3],
          [21, 0.36],
          [38, 0.28],
          [51, 0.48],
          [68, 0.32],
          [84, 0.38],
          [94, 0.26],
          [100, 0.2],
        ].forEach(([value, duration]) => {
          loading.to(progress, {
            value,
            duration,
            ease: "power1.inOut",
            onUpdate: () => {
              counter.textContent = `${String(
                Math.round(progress.value),
              ).padStart(2, "0")}%`;
            },
          });
        });
        loading.to(loader, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.82,
          ease: "power4.inOut",
        });
      }

      if (!reduceMotion) {
        gsap.to(".fill-char", {
          opacity: 1,
          color: "#242424",
          stagger: 0.012,
          ease: "none",
          scrollTrigger: {
            trigger: ".intro-copy",
            start: "top 78%",
            end: "bottom 38%",
            scrub: 0.85,
          },
        });

        gsap.from(".works-title__part", {
          yPercent: 108,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".works-title",
            start: "top 82%",
          },
        });

        gsap.fromTo(
          ".work-browser",
          { clipPath: "inset(100% 0 0 0)", y: 30 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1,
            ease: "power4.inOut",
            scrollTrigger: {
              trigger: ".work-browser",
              start: "top 88%",
            },
          },
        );

        gsap.from(".approach-card", {
          y: 90,
          autoAlpha: 0,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".approach-stage",
            start: "top 66%",
            end: "center 46%",
            scrub: 0.8,
          },
        });

        if (!isMobile) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: ".services",
                start: "top top",
                end: "bottom bottom",
                scrub: 0.8,
              },
            })
            .to(".services-intro", {
              scale: 0.9,
              rotate: 2,
              autoAlpha: 0,
              ease: "power2.inOut",
            })
            .fromTo(
              ".services-details",
              { autoAlpha: 0, y: 70 },
              { autoAlpha: 1, y: 0, ease: "power3.out" },
              "<.18",
            );
        }

        gsap.from(".service-row", {
          y: 28,
          autoAlpha: 0,
          stagger: 0.09,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".service-list",
            start: "top 78%",
          },
        });

        gsap.to(".about-fill-char", {
          opacity: 1,
          color: "#e0e0dc",
          stagger: 0.009,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-role-copy",
            start: "top 76%",
            end: "bottom 42%",
            scrub: 0.8,
          },
        });

        gsap.from(".contact-line > span", {
          yPercent: 112,
          stagger: 0.09,
          duration: 0.8,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".contact-title",
            start: "top 68%",
          },
        });

        gsap.from(".proof-stage", {
          y: 90,
          scale: 0.97,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".proof",
            start: "top 72%",
            end: "top 12%",
            scrub: 0.75,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: reduceMotion ? 0 : 28,
          autoAlpha: 0,
          duration: reduceMotion ? 0.01 : 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
          },
        });
      });
    }, root);

    return () => {
      linkCleanup.forEach((cleanup) => cleanup());
      context.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${data.get("name") || "a new collaborator"}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get(
        "email",
      )}\nBudget: ${data.get("budget")}\n\nProject:\n${data.get("project")}`,
    );
    window.location.href = `mailto:faizanalimu8@gmail.com?subject=${subject}&body=${body}`;
  };

  const active = projects[activeProject];

  return (
    <main ref={rootRef} id="main">
      <div className="preloader" ref={loaderRef} aria-live="polite">
        <video autoPlay muted loop playsInline preload="auto">
          <source src="/assets/media/hero-tv.mp4" type="video/mp4" />
        </video>
        <span className="preloader__shade" aria-hidden="true" />
        <span className="preloader__counter" ref={counterRef}>
          00%
        </span>
      </div>

      <Header />

      <section id="hero" className="hero">
        <h1 className="hero-title" aria-label="Faizan">
          <span className="mask hero-title__line">
            {"FAI".split("").map((letter, index) => (
              <span className="hero-letter" key={`${letter}-${index}`}>
                {letter}
              </span>
            ))}
          </span>
          <span className="mask hero-title__line hero-title__line--second">
            <span className="hero-letter">Z</span>
            <span className="hero-letter hero-letter--script">an</span>
          </span>
        </h1>

        <HeroTelevision />

        <div className="hero-meta hero-meta--clock">
          <LiveClock />
        </div>
        <p className="hero-meta hero-meta--role">
          SOFTWARE ENGINEER
          <br />
          FOCUSED ON BUILDING
          <br />
          CALM, USABLE PRODUCTS.
        </p>
      </section>

      <section className="intro" id="intro">
        <div className="intro-copy">
          <ScrollFillText text="I DESIGN AND DEVELOP DIGITAL TOOLS WITH AN EMPHASIS ON CLARITY, PERFORMANCE, AND RESTRAINT. CURRENTLY WORKING ON PRODUCTS THAT VALUE LONG-TERM THINKING OVER QUICK WINS." />
        </div>
        <p className="section-kicker">
          ■ [BASED IN LAHORE // WORKING GLOBALLY]
        </p>
        <div className="intro-grid" aria-hidden="true">
          {Array.from({ length: 25 }).map((_, index) => (
            <span key={index}>+</span>
          ))}
        </div>
      </section>

      <section id="work" className="works">
        <p className="works-note">
          A FEW PROJECTS I&apos;VE
          <br />
          WORKED ON RECENTLY.
        </p>

        <h2 className="works-title" aria-label="Selected works">
          <span className="mask">
            <span className="works-title__part">
              S<Script>E</Script>LECTED
            </span>
          </span>
          <span className="mask works-title__second">
            <span className="works-title__part">
              W<Script>O</Script>RKS
            </span>
          </span>
        </h2>

        <div className="view-toggle" aria-label="Project view">
          <button
            type="button"
            className={workMode === "column" ? "is-active" : ""}
            onClick={() => setWorkMode("column")}
          >
            [COLUMN]
          </button>
          <button
            type="button"
            className={workMode === "list" ? "is-active" : ""}
            onClick={() => setWorkMode("list")}
          >
            [LIST]
          </button>
        </div>

        <div className={`work-browser work-browser--${workMode}`}>
          <div className="work-list" aria-label="Selected work">
            {projects.map((project, index) => (
              <a
                className={index === activeProject ? "is-active" : ""}
                key={project.id}
                href={project.href}
                onMouseEnter={() => setActiveProject(index)}
                onFocus={() => setActiveProject(index)}
              >
                <span>{project.id}</span>
                <strong>{project.title}</strong>
                <small>{project.type}</small>
                <em>{project.year}</em>
              </a>
            ))}
          </div>
          <ProjectVisual project={active} />
        </div>

        <div className="work-contact">
          <span>AVAILABLE FOR COLLABORATION</span>
          <a href="mailto:faizanalimu8@gmail.com">
            FAIZANALIMU8@GMAIL.COM ↗
          </a>
        </div>
      </section>

      <section id="approach" className="approach">
        <div className="approach-stage">
          <h2 className="approach-title">
            APPR<Script>O</Script>ACH
          </h2>
          <div className="approach-stack">
            {approachItems.map((item) => (
              <article className="approach-card" key={item.id}>
                <div className="approach-card__bar" aria-hidden="true">
                  <i />
                  <i />
                </div>
                <span>{item.id}</span>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <p className="approach-statement">
            I CARE ABOUT BUILDING PRODUCTS
            <br />
            THAT ARE RELIABLE, EASY TO USE,
            <br />
            AND EASY TO MAINTAIN.
          </p>
        </div>
      </section>

      <section id="services" className="services">
        <div className="services-stage">
          <div className="services-intro" aria-hidden="true">
            <video autoPlay muted loop playsInline preload="metadata">
              <source src="/assets/media/services-motion.mp4" type="video/mp4" />
            </video>
            <div className="services-orbit">
              <span />
              <span />
              <span />
              <i />
            </div>
            <div className="services-track">
              <span />
              <span />
              <span />
              <span />
            </div>
            <h2>
              S<Script>E</Script>RVICE<Script>S</Script>
            </h2>
            <small>[COME & HELP]</small>
          </div>

          <div className="services-details">
            <div className="services-copy">
              <span>[HOW I HELP]</span>
              <h3>I TAKE ON A LIMITED NUMBER OF PROJECTS EACH YEAR.</h3>
              <h3 className="services-copy__muted">
                MOSTLY FOCUSED ON BUILDING AND IMPROVING DIGITAL PRODUCTS THAT
                NEED CLARITY, STRUCTURE, AND THOUGHTFUL EXECUTION.
              </h3>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.id}>
                  <span>{service.id}</span>
                  <strong>{service.title}</strong>
                  <p>{service.body}</p>
                </article>
              ))}
            </div>
            <div className="services-cta">
              <span>HAVE A PROJECT?</span>
              <a href="#contact">LET&apos;S CHAT ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <h2 className="about-heading" aria-label="About">
          <span>A</span>
          <Script>BOU</Script>
          <span>T</span>
        </h2>
        <div className="about-code">-- &#123;&ldquo;HELLO WORLD&rdquo;&#125;</div>
        <div className="about-intro">
          <span>I&apos;M</span>
          <strong>FAIZAN ALI</strong>
        </div>
        <div className="about-role-copy">
          <ScrollFillText
            className="about-role"
            characterClass="about-fill-char"
            text="I'M A BACKEND-FOCUSED FULL-STACK SOFTWARE ENGINEER WORKING ACROSS PRODUCT DEVELOPMENT AND SYSTEM DESIGN."
          />
        </div>
        <div className="philosophy" data-reveal>
          <span>[PHILOSOPHY]</span>
          <h3>
            I ENJOY SIMPLIFYING COMPLEX IDEAS AND TURNING THEM INTO TOOLS PEOPLE
            CAN ACTUALLY USE.
          </h3>
          <h3 className="philosophy__muted">
            MY WORK SITS BETWEEN ENGINEERING AND DESIGN - WHERE STRUCTURE
            MATTERS JUST AS MUCH AS EXPERIENCE.
          </h3>
        </div>
        <div className="about-stack">
          <span>[CORE STACK]</span>
          <div>
            {[
              "JAVA",
              "SPRING BOOT",
              "NEXT.JS",
              "POSTGRESQL",
              "SUPABASE",
              "REDIS",
            ].map((item) => (
              <strong key={item}>{item}</strong>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-title">
          <span className="contact-kicker">[LET&apos;S TALK]</span>
          <h2 aria-label="Good product starts with good collaboration">
            <span className="mask contact-line">
              <span>
                G<Script>oo</Script>D PRODUCT
              </span>
            </span>
            <span className="mask contact-line">
              <span>STARTS WITH</span>
            </span>
            <span className="mask contact-line">
              <span>
                GOOD COLLA<Script>BO</Script>RATI<Script>ON</Script>
              </span>
            </span>
          </h2>
        </div>

        <div className="contact-form-wrap">
          <form onSubmit={submitContact}>
            <label>
              <span>NAME*</span>
              <input name="name" placeholder="YOUR NAME" required />
            </label>
            <label>
              <span>EMAIL*</span>
              <input
                name="email"
                type="email"
                placeholder="YOU@EMAIL.COM"
                required
              />
            </label>
            <label className="contact-form__project">
              <span>WHAT ARE YOU BUILDING?*</span>
              <textarea
                name="project"
                placeholder="DESCRIBE YOUR PROJECT IN A FEW WORDS"
                required
              />
            </label>
            <fieldset>
              <legend>BUDGET (USD)*</legend>
              {["LESS THAN $5K", "$5K-$10K", "$10K+"].map((budget) => (
                <label key={budget}>
                  <input type="radio" name="budget" value={budget} required />
                  <span>{budget}</span>
                </label>
              ))}
            </fieldset>
            <button className="submit-button" type="submit">
              START CONVERSATION ↗
            </button>
          </form>
        </div>

        <div className="proof">
          <div className="proof-stage">
            <video
              className="proof-film"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/assets/media/hero-tv.mp4" type="video/mp4" />
            </video>
            <div className="proof-shade" aria-hidden="true" />

            <div className="proof-content">
              <h3>CLIENT PROOF</h3>
              <div className="credits-window">
                <div className="credits-track">
                  {[...proofItems, ...proofItems].map((item, index) => (
                    <article key={`${item.name}-${index}`}>
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.role}</span>
                      </div>
                      <p>{item.body}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="proof-links">
                <a href="https://github.com/faizanali76">+ GITHUB</a>
                <a href="https://www.linkedin.com/in/m-faizan-044-ali/">
                  + LINKEDIN
                </a>
                <a href="/work/outpost">+ OUTPOST</a>
                <a href="mailto:faizanalimu8@gmail.com">+ EMAIL</a>
              </div>

              <div className="proof-bottom">
                <LiveClock compact />
                <span className="proof-copyright">
                  ©{new Date().getFullYear()}
                </span>
              </div>
            </div>

            <Image
              className="proof-frame"
              src="/assets/media/footer-tv.png"
              alt=""
              fill
              unoptimized
              priority={false}
              sizes="100vw"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
