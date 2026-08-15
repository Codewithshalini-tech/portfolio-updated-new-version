import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";

import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MousePointer2,
  MoveUpRight,
  Sparkles,
  TerminalSquare,
  X,
  Zap,
} from "lucide-react";

import "./App.css";

const EMAIL = "sy7722403@gmail.com";

const LINKEDIN =
  "https://www.linkedin.com/in/shalini-yadav-379368305?utm_source=share_via&utm_content=profile&utm_medium=member_android";

const GITHUB = "https://github.com/Codewithshalini-tech";

const navItems = ["Home", "Craft", "Skills", "Experience", "Projects"];

const marquee = [
  "React.js",
  "Figma to Code",
  "Pixel Perfect UI",
  "Responsive Design",
  "Firebase",
  "Clean Components",
  "Performance",
  "Modern Frontend",
];

const skills = [
  "React.js",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Material UI",
  "Tailwind CSS",
  "Bootstrap",
  "Firebase",
  "Node.js",
  "GitHub",
  "Vite",
  "Responsive UI",
];

const stats = [
  {
    value: "2+",
    label: "Years Experience",
    icon: <BriefcaseBusiness size={20} />,
  },
  {
    value: "25+",
    label: "Responsive Screens",
    icon: <Layers3 size={20} />,
  },
  {
    value: "3",
    label: "Live Work Roles",
    icon: <Award size={20} />,
  },
  {
    value: "100%",
    label: "Mobile First",
    icon: <Zap size={20} />,
  },
];

const experiences = [
  {
    role: "Frontend Developer",
    company: "Anslation, Gurugram",
    period: "Oct 2025 — Present",
    text: "Building responsive micro-tools, reusable UI components, production screens and Figma-accurate interfaces with clean frontend practices.",
  },
  {
    role: "Web Manager",
    company: "Intenim Technology Pvt. Ltd.",
    period: "Jul 2024 — Sep 2025",
    text: "Developed and maintained responsive e-commerce websites with polished layouts, dynamic features, debugging and performance-focused delivery.",
  },
  {
    role: "Web Developer Intern",
    company: "Tech Octanet",
    period: "Mar 2024 — Apr 2024",
    text: "Created responsive pages and interactive UI components using HTML, CSS, JavaScript, React, Tailwind CSS, Bootstrap and Git workflows.",
  },
];

const projects = [
  {
    no: "01",
    title: "Buyora Commerce",
    type: "E-commerce Experience",
    desc: "A responsive e-commerce website with category filtering, cart flow, authentication and Firebase-powered dynamic product rendering.",
    stack: ["React", "Vite", "Firebase", "Tailwind"],
  },
  {
    no: "02",
    title: "Web Camera Studio",
    type: "Browser Media Tool",
    desc: "Camera, photo capture, video recording and screen recording experience using modern Web APIs with a smooth responsive interface.",
    stack: ["React", "JavaScript", "Web APIs", "CSS"],
  },
  {
    no: "03",
    title: "Company Micro Tools",
    type: "Production UI System",
    desc: "Reusable company website tools, responsive sections and polished Figma-to-code screens built for real business usage.",
    stack: ["MUI", "React", "CSS", "Components"],
  },
];

const certifications = [
  "Full Stack Developer",
  "Frontend Development",
  "TCS Industry Practices",
  "Digital Productivity",
  "Microsoft Excel",
];

/* -------------------------------------------------------
   Magnetic Button
------------------------------------------------------- */

function MagneticButton({
  children,
  className = "",
  ...props
}) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const element = ref.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();

    const x =
      event.clientX -
      rect.left -
      rect.width / 2;

    const y =
      event.clientY -
      rect.top -
      rect.height / 2;

    element.style.transform = `
      translate(${x * 0.06}px, ${y * 0.08}px)
    `;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "translate(0, 0)";
    }
  };

  return (
    <Button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`magnetic ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
}

/* -------------------------------------------------------
   Section Heading
------------------------------------------------------- */

function SectionTitle({
  kicker,
  title,
  text,
}) {
  return (
    <Box className="section-title-wrap reveal">
      <Chip
        className="kicker"
        label={kicker}
      />

      <Typography
        component="h2"
        className="section-title"
      >
        {title}
      </Typography>

      {text && (
        <Typography className="section-text">
          {text}
        </Typography>
      )}
    </Box>
  );
}

/* -------------------------------------------------------
   App
------------------------------------------------------- */

export default function App() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);

  const [spot, setSpot] = useState({
    x: 50,
    y: 20,
  });

  const year = useMemo(
    () => new Date().getFullYear(),
    []
  );

  /* -----------------------------------------------
     Background pointer effect
  ------------------------------------------------ */

  useEffect(() => {
    const handlePointerMove = (event) => {
      setSpot({
        x:
          (event.clientX /
            window.innerWidth) *
          100,

        y:
          (event.clientY /
            window.innerHeight) *
          100,
      });
    };

    window.addEventListener(
      "pointermove",
      handlePointerMove
    );

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );
    };
  }, []);

  /* -----------------------------------------------
     Reveal animation + active navigation
  ------------------------------------------------ */

  useEffect(() => {
    const revealItems =
      document.querySelectorAll(".reveal");

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add(
                "visible"
              );
            }
          });
        },
        {
          threshold: 0.12,
        }
      );

    revealItems.forEach((item) =>
      observer.observe(item)
    );

    const handleScroll = () => {
      let current = "Home";

      navItems.forEach((item) => {
        const section =
          document.getElementById(
            item.toLowerCase()
          );

        if (
          section &&
          window.scrollY >=
            section.offsetTop - 220
        ) {
          current = item;
        }
      });

      setActive(current);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    handleScroll();

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  /* -----------------------------------------------
     Navigation
  ------------------------------------------------ */

  const scrollTo = (item) => {
    const target =
      document.getElementById(
        item.toLowerCase()
      );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setOpen(false);
  };

  return (
    <Box
      className="site"
      style={{
        "--mx": `${spot.x}%`,
        "--my": `${spot.y}%`,
      }}
    >
      {/* Background layers */}

      <Box
        className="noise"
        aria-hidden="true"
      />

      <Box
        className="aurora a1"
        aria-hidden="true"
      />

      <Box
        className="aurora a2"
        aria-hidden="true"
      />

      <Box
        className="aurora a3"
        aria-hidden="true"
      />

      {/* =================================================
          NAVBAR
      ================================================= */}

      <AppBar
        className="topbar"
        elevation={0}
        position="fixed"
      >
        <Toolbar className="toolbar">
          {/* Brand */}

          <Stack
            direction="row"
            spacing={1.3}
            alignItems="center"
            className="brand"
            onClick={() => scrollTo("Home")}
          >
            <Avatar className="brand-mark">
              SY
            </Avatar>

            <Box>
              <Typography className="brand-name">
                Shalini Yadav
              </Typography>

              <Typography className="brand-line">
                Frontend Developer
              </Typography>
            </Box>
          </Stack>

          {/* Desktop Navigation */}

          <Stack
            direction="row"
            className="nav desktop-nav"
          >
            {navItems.map((item) => (
              <Button
                key={item}
                onClick={() =>
                  scrollTo(item)
                }
                className={
                  active === item
                    ? "nav-item active"
                    : "nav-item"
                }
              >
                {item}
              </Button>
            ))}
          </Stack>

          {/* Social Actions */}

          <Stack
            direction="row"
            className="nav-actions"
          >
            <IconButton
              className="icon-link"
              component="a"
              href={`mailto:${EMAIL}`}
              aria-label="Email Shalini"
            >
              <Mail size={18} />
            </IconButton>

            <IconButton
              className="icon-link"
              component="a"
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} />
            </IconButton>

            <IconButton
              className="icon-link"
              component="a"
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={18} />
            </IconButton>

            <IconButton
              className="menu"
              onClick={() =>
                setOpen((value) => !value)
              }
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? <X /> : <Menu />}
            </IconButton>
          </Stack>
        </Toolbar>

        {/* Mobile Navigation */}

        {open && (
          <Stack className="mobile-nav">
            {navItems.map((item) => (
              <Button
                key={item}
                onClick={() =>
                  scrollTo(item)
                }
                className={
                  active === item
                    ? "mobile-nav-item active"
                    : "mobile-nav-item"
                }
              >
                {item}
              </Button>
            ))}
          </Stack>
        )}
      </AppBar>

      {/* =================================================
          HERO
      ================================================= */}

      <Box
        id="home"
        component="section"
        className="hero"
      >
        <Container maxWidth="xl">
          <Grid
            container
            spacing={5}
            alignItems="center"
          >
            {/* Hero Content */}

            <Grid
              item
              xs={12}
              lg={7}
            >
              <Box className="hero-copy reveal visible">
                <Chip
                  className="hero-badge"
                  icon={
                    <Sparkles size={15} />
                  }
                  label="React Frontend Developer • Gurugram"
                />

                <Typography
                  component="h1"
                  variant="h1"
                  className="headline"
                >
                  Building interfaces that look premium, move smooth & feel alive.
                </Typography>

                <Typography className="lead">
                  I transform Figma designs into fast, responsive and production-ready web experiences using React.js, Material UI, Tailwind CSS, Firebase and clean component architecture.
                </Typography>

                {/* CTA */}

                <Stack
                  direction={{
                    xs: "column",
                    sm: "row",
                  }}
                  spacing={2}
                  className="cta-row"
                >
                  <MagneticButton
                    className="primary"
                    onClick={() =>
                      scrollTo("Projects")
                    }
                    endIcon={
                      <ArrowUpRight size={18} />
                    }
                  >
                    Explore Work
                  </MagneticButton>

                  <MagneticButton
                    className="ghost"
                    href="/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    endIcon={
                      <Download size={18} />
                    }
                  >
                    Resume
                  </MagneticButton>
                </Stack>

                {/* Social links */}

                <Stack
                  direction="row"
                  flexWrap="wrap"
                  className="social-row"
                >
                  <Button
                    href={`mailto:${EMAIL}`}
                    className="pill"
                    startIcon={
                      <Mail size={17} />
                    }
                  >
                    {EMAIL}
                  </Button>

                  <Button
                    href={LINKEDIN}
                    target="_blank"
                    rel="noreferrer"
                    className="pill"
                    startIcon={
                      <Linkedin size={17} />
                    }
                  >
                    LinkedIn
                  </Button>

                  <Button
                    href={GITHUB}
                    target="_blank"
                    rel="noreferrer"
                    className="pill"
                    startIcon={
                      <Github size={17} />
                    }
                  >
                    GitHub
                  </Button>
                </Stack>
              </Box>
            </Grid>

            {/* Developer Interface */}

            <Grid
              item
              xs={12}
              lg={5}
            >
              <Box className="hero-stage reveal visible">
                <Box
                  className="orbit one"
                  aria-hidden="true"
                >
                  <Code2 size={18} />
                  React UI
                </Box>

                <Box
                  className="orbit two"
                  aria-hidden="true"
                >
                  <MousePointer2 size={18} />
                  Smooth UX
                </Box>

                <Card className="dev-card">
                  {/* Browser chrome */}

                  <Box className="card-top">
                    <span />
                    <span />
                    <span />

                    <Typography>
                      portfolio.jsx
                    </Typography>
                  </Box>

                  {/* Code */}

                  <Box className="terminal">
                    <Typography>
                      <b>const</b>{" "}
                      developer = &#123;
                    </Typography>

                    <Typography className="indent">
                      name:{" "}
                      <span>
                        "Shalini Yadav"
                      </span>
                      ,
                    </Typography>

                    <Typography className="indent">
                      focus:{" "}
                      <span>
                        "Pixel-perfect frontend"
                      </span>
                      ,
                    </Typography>

                    <Typography className="indent">
                      stack: [
                      <span>"React"</span>,{" "}
                      <span>"MUI"</span>,{" "}
                      <span>"Firebase"</span>],
                    </Typography>

                    <Typography className="indent">
                      status:{" "}
                      <span>
                        "Ready to build"
                      </span>
                    </Typography>

                    <Typography>
                      &#125;;
                    </Typography>
                  </Box>

                  {/* UI Preview */}

                  <Box className="preview-panel">
                    <Box className="preview-sidebar" />

                    <Stack
                      spacing={1}
                      flex={1}
                    >
                      <Box className="preview-line wide" />

                      <Box className="preview-line" />

                      <Box className="preview-grid">
                        <span />
                        <span />
                        <span />
                      </Box>
                    </Stack>
                  </Box>
                </Card>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* =================================================
          MARQUEE
      ================================================= */}

      <Box
        className="marquee"
        aria-label="Frontend technologies and capabilities"
      >
        <Box>
          {[...marquee, ...marquee].map(
            (item, index) => (
              <span
                key={`${item}-${index}`}
              >
                {item}
              </span>
            )
          )}
        </Box>
      </Box>

      {/* =================================================
          STATS
      ================================================= */}

      <Container maxWidth="xl">
        <Grid
          container
          spacing={2.5}
          className="stats-row"
        >
          {stats.map((item) => (
            <Grid
              item
              xs={6}
              md={3}
              key={item.label}
            >
              <Card className="stat reveal">
                <Box className="stat-icon">
                  {item.icon}
                </Box>

                <Typography className="stat-value">
                  {item.value}
                </Typography>

                <Typography className="stat-label">
                  {item.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* =================================================
          CRAFT
      ================================================= */}

      <Box
        id="craft"
        component="section"
        className="section"
      >
        <Container maxWidth="xl">
          <SectionTitle
            kicker="Craft"
            title="Not just pages — polished digital experiences."
            text="A portfolio style focused on clean spacing, motion, typography, visual hierarchy and real frontend execution."
          />

          <Grid container spacing={3}>
            {[
              [
                "Pixel Perfect",
                "Figma designs converted into responsive, browser-friendly and balanced UI screens.",
                <MoveUpRight />,
              ],
              [
                "Component Thinking",
                "Reusable sections, maintainable structure and clean frontend patterns for scalable work.",
                <Layers3 />,
              ],
              [
                "Motion Details",
                "Subtle reveal animations, hover states, glass cards and micro-interactions that make the UI feel premium.",
                <Sparkles />,
              ],
            ].map(
              ([title, text, icon]) => (
                <Grid
                  item
                  xs={12}
                  md={4}
                  key={title}
                >
                  <Card className="craft-card reveal">
                    <CardContent>
                      <Box className="craft-icon">
                        {icon}
                      </Box>

                      <Typography className="card-title">
                        {title}
                      </Typography>

                      <Typography className="card-text">
                        {text}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              )
            )}
          </Grid>
        </Container>
      </Box>

      {/* =================================================
          SKILLS
      ================================================= */}

      <Box
        id="skills"
        component="section"
        className="section dark-section"
      >
        <Container maxWidth="xl">
          <SectionTitle
            kicker="Skills"
            title="Frontend stack with modern production taste."
          />

          <Box className="skill-cloud reveal">
            {skills.map((skill) => (
              <Chip
                key={skill}
                label={skill}
                className="skill-chip"
              />
            ))}
          </Box>

          <Grid
            container
            spacing={3}
            mt={2}
          >
            <Grid
              item
              xs={12}
              md={7}
            >
              <Card className="big-panel reveal">
                <Typography className="panel-kicker">
                  Core Strength
                </Typography>

                <Typography className="panel-title">
                  Responsive UI Development
                </Typography>

                <Typography className="panel-text">
                  Strong hands-on experience building responsive layouts, reusable React components, clean CSS systems, UI debugging, performance-friendly interactions and browser-compatible screens.
                </Typography>
              </Card>
            </Grid>

            <Grid
              item
              xs={12}
              md={5}
            >
              <Card className="big-panel reveal">
                <Typography className="panel-kicker">
                  Certifications
                </Typography>

                <Stack
                  direction="row"
                  flexWrap="wrap"
                  gap={1.2}
                  className="certification-list"
                >
                  {certifications.map(
                    (certification) => (
                      <Chip
                        className="cert-chip"
                        label={certification}
                        key={certification}
                      />
                    )
                  )}
                </Stack>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* =================================================
          EXPERIENCE
      ================================================= */}

      <Box
        id="experience"
        component="section"
        className="section"
      >
        <Container maxWidth="xl">
          <SectionTitle
            kicker="Experience"
            title="Real work. Real screens. Real delivery."
          />

          <Stack
            className="timeline"
            spacing={2.5}
          >
            {experiences.map(
              (item, index) => (
                <Card
                  className="exp-card reveal"
                  key={item.role}
                >
                  <Grid
                    container
                    spacing={2}
                    alignItems="center"
                  >
                    <Grid
                      item
                      xs={12}
                      md={3}
                    >
                      <Typography className="exp-no">
                        {String(
                          index + 1
                        ).padStart(2, "0")}
                      </Typography>

                      <Chip
                        className="period"
                        label={item.period}
                      />
                    </Grid>

                    <Grid
                      item
                      xs={12}
                      md={9}
                    >
                      <Typography className="exp-role">
                        {item.role}
                      </Typography>

                      <Typography className="exp-company">
                        {item.company}
                      </Typography>

                      <Typography className="exp-text">
                        {item.text}
                      </Typography>
                    </Grid>
                  </Grid>
                </Card>
              )
            )}
          </Stack>
        </Container>
      </Box>

      {/* =================================================
          PROJECTS
      ================================================= */}

      <Box
        id="projects"
        component="section"
        className="section project-section"
      >
        <Container maxWidth="xl">
          <SectionTitle
            kicker="Projects"
            title="Selected work with product-style presentation."
            text="Projects are presented like premium case studies to show UI sense, frontend structure and execution quality."
          />

          <Grid container spacing={3}>
            {projects.map((project) => (
              <Grid
                item
                xs={12}
                md={4}
                key={project.title}
              >
                <Card className="project-card reveal">
                  {/* Project visual */}

                  <Box className="project-art">
                    <Typography>
                      {project.no}
                    </Typography>

                    <TerminalSquare />
                  </Box>

                  {/* Project content */}

                  <CardContent>
                    <Chip
                      className="project-type"
                      label={project.type}
                    />

                    <Typography className="project-title">
                      {project.title}
                    </Typography>

                    <Typography className="project-desc">
                      {project.desc}
                    </Typography>

                    <Stack
                      direction="row"
                      flexWrap="wrap"
                      gap={1}
                      className="project-tech-list"
                    >
                      {project.stack.map(
                        (technology) => (
                          <Chip
                            className="tech"
                            label={technology}
                            key={technology}
                          />
                        )
                      )}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* =================================================
          CTA
      ================================================= */}

      <Box className="footer-hero">
        <Container maxWidth="lg">
          <Box className="closing-card reveal">
            <Chip
              className="kicker"
              label="Let’s build something beautiful"
            />

            <Typography className="closing-title">
              Available for frontend roles, UI development & React projects.
            </Typography>

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={1.5}
              justifyContent="center"
            >
              <Button
                href={`mailto:${EMAIL}`}
                className="primary footer-btn"
                startIcon={
                  <Mail size={18} />
                }
              >
                Email
              </Button>

              <Button
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="ghost footer-btn"
                startIcon={
                  <Linkedin size={18} />
                }
              >
                LinkedIn
              </Button>

              <Button
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="ghost footer-btn"
                startIcon={
                  <Github size={18} />
                }
              >
                GitHub
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* =================================================
          FOOTER
      ================================================= */}

      <Typography className="copyright">
        © {year} Shalini Yadav — Frontend Developer
      </Typography>
    </Box>
  );
}
