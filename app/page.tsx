"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const projects = [
  {
    id: "001",
    title: "ENGRAM",
    type: "AI AGENTS / DEV TOOL",
    year: "2026",
    image: "/assets/work/engram-cover.webp",
    imageFit: "cover",
    href: "/work/engram",
    summary:
      "A shared, visual project memory that connected AI coding tools read from and write to.",
  },
  {
    id: "002",
    title: "SEO BRAIN",
    type: "RAG / AI SEARCH",
    year: "2026",
    image: "/assets/work/seo-brain-cover.webp",
    imageFit: "cover",
    href: "/work/seo-brain",
    summary:
      "An SEO strategist that cites practitioners' own research and grades the evidence behind it.",
  },
  {
    id: "003",
    title: "CONTENT FUNNEL",
    type: "AI PIPELINE / SAAS",
    year: "2026",
    image: "/assets/work/content-funnel-cover.webp",
    imageFit: "cover",
    href: "/work/content-funnel",
    summary:
      "A researched, independently reviewed, and measured alternative to one-prompt AI articles.",
  },
  {
    id: "004",
    title: "OUTPOST",
    type: "JAVA / AI / PRODUCT",
    year: "2026",
    image: "/assets/work/outpost-cover.webp",
    imageFit: "cover",
    href: "/work/outpost",
    summary:
      "A remote-job intelligence dashboard that filters noise, explains eligibility, and tracks every application.",
  },
  {
    id: "005",
    title: "TX SUPER KIDS",
    type: "MULTI-TENANT / SAAS",
    year: "2025",
    image: "/assets/work/tx-super-kids-teacher.png",
    imageFit: "contain",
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
    name: "MANOLO HOFMANN",
    role: "HOFFMAN CONSTRUCTION / NEW ZEALAND",
    body: "DESIGNED AND DELIVERED HOFFMAN-CONSTRUCTION-LTD.COM, TURNING A CONSTRUCTION BUSINESS'S SERVICES AND CREDIBILITY INTO A CLEAR, CONVERSION-READY WEB PRESENCE.",
  },
  {
    name: "DAREN KEE",
    role: "FOUNDER / OC MARKETING / CHICAGO",
    body: "PARTNERED INSIDE HIS AGENCY ON CLIENT-FACING WEB WORK, BRINGING DEPENDABLE DEVELOPMENT, FAST ITERATION, AND CAREFUL DELIVERY TO THE TEAM.",
  },
  {
    name: "RAJESH NIMALA",
    role: "TX SUPER KIDS + TX ROOFERS / TEXAS",
    body: "BUILT PRODUCTION ONBOARDING AND COMPLIANCE WORKFLOWS FOR TX SUPER KIDS AND CONTRIBUTED TO THE TX ROOFERS WEB PRESENCE.",
  },
  {
    name: "MARCUS",
    role: "AI & AUTOMATION",
    body: "DEVELOPED PRACTICAL AI AND AUTOMATION WORKFLOWS THAT REDUCED REPETITIVE WORK AND CONNECTED PRODUCT OPERATIONS MORE INTELLIGENTLY.",
  },
] as const;

const tvSlides = [
  "/assets/tv/engram-brain.webp",
  "/assets/tv/seo-brain.webp",
  "/assets/tv/engram-home.webp",
  "/assets/tv/content-funnel.webp",
] as const;

const tvSlideDuration = 2800;

const instrumentGrid = Array.from({ length: 23 }, (_, index) => 64 + index * 8);

const buildSteps = ["BUILD", "REFINE", "SHIP"] as const;

type Project = (typeof projects)[number];

function Script({ children }: { children: React.ReactNode }) {
  return <span className="script">{children}</span>;
}

const decodeCharacters = "!<>-_\\/[]{}—=+*^?#";

function useDecodeText(label: string) {
  const textRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearInterval(timerRef.current);
    },
    [],
  );

  const decode = () => {
    let iteration = 0;
    window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      if (!textRef.current) return;
      textRef.current.textContent = Array.from(label)
        .map((character, index) => {
          if (character === " ") return " ";
          if (index < iteration) return character;
          return decodeCharacters[
            Math.floor(Math.random() * decodeCharacters.length)
          ];
        })
        .join("");
      iteration += 0.48;
      if (iteration >= label.length) {
        window.clearInterval(timerRef.current);
        textRef.current.textContent = label;
      }
    }, 28);
  };

  return { textRef, decode };
}

function DecodeLink({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const { textRef, decode } = useDecodeText(label);
  return (
    <a
      className={`decode-link ${className}`}
      href={href}
      aria-label={label}
      onMouseEnter={decode}
      onFocus={decode}
    >
      <span ref={textRef} aria-hidden="true">
        {label}
      </span>
    </a>
  );
}

function DecodeButton({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  const { textRef, decode } = useDecodeText(label);
  return (
    <button
      className={`decode-button ${className}`}
      type="submit"
      aria-label={label}
      onMouseEnter={decode}
      onFocus={decode}
    >
      <span ref={textRef} aria-hidden="true">
        {label}
      </span>
    </button>
  );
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
      aria-label="Faizan Ali"
    >
      <span className="mark__main">FZN</span>
      <span className="mark__sub">ALI / 26</span>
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
        <DecodeLink href="#work" label="+ WORK" />
        <DecodeLink href="#about" label="+ ABOUT" />
        <DecodeLink href="#services" label="+ SERVICES" />
      </nav>
      <DecodeLink className="header-contact" href="#contact" label="CONTACT ↗" />
    </header>
  );
}

function HeroTelevision() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setSlide((current) => (current + 1) % tvSlides.length);
      }
    }, tvSlideDuration);
    return () => window.clearInterval(timer);
  }, []);

  const ghost = { backgroundImage: `url(${tvSlides[slide]})` };

  return (
    <div className="hero-tv" aria-hidden="true">
      <div className="hero-tv__screen">
        {tvSlides.map((src, index) => (
          <Image
            className={`hero-tv__slide ${index === slide ? "is-active" : ""}`}
            key={src}
            src={src}
            alt=""
            fill
            unoptimized
            loading="eager"
            sizes="276px"
          />
        ))}
        {/* Remounting on every channel change restarts the glitch. */}
        <span className="hero-tv__glitch" key={slide}>
          <i className="hero-tv__ghost hero-tv__ghost--red" style={ghost} />
          <i className="hero-tv__ghost hero-tv__ghost--cyan" style={ghost} />
          <i className="hero-tv__roll" />
        </span>
        <video
          className="hero-tv__static"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/assets/media/hero-screen.mp4" type="video/mp4" />
        </video>
        <span className="hero-tv__glass" />
      </div>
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

function Instrument() {
  return (
    <svg className="instrument" viewBox="0 0 304 304">
      <g className="instrument__ticks">
        <circle cx="152" cy="152" r="146" pathLength="72" />
      </g>
      <circle className="instrument__line" cx="152" cy="152" r="151" pathLength="1" />
      <rect className="instrument__line" x="45" y="45" width="214" height="214" pathLength="1" />
      <path className="instrument__line" d="M152 1V64" pathLength="1" />
      <path className="instrument__line" d="M303 152H240" pathLength="1" />
      <path className="instrument__line" d="M152 303V240" pathLength="1" />
      <path className="instrument__line" d="M1 152H64" pathLength="1" />
      <g className="instrument__grid">
        {instrumentGrid.map((position) => (
          <path
            className="instrument__cell"
            d={`M64 ${position}H240`}
            pathLength="1"
            key={`row-${position}`}
          />
        ))}
        {instrumentGrid.map((position) => (
          <path
            className="instrument__cell"
            d={`M${position} 64V240`}
            pathLength="1"
            key={`column-${position}`}
          />
        ))}
      </g>
    </svg>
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
      <span className="project-visual__window">
        <span className="project-visual__bar" aria-hidden="true">
          <span>
            <i />
            <i />
            <i />
          </span>
          <em>{project.title.toLowerCase()}.product</em>
        </span>
        <span className="project-visual__viewport">
          <Image
            key={project.image}
            src={project.image}
            alt={`${project.title} interface`}
            fill
            unoptimized
            style={{ objectFit: project.imageFit, objectPosition: project.imageFit === "cover" ? "top" : "center" }}
            sizes="(max-width: 900px) 100vw, 62vw"
          />
        </span>
      </span>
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
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const loader = loaderRef.current;
    const counter = counterRef.current;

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

      if (reduceMotion || !loader || !counter) {
        gsap.set(loader, { display: "none" });
        revealHero();
      } else {
        document.documentElement.classList.add("is-loading");
        const progress = { value: 0 };
        const loading = gsap.timeline({
          onComplete: () => {
            document.documentElement.classList.remove("is-loading");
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
              ).padStart(3, "0")}%`;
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

        gsap.fromTo(
          ".approach-card",
          { y: 125, autoAlpha: 0, scale: 0.965 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            stagger: 0.16,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".approach-stack",
              start: "top 88%",
              end: "bottom 48%",
              scrub: 0.8,
            },
          },
        );

        gsap.to(".approach-fill-char", {
          opacity: 1,
          stagger: 0.01,
          ease: "none",
          scrollTrigger: {
            trigger: ".approach-statement",
            start: "top 84%",
            end: "bottom 54%",
            scrub: 0.8,
          },
        });

        // The page itself switches from paper to night as services arrive.
        root.classList.add("has-motion");
        ScrollTrigger.create({
          trigger: ".services",
          start: "top 58%",
          onEnter: () => root.classList.add("is-night"),
          onLeaveBack: () => root.classList.remove("is-night"),
        });

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: ".services-intro",
              start: "top 78%",
              end: "bottom bottom",
              scrub: 0.7,
            },
          })
          .fromTo(".instrument", { scale: 0.82 }, { scale: 1, duration: 1 }, 0)
          .fromTo(
            ".instrument__line",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.3, stagger: 0.02 },
            0,
          )
          .fromTo(
            ".instrument__cell",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.2, stagger: 0.006 },
            0.08,
          )
          .fromTo(
            ".instrument__grid",
            { rotation: -90, svgOrigin: "152 152" },
            { rotation: 0, svgOrigin: "152 152", duration: 0.9, ease: "power1.inOut" },
            0.05,
          )
          .fromTo(
            ".services-ruler__fill",
            { scaleX: 0 },
            { scaleX: 1, duration: 0.75 },
            0.15,
          )
          .fromTo(
            ".services-step",
            { opacity: 0.22 },
            { opacity: 1, duration: 0.08, stagger: 0.3 },
            0.2,
          )
          .fromTo(
            ".services-title__letter",
            { yPercent: 125 },
            { yPercent: 0, duration: 0.16, stagger: 0.018, ease: "power3.out" },
            0.2,
          );

        gsap.utils.toArray<HTMLElement>(".services-copy h3").forEach((heading) => {
          gsap.from(heading, {
            y: 56,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 86%" },
          });
        });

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

        gsap.fromTo(
          ".about-portrait",
          {
            clipPath: "inset(100% 0 0 0)",
            y: 54,
          },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1.15,
            ease: "power4.inOut",
            scrollTrigger: {
              trigger: ".about-portrait",
              start: "top 86%",
            },
          },
        );

        gsap.fromTo(
          ".about-portrait img",
          { scale: 1.14 },
          {
            scale: 1,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-portrait",
              start: "top 86%",
            },
          },
        );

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
      root.classList.remove("has-motion", "is-night");
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formStatus === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setFormStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Contact failed: ${response.status}`);
      form.reset();
      setFormStatus("sent");
    } catch {
      // Keep what the visitor typed so nothing is lost.
      setFormStatus("error");
    }
  };

  const active = projects[activeProject];

  return (
    <main ref={rootRef} id="main">
      <div className="preloader" ref={loaderRef} aria-live="polite">
        <video className="preloader__film" autoPlay muted loop playsInline preload="auto">
          <source src="/assets/media/hero-tv.mp4" type="video/mp4" />
        </video>
        <span className="preloader__shade" aria-hidden="true" />
        <span className="preloader__counter" ref={counterRef}>
          000%
        </span>
        <Image
          className="preloader__frame"
          src="/assets/media/footer-tv.png"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
        />
      </div>

      <Header />

      <section id="hero" className="hero">
        <h1 className="hero-title" aria-label="Faizan Ali">
          <span className="mask hero-title__line">
            {"FAIZAN".split("").map((letter, index) => (
              <span className="hero-letter" key={`${letter}-${index}`}>
                {letter}
              </span>
            ))}
          </span>
          <span className="mask hero-title__line hero-title__line--second">
            <span className="hero-letter">A</span>
            <span className="hero-letter hero-letter--script">li</span>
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
          <DecodeLink
            href="mailto:faizanalimu8@gmail.com"
            label="FAIZANALIMU8@GMAIL.COM ↗"
          />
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
          <ScrollFillText
            className="approach-statement"
            characterClass="approach-fill-char"
            text="I CARE ABOUT BUILDING PRODUCTS THAT ARE RELIABLE, EASY TO USE, AND EASY TO MAINTAIN."
          />
        </div>
      </section>

      <section id="services" className="services">
        <div className="services-stage">
          <div className="services-intro">
            <div className="services-pin">
              <div className="services-instrument" aria-hidden="true">
                <Instrument />
              </div>
              <div className="services-ruler" aria-hidden="true">
                <div className="services-ruler__track">
                  <span className="services-ruler__fill" />
                </div>
                <div className="services-ruler__steps">
                  {buildSteps.map((step, index) => (
                    <span className="services-step" key={step}>
                      <em>00{index + 1}</em>
                      {step}
                    </span>
                  ))}
                </div>
              </div>
              <div className="services-title">
                <h2 className="mask" aria-label="Services">
                  {Array.from("SERVICES").map((letter, index) => (
                    <span
                      className={`services-title__letter ${
                        index === 1 || index === 7 ? "script" : ""
                      }`}
                      aria-hidden="true"
                      key={`${letter}-${index}`}
                    >
                      {letter}
                    </span>
                  ))}
                </h2>
                <small>[HOW I HELP]</small>
              </div>
            </div>
          </div>

          <div className="services-details">
            <div className="services-copy">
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
              <DecodeLink href="#contact" label="LET'S CHAT ↗" />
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
        <div className="about-portrait" aria-label="Portrait of Faizan Ali">
          <Image
            src="/assets/faizan-portrait.jpg"
            alt="Faizan Ali"
            fill
            unoptimized
            sizes="(max-width: 900px) 76vw, 304px"
          />
          <span className="about-portrait__scan" aria-hidden="true" />
        </div>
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
              "TYPESCRIPT",
              "NODE.JS",
              "EXPRESS.JS",
              "POSTGRESQL",
              "MONGODB",
              "REDIS",
              "MICROSERVICES",
              "REST APIS",
              "DOCKER",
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
              <input
                name="name"
                placeholder="YOUR NAME"
                autoComplete="name"
                maxLength={120}
                required
              />
            </label>
            <label>
              <span>EMAIL*</span>
              <input
                name="email"
                type="email"
                placeholder="YOU@EMAIL.COM"
                autoComplete="email"
                maxLength={254}
                required
              />
            </label>
            <label className="contact-form__project">
              <span>WHAT ARE YOU BUILDING?*</span>
              <textarea
                name="project"
                placeholder="DESCRIBE YOUR PROJECT IN A FEW WORDS"
                maxLength={5000}
                required
              />
            </label>
            <input
              className="contact-form__trap"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <p className="contact-form__status" role="status">
              {formStatus === "sending" ? "SENDING..." : null}
              {formStatus === "sent"
                ? "MESSAGE SENT. I'LL GET BACK TO YOU SOON."
                : null}
              {formStatus === "error" ? (
                <>
                  MESSAGE NOT SENT. PLEASE EMAIL{" "}
                  <a href="mailto:faizanalimu8@gmail.com">
                    FAIZANALIMU8@GMAIL.COM
                  </a>
                </>
              ) : null}
            </p>
            <DecodeButton className="submit-button" label="START CONVERSATION ↗" />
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
                <DecodeLink
                  href="https://github.com/faizanali76"
                  label="+ GITHUB"
                />
                <DecodeLink
                  href="https://www.linkedin.com/in/m-faizan-044-ali/"
                  label="+ LINKEDIN"
                />
                <DecodeLink href="/work/outpost" label="+ OUTPOST" />
                <DecodeLink
                  href="mailto:faizanalimu8@gmail.com"
                  label="+ EMAIL"
                />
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
