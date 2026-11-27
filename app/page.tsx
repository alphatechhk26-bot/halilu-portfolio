import {
  ArrowUpRight,
  GithubMark,
  SectionHeading,
} from "./components/portfolio";

const githubUrl = "https://github.com/alphatechhk26-bot";
const phoneNumber = "+255718371908";
const whatsappNumber = "255759223343";
const emailAddress = "alphatech.hk26@gmail.com";

const projects = [
  {
    number: "01",
    name: "ZEIS",
    fullName: "Zanzibar Education Intelligence System",
    category: "Education technology · Flagship project",
    description:
      "A school-management and education platform designed for Zanzibar, bringing school operations, learning tools, and role-based access into one system.",
    features: ["Five user roles", "School operations", "AI learning assistance"],
    technologies: ["Next.js", "TypeScript", "Supabase", "Vercel"],
    url: "https://zeis-zanzibar.vercel.app",
    featured: true,
    mark: "Z",
  },
  {
    number: "02",
    name: "EAS",
    fullName: "Emergency Alert System",
    category: "Emergency response · Web application",
    description:
      "A digital platform for real-time emergency alerts and incident coordination, helping users communicate important incident information.",
    features: ["Emergency alerts", "Incident coordination", "Web-based access"],
    technologies: ["Web application", "Cloud deployment"],
    url: "https://v0-emergency-alert-system-silk.vercel.app",
    mark: "E",
  },
  {
    number: "03",
    name: "IMS",
    fullName: "Integrated Management System",
    category: "Management · Workflow platform",
    description:
      "A multi-role management platform for organizing records, coordinating users, and supporting structured organizational workflows.",
    features: ["Multiple user roles", "Records management", "Workflow support"],
    technologies: ["Web application", "Role-based access"],
    mark: "I",
  },
  {
    number: "04",
    name: "AVON",
    fullName: "Full-Stack Web Application",
    category: "Web application · Cloud hosted",
    description:
      "A modern full-stack web application deployed in the cloud. More project details can be added as its public documentation becomes available.",
    features: ["Full-stack application", "Cloud hosting"],
    technologies: ["Web technologies", "Cloud deployment"],
    mark: "A",
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Web & App Development",
    description: "Building responsive interfaces and full-stack web applications.",
    items: ["HTML & CSS", "JavaScript & TypeScript", "React & Next.js", "Node.js"],
  },
  {
    number: "02",
    title: "Database & Cloud",
    description: "Working with application data, access control, and deployment.",
    items: ["Supabase & PostgreSQL", "Row Level Security (RLS)", "Git & GitHub", "Vercel"],
  },
  {
    number: "03",
    title: "ICT Support",
    description: "Helping users maintain, troubleshoot, and use their computers.",
    items: ["Windows installation", "Software installation", "Troubleshooting", "Computer maintenance"],
  },
  {
    number: "04",
    title: "Training & Creative Tools",
    description: "Teaching practical digital skills and creating visual materials.",
    items: ["Microsoft Word & Excel", "Computer fundamentals", "Adobe Photoshop", "Adobe Illustrator"],
  },
];

const experience = [
  {
    number: "01",
    title: "ICT Volunteer & Computer Instructor",
    period: "5+ years",
    location: "Chake Chake, Pemba",
    description:
      "Supporting computer learning and delivering practical ICT instruction to learners, with more than 50 students trained.",
  },
  {
    number: "02",
    title: "Technical Support Practitioner",
    period: "Practical experience",
    location: "Pemba, Zanzibar",
    description:
      "Troubleshooting computer issues, installing operating systems and software, and helping users maintain their devices.",
  },
  {
    number: "03",
    title: "Full-Stack Web Developer",
    period: "Project-based",
    location: "Zanzibar, Tanzania",
    description:
      "Developing web applications and management systems, working across frontend interfaces, backend logic, databases, and deployment.",
  },
];

const stats = [
  { value: "4+", label: "Web systems" },
  { value: "5+", label: "Years in ICT" },
  { value: "50+", label: "Students trained" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="page-shell header-inner">
          <a className="wordmark" href="#home" aria-label="Halilu Khalfan Khamis, home">
            <span className="wordmark-mark">HK</span>
            <span className="wordmark-name">Halilu Khalfan Khamis</span>
          </a>
          <nav aria-label="Main navigation" className="main-nav">
            <a href="#work">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a className="nav-contact" href="#contact">
              Contact <ArrowUpRight />
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero-section page-shell" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              Open to opportunities
            </div>
            <p className="eyebrow hero-eyebrow">ICT · TECHNICAL SUPPORT · SOFTWARE DEVELOPMENT</p>
            <h1>
              Building skills.
              <br />
              <span>Solving problems.</span>
              <br />
              Creating for the web.
            </h1>
            <p className="hero-description">
              I&apos;m <strong>Halilu Khalfan Khamis</strong>, an ICT instructor,
              technical support practitioner, and full-stack web developer
              based in Pemba, Zanzibar, Tanzania. I enjoy using technology to
              solve practical problems and make digital skills more accessible.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowUpRight />
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <div className="hero-stats" aria-label="Professional snapshot">
              {stats.map((stat, index) => (
                <div className="stat-group" key={stat.label}>
                  {index > 0 && <span className="stat-divider" aria-hidden="true" />}
                  <div className="stat">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual" aria-label="Professional profile snapshot">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-grid" />
            <div className="profile-card">
              <div className="profile-card-top">
                <span className="profile-index">PORTFOLIO / 001</span>
                <span className="profile-status"><span /> Available</span>
              </div>
              <div className="monogram-wrap">
                <span className="monogram">HK</span>
                <span className="monogram-ring" />
              </div>
              <div className="profile-card-bottom">
                <div>
                  <span className="card-kicker">BASED IN</span>
                  <p>Pemba, Zanzibar</p>
                </div>
                <span className="card-coordinate">TZ / ICT</span>
              </div>
            </div>
            <div className="floating-label label-top">NEXT.JS / SUPABASE</div>
            <div className="floating-label label-bottom">ICT / DEVELOPMENT</div>
          </div>
        </section>

        <section className="snapshot-section page-shell" aria-labelledby="snapshot-title">
          <div className="snapshot-heading">
            <p className="eyebrow">AT A GLANCE</p>
            <h2 id="snapshot-title">Portfolio snapshot</h2>
          </div>
          <div className="snapshot-grid">
            <div className="snapshot-item">
              <span className="snapshot-value">04</span>
              <span className="snapshot-label">Web systems</span>
            </div>
            <div className="snapshot-item">
              <span className="snapshot-value">05+</span>
              <span className="snapshot-label">Years of ICT experience</span>
            </div>
            <div className="snapshot-item">
              <span className="snapshot-value">50+</span>
              <span className="snapshot-label">Students trained</span>
            </div>
            <div className="snapshot-item snapshot-stack">
              <span className="snapshot-value">Core stack</span>
              <span className="snapshot-label">Next.js · TypeScript · Supabase · Vercel</span>
            </div>
          </div>
        </section>

        <section className="section-block page-shell" id="work">
          <SectionHeading
            index="01"
            eyebrow="SELECTED WORK"
            title="Projects I have built"
            description="A selection of software projects exploring education technology, emergency communication, and management workflows."
          />
          <div className="projects-grid projects-grid-detailed">
            {projects.map((project) => (
              <article className={`project-card project-card-detailed${project.featured ? " project-featured" : ""}`} key={project.name}>
                <div className="project-card-top">
                  <span className="project-number">{project.number} / 04</span>
                  <span className="project-category">{project.category}</span>
                  {project.url ? (
                    <a
                      className="project-link-icon"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live project`}
                    >
                      <ArrowUpRight />
                    </a>
                  ) : (
                    <span className="project-mark" aria-hidden="true">{project.mark}</span>
                  )}
                </div>
                <div className="project-main">
                  <div className="project-title-wrap">
                    <span className="project-orbit" aria-hidden="true" />
                    <h3>{project.name}</h3>
                  </div>
                  <p className="project-full-name">{project.fullName}</p>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-features">
                    {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                </div>
                <div className="project-card-bottom project-detail-bottom">
                  <div className="technology-list" aria-label="Technologies and areas">
                    {project.technologies.map((technology) => (
                      <span className="technology-tag" key={technology}>{technology}</span>
                    ))}
                  </div>
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      View live <ArrowUpRight />
                    </a>
                  ) : (
                    <span className="project-not-linked">Details available on request</span>
                  )}
                </div>
              </article>
            ))}
          </div>
          <a className="text-link github-link" href={githubUrl} target="_blank" rel="noopener noreferrer">
            <GithubMark /> Explore my GitHub <ArrowUpRight />
          </a>
        </section>

        <section className="section-block skills-section" id="skills">
          <div className="page-shell">
            <SectionHeading
              index="02"
              eyebrow="MY TOOLKIT"
              title="Skills & technologies"
              description="A practical combination of software development, database knowledge, technical support, and digital skills training."
            />
            <div className="skills-grid skills-grid-four">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.number}>
                  <span className="skill-index">{group.number}</span>
                  <h3>{group.title}</h3>
                  <p className="skill-description">{group.description}</p>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}><span className="skill-bullet" />{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block page-shell" id="experience">
          <SectionHeading
            index="03"
            eyebrow="MY BACKGROUND"
            title="Experience & contribution"
            description="Working with people and technology through instruction, practical support, and software development."
          />
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-row experience-row-detailed" key={item.number}>
                <span className="experience-number">{item.number}</span>
                <div className="experience-role">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="experience-meta">
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
                <span className="experience-arrow"><ArrowUpRight /></span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-shell contact-inner">
            <div className="contact-content">
              <p className="eyebrow"><span>04</span> LET&apos;S CONNECT</p>
              <h2>Let&apos;s build something useful.</h2>
              <p>
                Interested in working together, discussing a project, or
                connecting about ICT and technology? Contact me directly by
                phone, WhatsApp, or email, or explore my work on GitHub.
              </p>
              <div className="contact-details">
                <a href={`tel:${phoneNumber}`}>
                  <span className="contact-detail-label">PHONE</span>
                  <span>+255 718 371 908</span>
                </a>
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                  <span className="contact-detail-label">WHATSAPP</span>
                  <span>+255 759 223 343 <ArrowUpRight /></span>
                </a>
                <a href={`mailto:${emailAddress}`}>
                  <span className="contact-detail-label">EMAIL</span>
                  <span>{emailAddress}</span>
                </a>
                <div className="contact-location">
                  <span className="contact-detail-label">LOCATION</span>
                  <span>Wawi, Chake Chake, Pemba, Tanzania</span>
                </div>
              </div>
              <div className="contact-actions">
                <a className="button button-primary contact-button" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp me <ArrowUpRight />
                </a>
                <a className="button button-secondary" href={`mailto:${emailAddress}`}>
                  Send an email <ArrowUpRight />
                </a>
                <a className="button button-secondary" href={githubUrl} target="_blank" rel="noopener noreferrer">
                  <GithubMark /> GitHub <ArrowUpRight />
                </a>
              </div>
            </div>
            <div className="contact-decoration" aria-hidden="true">
              <span className="contact-ring contact-ring-one" />
              <span className="contact-ring contact-ring-two" />
              <span className="contact-cross">+</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <a className="footer-brand" href="#home" aria-label="Back to top">HK<span>.</span></a>
          <p>ICT Instructor · Technical Support · Full-Stack Web Developer</p>
          <span className="footer-location">Wawi, Chake Chake, Pemba, Tanzania</span>
          <a className="footer-github" href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <GithubMark />
          </a>
          <span className="copyright">© 2026 HK</span>
        </div>
      </footer>
    </>
  );
}
