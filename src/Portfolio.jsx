import { useState } from 'react';
import './Portfolio.css';

// ==========================================
// PROJECT DATA
// ==========================================

const projects = [
  {
    number: '01',
    name: 'CloudGuard',
    subtitle: 'AWS IAM Security',
    status: 'IN PROGRESS',
    color: 'red',
    tags: ['AWS IAM', 'Least Privilege', 'MFA'],
    description:
      'A hands-on project focused on securing cloud identities and resources through carefully scoped permissions, IAM roles, policy reviews, and stronger authentication.',
    points: [
      'Design least-privilege IAM policies',
      'Configure roles and controlled access',
      'Review permissions and apply MFA',
    ],
    repo: '',
  },
  {
    number: '02',
    name: 'Cloud Security Monitoring',
    subtitle: 'AWS Detection & Response',
    status: 'PLANNED',
    color: 'green',
    tags: ['CloudTrail', 'GuardDuty', 'CloudWatch'],
    description:
      'A cloud monitoring lab exploring how AWS activity is logged, suspicious events are surfaced, and security findings are investigated.',
    points: [
      'Enable and review CloudTrail events',
      'Explore GuardDuty findings',
      'Build CloudWatch alarms and document triage',
    ],
    repo: '',
  },
  {
    number: '03',
    name: 'Cloud Red Team Lab',
    subtitle: 'AWS Security Assessment',
    status: 'PLANNED',
    color: 'blue',
    tags: ['AWS', 'VPC', 'Assessment'],
    description:
      'An isolated AWS environment for assessing cloud configurations, identifying weaknesses safely, and documenting evidence and remediation.',
    points: [
      'Review IAM permissions and trust',
      'Assess network exposure and security groups',
      'Document findings and remediation',
    ],
    repo: '',
  },
  {
    number: '04',
    name: 'SouqBox',
    subtitle: 'Secure MERN E-Commerce',
    status: 'EXISTING PROJECT',
    color: 'blue',
    tags: ['MERN', 'JWT', 'Stripe', 'AWS S3'],
    description:
      'A full-stack e-commerce application built with React, Node.js, Express, and MongoDB, bringing together authentication, password hashing, input validation, payment integration, and cloud-storage work.',
    points: [
      'JWT authentication and bcrypt password hashing',
      'Input validation and sanitization',
      'Stripe integration and AWS S3 storage work',
    ],
    repo: 'https://github.com/ArciRamona/Souq-Box',
  },
];

// ==========================================
// SKILLS DATA
// ==========================================

const skills = [
  ['CLOUD', 'AWS', 'IAM · S3 · CloudTrail'],
  ['CLOUD', 'Azure', 'Cloud fundamentals'],
  ['SECURITY', 'Security', 'Access control · Security basics'],
  ['SYSTEMS', 'Linux', 'CLI · Users · Permissions'],
  ['CODE', 'Python', 'Scripting · Automation'],
  ['CODE', 'JavaScript', 'React · Node.js'],
  ['DATA', 'SQL', 'PostgreSQL · MongoDB'],
  ['TOOLS', 'Git', 'GitHub · Docker'],
];

// ==========================================
// LEARNING AND CERTIFICATION STATUS
// ==========================================

const learning = [
  ['Linux Fundamentals', 'COMPLETED', 'done'],
  ['Full-Stack / MERN Development', 'COMPLETED', 'done'],
  ['CompTIA Network+ (N10-009)', 'IN PROGRESS', 'active'],
  ['Google Cybersecurity Certificate', 'IN PROGRESS', 'active'],
  ['CompTIA Security+ (SY0-701)', 'PLANNED', 'planned'],
  ['AWS Solutions Architect – Associate', 'PLANNED', 'planned'],
  ['AWS Security Specialty', 'FUTURE GOAL', 'planned'],
];

// ==========================================
// REUSABLE SECTION HEADING
// ==========================================

function SectionTitle({ eyebrow, children }) {
  return (
    <div className="section-title">
      <span>{eyebrow}</span>
      <h2>{children}</h2>
    </div>
  );
}

// ==========================================
// MAIN PORTFOLIO COMPONENT
// ==========================================

export default function Portfolio() {
  // Controls whether the mobile navigation menu is open.
  const [menuOpen, setMenuOpen] = useState(false);

  // Navigation labels and the page sections they link to.
  const navigationItems = [
    ['Home', '#top'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Learning', '#learning'],
    ['Contact', '#contact'],
  ];

  return (
    <div className="portfolio-shell" id="top">

      {/* ======================================
          HEADER AND NAVIGATION
      ====================================== */}

      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark">⌑</span>

          <span>
            <b>GLADYS ANDO DOROIN</b>
            <small>CLOUD SECURITY ENGINEERING PORTFOLIO</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navigationItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          className="cv-button"
          href="/Gladys_Doroin_Cybersecurity_Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          ↓ <span>Download CV</span>
        </a>
      </header>

      <main>

        {/* ======================================
            HERO / INTRODUCTION SECTION
        ====================================== */}

        <section className="hero-section">
          <div className="hero-copy">
            <p className="terminal-line">
              HELLO, I'M GLADYS <span>_</span>
            </p>

            <h1>
              Building a more
              <br />
              <em>secure cloud.</em>
            </h1>

            <h2>Aspiring Cloud Security Engineer</h2>

            <p className="hero-meta">
              AWS CLOUD SECURITY <i />
              CYBERSECURITY <i />
              SECURE SOFTWARE DEVELOPMENT
            </p>

            <p className="hero-description">
              I am a Computer Science student focused on building secure,
              scalable, and resilient cloud environments through hands-on
              projects, cybersecurity training, and continuous learning.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#projects">
                Explore my projects <b>↗</b>
              </a>

              <a
                className="button-outline"
                href="https://github.com/ArciRamona"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>

            <div className="hero-status">
              <span className="pulse-dot" />
              OPEN TO LEARNING, COLLABORATION &amp; OPPORTUNITIES
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="/Neon-CyberSecurity3.jpeg"
              alt="Gladys at a neon-lit cybersecurity workstation with four monitors"
            />

            <div className="visual-caption">
              <span>01 / CLOUD DEFENSE</span>
              <span>DETECT · PROTECT · RESPOND</span>
            </div>
          </div>
        </section>

        {/* ======================================
            QUICK INFORMATION STRIP
        ====================================== */}

        <div className="info-strip">
          <div>
            <span>⌂</span>
            <p>
              <b>EDUCATION</b>
              <small>BS Computer Science · In progress</small>
            </p>
          </div>

          <div>
            <span>◈</span>
            <p>
              <b>FOCUS AREA</b>
              <small>Cloud Security Engineering</small>
            </p>
          </div>

          <div>
            <span>⌁</span>
            <p>
              <b>CORE INTERESTS</b>
              <small>AWS · SOC · GRC · Secure Development</small>
            </p>
          </div>

          <div>
            <span>↗</span>
            <p>
              <b>LONG-TERM GOAL</b>
              <small>Cloud Security Engineer</small>
            </p>
          </div>
        </div>

        {/* ======================================
            ABOUT AND FEATURED PROJECTS
        ====================================== */}

        <section className="about-projects section-wrap" id="about">

          {/* About me card */}
          <article className="about-card panel">
            <SectionTitle eyebrow="01 / PROFILE">
              About me
            </SectionTitle>

            <p>
              I am a Computer Science student and aspiring{' '}
              <strong>Cloud Security Engineer</strong> with a foundation in
              secure web development, networking, Linux, Python, and cloud
              technologies.
            </p>

            <p>
              I am developing practical skills in AWS identity and access
              management, security monitoring, threat detection, and cloud
              security assessment through structured learning and hands-on
              projects.
            </p>

            <p>
              My background also includes full-stack development and training
              in bookkeeping and financial data management, giving me an
              appreciation for data integrity, access control, and secure
              business systems.
            </p>

            <a className="text-link" href="#contact">
              Let's connect <span>↗</span>
            </a>
          </article>

          {/* Featured project cards */}
          <section className="projects-panel panel" id="projects">
            <div className="projects-heading">
              <SectionTitle eyebrow="02 / SELECTED WORK">
                Featured projects
              </SectionTitle>

              <span className="count-label">04 / FLAGSHIP BUILDS</span>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <article
                  className={`project-card ${project.color}`}
                  key={project.number}
                >
                  <div className="project-top">
                    <span className="project-number">
                      /{project.number}
                    </span>

                    <span className="project-status">
                      {project.status}
                    </span>
                  </div>

                  <div className="project-symbol">
                    {project.number === '01'
                      ? '⌑'
                      : project.number === '02'
                        ? '⌁'
                        : project.number === '03'
                          ? '◉'
                          : '▣'}
                  </div>

                  <h3>{project.name}</h3>
                  <h4>{project.subtitle}</h4>

                  <p>{project.description}</p>

                  <ul>
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {project.repo ? (
                    <a
                      className="project-link"
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      VIEW REPOSITORY ↗
                    </a>
                  ) : (
                    <span className="project-link muted">
                      CASE STUDY IN DEVELOPMENT
                    </span>
                  )}
                </article>
              ))}
            </div>
          </section>
        </section>

        {/* ======================================
            TECHNICAL SKILLS AND LEARNING
        ====================================== */}

        <section className="skills-learning section-wrap" id="skills">

          {/* Skills grid */}
          <div className="panel skills-panel">
            <SectionTitle eyebrow="03 / TOOLKIT">
              Technical skills
            </SectionTitle>

            <p className="section-intro">
              A growing toolkit across cloud platforms, security fundamentals,
              systems, and software development.
            </p>

            <div className="skills-grid">
              {skills.map(([group, name, detail]) => (
                <div className="skill-tile" key={name}>
                  <small>{group}</small>
                  <b>{name}</b>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Learning and certification list */}
          <div className="panel learning-panel" id="learning">
            <SectionTitle eyebrow="04 / DEVELOPMENT">
              Certifications &amp; learning
            </SectionTitle>

            <p className="section-intro">
              A transparent view of completed training and current learning
              goals.
            </p>

            <div className="learning-list">
              {learning.map(([name, status, state]) => (
                <div className="learning-item" key={name}>
                  <span className={`learning-icon ${state}`}>
                    {state === 'done'
                      ? '✓'
                      : state === 'active'
                        ? '↗'
                        : '○'}
                  </span>

                  <b>{name}</b>
                  <small className={state}>{status}</small>
                </div>
              ))}
            </div>

            <p className="honesty-note">
              Coursework and planned certifications are labelled separately
              from earned credentials.
            </p>
          </div>
        </section>

        {/* ======================================
            CAREER DIRECTION
        ====================================== */}

        <section className="journey-section section-wrap">
          <div className="journey-inner">
            <SectionTitle eyebrow="05 / DIRECTION">
              Where I'm heading
            </SectionTitle>

            <p>
              My goal is to grow into a cloud security role by combining
              computer science fundamentals, practical AWS engineering,
              security operations, and governance awareness.
            </p>

            <div className="journey-tags">
              <span>01 / LEARN</span>
              <span>02 / BUILD</span>
              <span>03 / DOCUMENT</span>
              <span>04 / IMPROVE</span>
            </div>
          </div>
        </section>

        {/* ======================================
            CONTACT SECTION
        ====================================== */}

        <section className="contact-section section-wrap" id="contact">
          <div>
            <SectionTitle eyebrow="06 / GET IN TOUCH">
              Let's connect.
            </SectionTitle>

            <p>
              I welcome connections with cloud and cybersecurity professionals,
              recruiters, and technology teams. I'm interested in learning,
              collaborating on practical security projects, and exploring
              opportunities to contribute while growing in cloud security
              engineering.
            </p>
          </div>

          <div className="contact-actions">
            <a className="button-primary" href="mailto:gbav.business@gmail.com">
              Email me ↗
            </a>

            <a
              className="button-outline"
              href="https://github.com/ArciRamona"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>
      </main>

      {/* ======================================
          FOOTER
      ====================================== */}

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} GLADYS ANDO DOROIN</span>
        <span>
          SECURE BY DESIGN <b>●</b> BUILT WITH CURIOSITY
        </span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
