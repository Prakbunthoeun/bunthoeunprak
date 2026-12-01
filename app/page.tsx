import Image from "next/image";
import SiteHeader from "./site-header";

const profileImage = "/profile.jpg";

const technologies = [
  "C#",
  "ASP.NET Core",
  "ASP.NET MVC",
  "React",
  "Angular",
  "Python",
  "FastAPI",
  "SQL Server",
  "REST APIs",
  "Entity Framework",
  "LINQ",
  "Git",
  "Ollama",
  "Qwen2.5",
];

const experiences = [
  {
    period: "2025 — Present",
    role: "Senior Software Developer Officer",
    company: "Amret MFI",
    description:
      "Developing and modernizing enterprise applications, workflow tools, reporting solutions, and AI-enabled business experiences.",
    details: [
      "Build web applications with ASP.NET Core, ASP.NET MVC, and SQL Server.",
      "Contribute across requirements analysis, development, testing, UAT, deployment, and support.",
      "Develop an AI-powered business analytics assistant using React and Python.",
    ],
  },
  {
    period: "2024 — 2025",
    role: "Software Developer Officer",
    company: "Nonghyup MFI",
    description:
      "Built and enhanced internal business applications and operational reporting tools in a financial-services environment.",
    details: [
      "Worked with Angular during business application modernization.",
      "Supported core banking operations, data uploads, portfolio reporting, and user management.",
      "Improved internal tools and reporting workflows used by business teams.",
    ],
  },
  {
    period: "2023 — 2024",
    role: "ASK Intern — Core Banking System",
    company: "Amret MFI",
    description:
      "Started my professional software development journey by improving internal tools and supporting application operations.",
    details: [
      "Enhanced an internal printing tool using ASP.NET MVC.",
      "Supported application improvements and day-to-day technical operations.",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "AI · BUSINESS ANALYTICS",
    title: "Enterprise AI Analytics Assistant",
    description:
      "An AI-powered assistant that lets business users ask questions in natural language and explore data through structured results and interactive charts.",
    stack: ["React", "Python", "FastAPI", "Ollama", "Qwen2.5", "SQL Server", "Recharts"],
    highlight: "Natural language to validated SQL",
    visual: "ai",
  },
  {
    number: "02",
    category: "ENTERPRISE · WORKFLOW",
    title: "Workflow & Operations Platforms",
    description:
      "Internal applications for request tracking, approvals, case handling, reminders, and operational coordination across business teams.",
    stack: ["C#", "ASP.NET Core", "ASP.NET MVC", "SQL Server", "JavaScript"],
    highlight: "Business process digitization",
    visual: "workflow",
  },
  {
    number: "03",
    category: "FINANCIAL SERVICES · REPORTING",
    title: "Banking Operations & Reporting Tools",
    description:
      "A collection of business tools that support operational data processing, reporting, data checks, and day-to-day finance workflows.",
    stack: ["Angular", "ASP.NET", "SQL Server", "REST APIs"],
    highlight: "Operational efficiency and reporting",
    visual: "data",
  },
];

const skillGroups = [
  {
    title: "Backend Development",
    description: "Building application logic, APIs, and business workflows.",
    skills: ["C#", "ASP.NET Core", "ASP.NET MVC", "Python", "FastAPI", "RESTful APIs"],
  },
  {
    title: "Frontend Development",
    description: "Creating responsive and practical user experiences.",
    skills: ["React", "Angular", "JavaScript", "TypeScript", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Database & Integration",
    description: "Working with data, queries, and connected systems.",
    skills: ["SQL Server", "Entity Framework", "LINQ", "JSON", "AJAX", "Postman", "Swagger"],
  },
  {
    title: "Tools & AI",
    description: "Supporting delivery, collaboration, and AI-enabled solutions.",
    skills: ["Git", "GitLab", "GitHub", "IIS", "Ollama", "Qwen2.5", "ServiceNow"],
  },
];

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="arrow-icon">
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  );
}

function CodeMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="code-mark">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero-section" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              FULL-STACK DEVELOPER <span className="eyebrow-divider">/</span> PHNOM PENH, CAMBODIA
            </div>
            <h1>
              Building software
              <br />
              that <span className="accent-text">moves</span>
              <br />
              business forward.
            </h1>
            <p className="hero-description">
              I&apos;m Prak Bunthoeun — a developer focused on enterprise
              applications, backend engineering, and practical AI integration.
              I turn business requirements into reliable digital solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight />
              </a>
              <a className="button button-secondary" href="mailto:bunthoeunprakofficial@gmail.com">
                Get in touch
              </a>
            </div>
            <div className="hero-meta">
              <span>Currently at <strong>Amret MFI</strong></span>
              <span className="meta-separator">·</span>
              <span>Information Technology, RUPP</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Developer profile illustration">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="profile-card">
              <div className="profile-card-top">
                <span className="window-dots"><i /><i /><i /></span>
                <span className="profile-card-label">DEVELOPER PROFILE</span>
                <span className="profile-card-menu">•••</span>
              </div>
              <Image
                src={profileImage}
                alt="Prak Bunthoeun"
                width={250}
                height={250}
                className="profile-monogram"
              />
              <div className="profile-name">Prak Bunthoeun</div>
              <div className="profile-role">FULL-STACK DEVELOPER</div>
              <div className="profile-rule" />
              <div className="profile-focus-label">CURRENT FOCUS</div>
              <div className="profile-focus-list">
                <span><b>01</b> Enterprise applications</span>
                <span><b>02</b> Backend architecture</span>
                <span><b>03</b> AI integration</span>
              </div>
              <div className="profile-card-footer">
                <span><i className="status-dot" /> AVAILABLE FOR CONNECTIONS</span>
                <CodeMark />
              </div>
            </div>
            {/* <div className="floating-tag tag-top">&lt;build /&gt;</div>
            <div className="floating-tag tag-bottom">C# · React · AI</div> */}
          </div>
        </div>
        <div className="hero-bottom-line">
          <div className="container hero-bottom-inner">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span>01 — 06</span>
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <p>From business challenges to <strong>working software.</strong></p>
          <div className="intro-strip-tags">
            <span>ENTERPRISE SYSTEMS</span>
            <span>BACKEND DEVELOPMENT</span>
            <span>AI-POWERED SOLUTIONS</span>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container section-grid">
          <div className="section-heading">
            <span className="section-index">01 / ABOUT</span>
            <h2>A developer who thinks beyond the code.</h2>
          </div>
          <div className="about-content">
            <p className="about-lead">
              I enjoy solving real operational problems through thoughtful
              software engineering — from the database and backend logic to the
              interface people use every day.
            </p>
            <p className="body-copy">
              My journey began with web development training at Instinct
              Institute, followed by an internship at Amret MFI and a software
              development role at Nonghyup MFI. After graduating with a
              Bachelor&apos;s Degree in Information Technology from the Royal
              University of Phnom Penh, I returned to Amret in 2025 as a Senior
              Software Developer Officer.
            </p>
            <p className="body-copy">
              Working in financial services has taught me to value reliability,
              security, clear business logic, and maintainable systems. I&apos;m
              also exploring how AI can make business information more
              accessible and useful.
            </p>
            <div className="about-note">
              <span className="note-icon"><CodeMark /></span>
              <p>
                Long-term direction <strong>Solution Architecture</strong> —
                designing secure, scalable, and sustainable systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="container">
          <div className="section-topline">
            <div>
              <span className="section-index">02 / EXPERIENCE</span>
              <h2>Where I&apos;ve been building.</h2>
            </div>
            <p className="section-aside">
              Learning, contributing, and growing through real-world software
              development.
            </p>
          </div>

          <div className="timeline">
            {experiences.map((item, index) => (
              <article className="timeline-item" key={item.company + item.period}>
                <div className="timeline-marker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-main">
                  <h3>{item.role}</h3>
                  <div className="timeline-company">{item.company}</div>
                  <p>{item.description}</p>
                  <ul>
                    {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container">
          <div className="section-topline project-heading-row">
            <div>
              <span className="section-index">03 / SELECTED WORK</span>
              <h2>Building things that matter.</h2>
            </div>
            <p className="section-aside">
              A selection of work across AI, enterprise applications, and
              financial-services operations.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card project-${project.visual}`} key={project.number}>
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                  <span className="project-arrow"><ArrowUpRight /></span>
                </div>
                <div className={`project-visual project-visual-${project.visual}`} aria-hidden="true">
                  {project.visual === "ai" && (
                    <div className="ai-visual-content">
                      <div className="ai-orb"><span>AI</span></div>
                      <div className="ai-data-card ai-data-one"><i /> Business question</div>
                      <div className="ai-data-card ai-data-two"><i /> Validated query</div>
                      <div className="ai-data-card ai-data-three"><i /> Insight generated</div>
                      <div className="ai-connector" />
                    </div>
                  )}
                  {project.visual === "workflow" && (
                    <div className="workflow-visual-content">
                      <div className="workflow-node node-one">REQUEST</div>
                      <div className="workflow-connector" />
                      <div className="workflow-node node-two">REVIEW</div>
                      <div className="workflow-connector" />
                      <div className="workflow-node node-three">APPROVED</div>
                    </div>
                  )}
                  {project.visual === "data" && (
                    <div className="data-visual-content">
                      <div className="data-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div>
                      <div className="data-line"><span /><span /><span /><span /><span /></div>
                      <div className="data-caption">REPORTING OVERVIEW</div>
                    </div>
                  )}
                </div>
                <div className="project-card-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-highlight"><span>↳</span> {project.highlight}</div>
                  <div className="tech-list">
                    {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="confidentiality-note">
            Project descriptions are intentionally generalized. Some work was
            completed for internal enterprise systems and cannot be publicly
            demonstrated because of confidentiality requirements.
          </p>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="container">
          <div className="section-topline">
            <div>
              <span className="section-index">04 / TOOLKIT</span>
              <h2>The tools behind the work.</h2>
            </div>
            <p className="section-aside">
              Technologies I use, have worked with, and continue to develop my
              skills in.
            </p>
          </div>

          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span>0{index + 1}</span>
                  <CodeMark />
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tech-list skill-tags">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>

          <div className="tech-cloud-wrap">
            <span className="tech-cloud-label">TECHNOLOGIES IN MY TOOLKIT</span>
            <div className="tech-cloud">
              {technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="education-section">
        <div className="container education-inner">
          <div>
            <span className="section-index">05 / EDUCATION</span>
            <h2>Learning is part of the process.</h2>
          </div>
          <div className="education-list">
            <div className="education-item">
              <span>2022 — 2025</span>
              <div><strong>Bachelor of Information Technology</strong><small>Royal University of Phnom Penh</small></div>
            </div>
            <div className="education-item">
              <span>2026 — Present</span>
              <div><strong>General English Program</strong><small>Australian Centre for Education</small></div>
            </div>
            <div className="education-item">
              <span>2023</span>
              <div><strong>Web Development Scholarship Training</strong><small>Instinct Institute</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-grid" aria-hidden="true" />
        <div className="container contact-inner">
          <span className="section-index">06 / GET IN TOUCH</span>
          <h2>Have a good problem<br />to <span className="accent-text">solve?</span></h2>
          <p>
            I&apos;m always open to connecting with developers, technology
            professionals, and teams building meaningful digital solutions.
          </p>
          <a className="contact-email" href="mailto:bunthoeunprakofficial@gmail.com">
            bunthoeunprakofficial@gmail.com <ArrowUpRight />
          </a>
          <div className="contact-meta">
            <span>PHNOM PENH, CAMBODIA</span>
            <span>KHMER · ENGLISH</span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#home">
            {/* <Image src={profileImage} alt="" width={31} height={31} className="brand-mark" /> */}
            <span className="brand-name">Prak Bunthoeun</span>
          </a>
          <span>Designed & built with care.</span>
          <span>© {new Date().getFullYear()} Prak Bunthoeun</span>
        </div>
      </footer>
    </main>
  );
}
