"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const projects = [
  {
    id: "001",
    title: "FULL-STACK PLATFORM",
    type: "PRODUCT ENGINEERING",
    year: "2026",
    variant: "terrain",
  },
  {
    id: "002",
    title: "AI WORKSPACE",
    type: "AI / INTERFACE",
    year: "2026",
    variant: "signal",
  },
  {
    id: "003",
    title: "DATA PIPELINE",
    type: "SYSTEMS / BACKEND",
    year: "2025",
    variant: "mesh",
  },
  {
    id: "004",
    title: "MOBILE PRODUCT",
    type: "PRODUCT DEVELOPMENT",
    year: "2025",
    variant: "orbit",
  },
  {
    id: "005",
    title: "SYSTEM DASHBOARD",
    type: "DATA / VISUALIZATION",
    year: "2025",
    variant: "matrix",
  },
  {
    id: "006",
    title: "AUTOMATION LAB",
    type: "TOOLS / INFRASTRUCTURE",
    year: "2024",
    variant: "console",
  },
] as const;

const approachItems = [
  {
    id: "001",
    title: "CLEAR COMMUNICATION",
    body: "I keep things simple and direct, so everyone knows what is being built, what is done, and what comes next.",
  },
  {
    id: "002",
    title: "CLEAN, MAINTAINABLE CODE",
    body: "I build with structure in mind, so the product stays easy to improve, operate, and scale.",
  },
  {
    id: "003",
    title: "BUILT FOR REAL USE",
    body: "I think beyond the screen—through real workflows, edge cases, constraints, and the people using the product.",
  },
  {
    id: "004",
    title: "FAST, STEADY EXECUTION",
    body: "I value momentum without trading away quality. The goal is work that feels considered, polished, and dependable.",
  },
] as const;

const services = [
  {
    id: "001",
    title: "PRODUCT ENGINEERING",
    body: "Reliable, scalable applications from idea to production—designed around performance, structure, and long-term maintainability.",
  },
  {
    id: "002",
    title: "FRONTEND DEVELOPMENT",
    body: "Responsive interfaces built with close attention to detail, motion, speed, accessibility, and consistency across devices.",
  },
  {
    id: "003",
    title: "DESIGN COLLABORATION",
    body: "Working closely with designers and founders to turn early ideas into useful, coherent products.",
  },
  {
    id: "004",
    title: "SYSTEMS & ARCHITECTURE",
    body: "Structuring codebases and services that can grow without becoming fragile—making future changes easier, not harder.",
  },
] as const;

const testimonials = [
  {
    name: "PRODUCT PARTNER",
    role: "FOUNDER",
    quote:
      "FAIZAN BRINGS ENGINEERING CLARITY TO AMBIGUOUS PRODUCT PROBLEMS AND KEEPS THE WORK MOVING WITHOUT LOSING THE DETAILS.",
  },
  {
    name: "DESIGN PARTNER",
    role: "PRODUCT DESIGNER",
    quote:
      "HE CARES ABOUT THE LAST TEN PERCENT—THE INTERACTION, THE EDGE CASE, AND THE SMALL DECISION THAT MAKES A PRODUCT FEEL FINISHED.",
  },
  {
    name: "TECHNICAL PARTNER",
    role: "ENGINEERING LEAD",
    quote:
      "THOUGHTFUL, RELIABLE, AND EASY TO WORK WITH. HE CAN OWN A FEATURE END TO END AND LEAVE THE SYSTEM BETTER THAN HE FOUND IT.",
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
      <span className="clock__place">◉ LHR</span>
      <span>{time} PKT</span>
    </div>
  );
}

function ProjectArtwork({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <div
      className={`project-art project-art--${project.variant} ${
        compact ? "project-art--compact" : ""
      }`}
      aria-hidden="true"
    >
      <div className="art__topline">
        <span>FAIZAN / LAB</span>
        <span>{project.id}</span>
        <span>LIVE SYSTEM</span>
      </div>
      <div className="art__sidebar">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="art__terrain">
        <div className="art__orb" />
        <div className="art__grid" />
        <div className="art__signal" />
      </div>
      <div className="art__readout">
        <strong>{project.title}</strong>
        <span>{project.type}</span>
        <div className="art__bars">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

function Television({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div className={`television ${className}`} aria-hidden="true">
      <Image
        src="/assets/tv-hero.webp"
        alt=""
        fill
        unoptimized
        priority
        sizes="(max-width: 900px) 88vw, 43vw"
      />
      <div className="television__screen">
        <ProjectArtwork project={project} compact />
        <span className="television__scan" />
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="mini-logo" href="#hero" aria-label="Back to top">
        <span>FAI</span>
        <span>
          Z<Script>an</Script>
        </span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="#work">＋ WORK</a>
        <a href="#about">＋ ABOUT</a>
        <a href="#services">＋ SERVICES</a>
      </nav>
      <a className="header-contact" href="#contact">
        CONTACT ↗
      </a>
    </header>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const [workMode, setWorkMode] = useState<"column" | "list">("column");
  const [testimonial, setTestimonial] = useState(0);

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
      "faizan-portfolio-intro",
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

    root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
      const click = (event: MouseEvent) => {
        const target = link.getAttribute("href");
        if (!target || target === "#") return;
        const element = document.querySelector(target);
        if (!element) return;
        event.preventDefault();
        lenis.scrollTo(element as HTMLElement, { offset: 0 });
      };
      link.addEventListener("click", click);
      link.dataset.bound = "true";
      (link as HTMLAnchorElement & { cleanup?: () => void }).cleanup = () =>
        link.removeEventListener("click", click);
    });

    const context = gsap.context(() => {
      gsap.set(".hero-letter", { yPercent: 112 });
      gsap.set(".hero-television", {
        clipPath: "inset(100% 0 0 0)",
        y: 40,
      });
      gsap.set(".hero-meta", { autoAlpha: 0, y: 12 });

      const revealHero = () => {
        gsap
          .timeline()
          .to(".hero-letter", {
            yPercent: 0,
            duration: 1.05,
            stagger: 0.065,
            ease: "expo.out",
          })
          .to(
            ".hero-television",
            {
              clipPath: "inset(0% 0 0 0)",
              y: 0,
              duration: 1,
              ease: "power4.inOut",
            },
            "-=.65",
          )
          .to(
            ".hero-meta",
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=.5",
          );
      };

      if (reduceMotion || hasSeenIntro || !loader || !counter) {
        gsap.set(loader, { display: "none" });
        revealHero();
      } else {
        document.documentElement.classList.add("is-loading");
        const progress = { value: 0 };
        gsap
          .timeline({
            onComplete: () => {
              document.documentElement.classList.remove("is-loading");
              window.sessionStorage.setItem("faizan-portfolio-intro", "seen");
              revealHero();
            },
          })
          .to(progress, {
            value: 100,
            duration: 2.6,
            ease: "power1.inOut",
            snap: { value: 1 },
            onUpdate: () => {
              if (counter) {
                counter.textContent = `${String(
                  Math.round(progress.value),
                ).padStart(2, "0")}%`;
              }
            },
          })
          .to(
            ".preloader__tv",
            { scale: 1.055, duration: 2.6, ease: "sine.inOut" },
            0,
          )
          .to(loader, {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.85,
            ease: "power4.inOut",
          });
      }

      if (!reduceMotion && !isMobile) {
        ScrollTrigger.create({
          trigger: ".hero-scroll",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const next = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length),
            );
            setActiveProject(next);
          },
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".hero-scroll",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.75,
            },
          })
          .to(".hero-title", { yPercent: -9, scale: 0.965, ease: "none" }, 0)
          .to(
            ".hero-television",
            { yPercent: -8, scale: 1.06, ease: "none" },
            0,
          )
          .to(".hero-meta", { yPercent: -22, ease: "none" }, 0);

        gsap.fromTo(
          ".intro-line",
          { xPercent: 12 },
          {
            xPercent: -34,
            ease: "none",
            scrollTrigger: {
              trigger: ".intro",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );

        gsap.from(".works-title-part", {
          yPercent: 105,
          autoAlpha: 0,
          stagger: 0.08,
          ease: "power4.out",
          duration: 0.9,
          scrollTrigger: {
            trigger: ".works-stage",
            start: "top 68%",
          },
        });

        gsap.fromTo(
          ".work-visual",
          { clipPath: "inset(100% 0 0 0)", scale: 0.96 },
          {
            clipPath: "inset(0% 0 0 0)",
            scale: 1,
            ease: "power4.inOut",
            scrollTrigger: {
              trigger: ".works-stage",
              start: "top 30%",
              end: "top -30%",
              scrub: 0.7,
            },
          },
        );

        gsap.from(".approach-card", {
          y: 120,
          x: (index) => (index % 2 === 0 ? 80 : -80),
          rotate: (index) => (index % 2 === 0 ? 3 : -3),
          autoAlpha: 0,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".approach-stage",
            start: "top 42%",
            end: "top -35%",
            scrub: 0.8,
          },
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".services",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.8,
            },
          })
          .to(".services-visual", {
            scale: 0.82,
            rotate: 5,
            autoAlpha: 0,
            ease: "power2.inOut",
          })
          .fromTo(
            ".services-details",
            { autoAlpha: 0, y: 80 },
            { autoAlpha: 1, y: 0, ease: "power3.out" },
            "<.25",
          )
          .from(
            ".service-row",
            { y: 40, autoAlpha: 0, stagger: 0.1, ease: "power2.out" },
            "<.1",
          );

        gsap.from(".about-word", {
          yPercent: 115,
          autoAlpha: 0,
          stagger: 0.035,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".about",
            start: "top 62%",
          },
        });

        gsap.fromTo(
          ".portrait",
          { clipPath: "inset(100% 0 0 0)", scale: 1.12 },
          {
            clipPath: "inset(0% 0 0 0)",
            scale: 1,
            ease: "power4.inOut",
            scrollTrigger: {
              trigger: ".about",
              start: "top 35%",
              end: "center center",
              scrub: 0.8,
            },
          },
        );

        gsap.from(".contact-word > span", {
          yPercent: 120,
          stagger: 0.08,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".contact-title",
            start: "top 52%",
          },
        });

        gsap.from(".footer-tv", {
          y: 150,
          scale: 0.92,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".proof",
            start: "top 55%",
            end: "top 5%",
            scrub: 0.8,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: reduceMotion ? 0 : 32,
          autoAlpha: 0,
          duration: reduceMotion ? 0.01 : 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
          },
        });
      });
    }, root);

    const testimonialTimer = window.setInterval(
      () => setTestimonial((current) => (current + 1) % testimonials.length),
      5200,
    );

    return () => {
      window.clearInterval(testimonialTimer);
      root
        .querySelectorAll<HTMLAnchorElement>('a[data-bound="true"]')
        .forEach((link) =>
          (
            link as HTMLAnchorElement & { cleanup?: () => void }
          ).cleanup?.(),
        );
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
    window.location.href = `mailto:hello@faizan.dev?subject=${subject}&body=${body}`;
  };

  return (
    <main ref={rootRef} id="main">
      <div className="preloader" ref={loaderRef} aria-live="polite">
        <Image
          className="preloader__tv"
          src="/assets/tv-preloader.webp"
          alt=""
          fill
          unoptimized
          priority
          sizes="100vw"
        />
        <span className="preloader__counter" ref={counterRef}>
          00%
        </span>
      </div>

      <Header />

      <section id="hero" className="hero-scroll">
        <div className="hero-stage">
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

          <Television
            project={projects[activeProject]}
            className="hero-television"
          />

          <div className="hero-meta hero-meta--clock">
            <LiveClock />
          </div>
          <p className="hero-meta hero-meta--role">
            SOFTWARE ENGINEER
            <br />
            BUILDING CALM, USEFUL
            <br />
            DIGITAL PRODUCTS.
          </p>
          <p className="hero-meta hero-meta--scroll">SCROLL TO EXPLORE ↓</p>
        </div>
      </section>

      <section className="intro" id="intro">
        <div className="intro-line" aria-label="What I do">
          <span>I DESIGN AND DEVELOP DIGITAL TOOLS WITH AN EMPHASIS ON</span>
          <span>CLARITY, PERFORMANCE, AND RESTRAINT.</span>
          <span>CURRENTLY WORKING ON PRODUCTS THAT VALUE LONG-TERM</span>
          <span>THINKING OVER QUICK WINS.</span>
        </div>
        <div className="intro-grid" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, index) => (
            <span key={index}>＋</span>
          ))}
        </div>
        <p className="section-kicker">
          ■ [BASED IN LAHORE // WORKING GLOBALLY]
        </p>
      </section>

      <section id="work" className="works">
        <div className="works-stage">
          <p className="works-note">
            A FEW PROJECTS I&apos;VE
            <br />
            WORKED ON RECENTLY.
          </p>

          <h2 className="works-title" aria-label="Selected works">
            <span className="mask">
              <span className="works-title-part">
                S<Script>E</Script>LECTED
              </span>
            </span>
            <span className="mask works-title__second">
              <span className="works-title-part">
                W<Script>O</Script>RKS
              </span>
            </span>
          </h2>

          <div className={`work-browser work-browser--${workMode}`}>
            <div className="work-list" role="list" aria-label="Selected work">
              {projects.map((project, index) => (
                <button
                  className={index === activeProject ? "is-active" : ""}
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setActiveProject(index)}
                  onFocus={() => setActiveProject(index)}
                  onClick={() => setActiveProject(index)}
                >
                  <span>{project.id}</span>
                  <strong>{project.title}</strong>
                  <small>{project.type}</small>
                  <em>{project.year}</em>
                </button>
              ))}
            </div>
            <div className="work-visual">
              <ProjectArtwork project={projects[activeProject]} />
            </div>
          </div>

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

          <div className="work-contact">
            <span>AVAILABLE FOR COLLABORATION</span>
            <a href="#contact">HELLO@FAIZAN.DEV ↗</a>
          </div>
        </div>
      </section>

      <section id="approach" className="approach">
        <div className="approach-stage">
          <h2 className="approach-title">
            APPR<Script>O</Script>ACH
          </h2>
          <p className="approach-statement">
            I CARE ABOUT BUILDING PRODUCTS
            <br />
            THAT ARE RELIABLE, EASY TO USE,
            <br />
            AND EASY TO MAINTAIN.
          </p>
          <div className="approach-cards">
            {approachItems.map((item) => (
              <article className="approach-card" key={item.id}>
                <span>{item.id}</span>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="services-stage">
          <div className="services-visual" aria-hidden="true">
            <div className="services-orbit">
              <span />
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
              S<Script>E</Script>RVICES
            </h2>
            <small>[COME & HELP]</small>
          </div>

          <div className="services-details">
            <div className="services-copy">
              <span>[HOW I HELP]</span>
              <h3>I TAKE ON A LIMITED NUMBER OF PROJECTS EACH YEAR.</h3>
              <p>
                MOSTLY FOCUSED ON BUILDING AND IMPROVING DIGITAL PRODUCTS THAT
                NEED CLARITY, STRUCTURE, AND THOUGHTFUL EXECUTION.
              </p>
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
        <div className="about-stage">
          <div className="about-heading">
            <span className="about-word">A</span>
            <span className="about-word">
              <Script>BOU</Script>
            </span>
            <span className="about-word">T</span>
          </div>
          <div className="about-code">-- &#123;“HELLO WORLD”&#125;</div>
          <div className="about-intro">
            <span>I&apos;M</span>
            <strong>FAIZAN</strong>
          </div>
          <p className="about-role">
            I&apos;M A SOFTWARE ENGINEER
            <br />
            WORKING ACROSS PRODUCT
            <br />
            DEVELOPMENT AND SYSTEMS
            <br />
            DESIGN.
          </p>
          <figure className="portrait">
            <Image
              src="/assets/faizan.webp"
              alt="Faizan, a software engineer based in Lahore, Pakistan"
              fill
              unoptimized
              sizes="(max-width: 900px) 76vw, 26vw"
            />
          </figure>
          <div className="philosophy">
            <span>[PHILOSOPHY]</span>
            <h3>
              I ENJOY SIMPLIFYING COMPLEX IDEAS AND TURNING THEM INTO TOOLS
              PEOPLE CAN ACTUALLY USE.
            </h3>
            <p>
              MY WORK SITS SOMEWHERE BETWEEN ENGINEERING AND DESIGN—WHERE
              STRUCTURE MATTERS JUST AS MUCH AS EXPERIENCE.
            </p>
          </div>
          <p className="about-clients">COLLABORATIONS [OPEN]</p>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-title">
          <span className="contact-kicker">[LET&apos;S TALK]</span>
          <h2 aria-label="Good product starts with good collaboration">
            {[
              ["G", "OO", "D"],
              ["PRODUCT"],
              ["STARTS", "WITH"],
              ["GOOD"],
              ["COLLA", "BO", "RATI", "ON"],
            ].map((line, index) => (
              <span className="mask contact-word" key={index}>
                <span>
                  {line.map((part, partIndex) =>
                    ["OO", "BO", "RATI", "ON"].includes(part) ? (
                      <Script key={`${part}-${partIndex}`}>{part}</Script>
                    ) : (
                      <span key={`${part}-${partIndex}`}>{part} </span>
                    ),
                  )}
                </span>
              </span>
            ))}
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
              {["LESS THAN $5K", "$5K–$10K", "$10K+"].map((budget) => (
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
          <div className="footer-tv">
            <Image
              src="/assets/tv-footer.webp"
              alt=""
              fill
              unoptimized
              sizes="(max-width: 900px) 170vw, 112vw"
            />
            <div className="footer-tv__screen">
              <span>CLIENT PROOF</span>
              <div className="testimonial" key={testimonial}>
                <small>{testimonials[testimonial].name}</small>
                <em>{testimonials[testimonial].role}</em>
                <p>{testimonials[testimonial].quote}</p>
              </div>
              <div className="testimonial-progress">
                {testimonials.map((_, index) => (
                  <button
                    type="button"
                    aria-label={`Show testimonial ${index + 1}`}
                    className={index === testimonial ? "is-active" : ""}
                    onClick={() => setTestimonial(index)}
                    key={index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <footer>
          <div className="footer-top">
            <a className="mini-logo mini-logo--footer" href="#hero">
              <span>FAI</span>
              <span>
                Z<Script>an</Script>
              </span>
            </a>
            <a href="#contact">START CONVERSATION ↗</a>
          </div>
          <div className="footer-links">
            <a href="#contact">＋ GITHUB</a>
            <a href="#contact">＋ LINKEDIN</a>
            <a href="#contact">＋ X/TWITTER</a>
            <a href="mailto:hello@faizan.dev">＋ EMAIL</a>
          </div>
          <div className="footer-bottom">
            <LiveClock compact />
            <span>©{new Date().getFullYear()} FAIZAN</span>
            <span>LAHORE, PAKISTAN</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
