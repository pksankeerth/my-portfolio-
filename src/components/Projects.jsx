import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import "./Projects.css";

const PROJECTS = [
  {
    number: "01",
    category: "Production Platform",
    title: "Retour Solutions",
    description:
      "Production platform involving a client-facing website and PHP-based administrative systems for complaint management and patient records.",
    image: "/images/Retour Solutions.png",
    technologies: ["PHP", "MySQL", "JavaScript", "WordPress"],
    link: "https://retoursolutions.com/",
  },
  {
    number: "02",
    category: "Computer Vision",
    title: "Iris",
    description:
      "Image classification web application using a pretrained deep learning model with a Flask interface.",
    image: "/images/Iris.png",
    technologies: ["Python", "AI", "Flask"],
    link: "https://github.com/pksankeerth/IRIS",
  },
  {
    number: "03",
    category: "Healthcare Web",
    title: "Shrestha Sreekamala",
    description: "Modern, responsive healthcare website.",
    image: "/images/ShresthaSreekamala.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://sreshtasrikamalahospitals.in/",
  },
  {
    number: "04",
    category: "AI Healthcare",
    title: "Jansync-Ausadh",
    description:
      "AI-powered prescription scanner mapping branded medicines to Jan Aushadhi generics.",
    image: "/images/jansync-ausadh.jpg",
    technologies: ["AI", "React", "Node.js", "MongoDB"],
    link: "https://github.com/pksankeerth/jansync-aushadh",
  },
];

function useIsCompactViewport(breakpoint = 1023) {
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(`(max-width: ${breakpoint}px)`).matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const handleChange = (event) => setIsCompact(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [breakpoint]);

  return isCompact;
}

function ProjectCardContent({ project }) {
  return (
    <>
      <div className="project-card-media">
        <span className="project-media-index">{project.number}</span>
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>

      <div className="project-card-body">
        <div className="project-card-meta">
          {project.number} / {project.category}
        </div>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.description}</p>

        <div className="project-card-tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-view-btn"
        >
          <span>View Project</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </>
  );
}

function SplitCardItem({ project, index, total, smoothProgress }) {
  const splitStart = 0.08 + index * 0.02;
  const flipStart = 0.24 + index * 0.075;
  const flipEnd = flipStart + 0.28;
  const flipMid = (flipStart + flipEnd) / 2;

  const rotateY = useTransform(
    smoothProgress,
    [0, flipStart, flipEnd, 1],
    [0, 0, 180, 180]
  );

  const scale = useTransform(
    smoothProgress,
    [0, splitStart, flipMid, flipEnd, 1],
    [1, 0.985, 0.94, 1, 1]
  );

  const yOffset = index % 2 === 0 ? -14 : 14;
  const y = useTransform(
    smoothProgress,
    [0, splitStart, flipMid, flipEnd, 1],
    [0, yOffset * 0.5, yOffset, 0, 0]
  );

  const frontOpacity = useTransform(
    smoothProgress,
    [0, flipMid - 0.02, flipMid + 0.02, 1],
    [1, 1, 0, 0]
  );

  const backOpacity = useTransform(
    smoothProgress,
    [0, flipMid - 0.02, flipMid + 0.02, 1],
    [0, 0, 1, 1]
  );

  const outerRadius = useTransform(smoothProgress, [0.06, 0.28], [24, 20]);
  const innerRadius = useTransform(smoothProgress, [0.06, 0.28], [0, 20]);

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const faceRadii = {
    borderTopLeftRadius: isFirst ? outerRadius : innerRadius,
    borderBottomLeftRadius: isFirst ? outerRadius : innerRadius,
    borderTopRightRadius: isLast ? outerRadius : innerRadius,
    borderBottomRightRadius: isLast ? outerRadius : innerRadius,
  };

  return (
    <motion.div className="split-card-slot" style={{ y, scale }}>
      <motion.div className="split-card-flipper" style={{ rotateY }}>
        <motion.div
          className="split-card-face split-card-front"
          style={{ opacity: frontOpacity, ...faceRadii }}
        >
          <div
            className="cover-slice-canvas"
            style={{ left: `${index * -100}%` }}
            aria-hidden="true"
          >
            <div className="cover-horizon-line" />

            <div className="cover-top-bar">
              <span>04 // SELECTED WORKS</span>
              <span>PORTFOLIO ARCHIVE</span>
              <span>SCROLL TO SPLIT ↓</span>
            </div>

            <div className="cover-centerpiece">
              <div className="cover-hero-word">PROJECTS</div>
              <div className="cover-subtitle-strip">
                RETOUR SOLUTIONS · IRIS · SHRESTHA SREEKAMALA · JANSYNC-AUSADH
              </div>
            </div>

            <div className="cover-bottom-bar">
              <span>FULL-STACK · AI · WEB</span>
              <span>04 CASE STUDIES</span>
            </div>
          </div>

          <div className="cover-panel-badge">PANEL / {project.number}</div>
        </motion.div>

        <motion.article
          className="split-card-face split-card-back"
          style={{ opacity: backOpacity, ...faceRadii }}
        >
          <ProjectCardContent project={project} />
        </motion.article>
      </motion.div>
    </motion.div>
  );
}

function DesktopScrollSplit() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const gridGap = useTransform(smoothProgress, [0.06, 0.32], [0, 20]);

  return (
    <div ref={containerRef} className="projects-scroll-wrapper">
      <div className="projects-sticky-stage">
        <div className="projects-stage-inner">
          <div className="projects-stage-header">
            <div>
              <div className="section-label">04 / PROJECTS</div>
              <h2 className="projects-stage-title">
                Selected <span>Works.</span>
              </h2>
            </div>

            <div className="projects-progress-meta">
              <div className="projects-scroll-cue">
                <span className="projects-cue-dot" />
                <span>SCROLL TO SPLIT</span>
              </div>
              <div className="projects-progress-track">
                <motion.div
                  className="projects-progress-fill"
                  style={{ scaleX: smoothProgress }}
                />
              </div>
            </div>
          </div>

          <motion.div className="split-cards-row" style={{ gap: gridGap }}>
            {PROJECTS.map((project, index) => (
              <SplitCardItem
                key={project.number}
                project={project}
                index={index}
                total={PROJECTS.length}
                smoothProgress={smoothProgress}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function MobileProjectsStack() {
  return (
    <div className="projects-mobile-wrapper">
      <div className="projects-mobile-header">
        <div className="section-label">04 / PROJECTS</div>
        <h2>
          Selected <span>Works.</span>
        </h2>
        <p>
          Production platforms, computer vision applications, and AI-assisted
          healthcare tools engineered with clean architecture.
        </p>
      </div>

      <div className="projects-mobile-stack">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.number}
            className="projects-mobile-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <ProjectCardContent project={project} />
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const isCompact = useIsCompactViewport(1023);

  return (
    <section className="projects-section" id="projects">
      {isCompact ? <MobileProjectsStack /> : <DesktopScrollSplit />}
    </section>
  );
}

export default Projects;
