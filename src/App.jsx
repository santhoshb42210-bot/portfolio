import { useEffect, useState } from "react";
import "./App.css";

/* =====================================================
   PORTFOLIO DATA
   Edit your details here. You do not need to change
   anything else in this file for normal updates.
   ===================================================== */
const portfolioData = {
  // Hero section
  name: "Santhosh",
  nameHighlight: "B.", // shown in the purple/blue gradient
  role: "Computer Science Engineering Student",
  intro:
    "Passionate about building innovative solutions, exploring technology and turning ideas into reality.",
  profileImage: `${import.meta.env.BASE_URL}profile.jpg.webp`, // put profile.jpg inside the "public" folder

  // About Me section
  about:
    "I am a Computer Science Engineering student at Sri Sai Ram Engineering College, Chennai. I enjoy learning web development and creating useful applications.",
  aboutCardTitle: "Always Learning",
  aboutCardText:
    "Learning new technologies and improving my programming skills through projects.",
  aboutInfo: [
    { icon: "🎓", text: "B.E. Computer Science" },
    { icon: "📍", text: "Chennai, India" },
    { icon: "💻", text: "Web Development" },
    { icon: "🚀", text: "Project Based Learning" },
  ],

  // Skills section
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "C",
    "C++",
    "MySQL",
    "GitHub",
  ],

  // Education section
  education: {
    degree: "B.E. Computer Science Engineering",
    college: "Sri Sai Ram Engineering College",
    location: "Chennai, India",
    semester: "3rd Semester",
    cgpa: "8.65",
  },

  // Certifications section
  // "type" decides which group the card appears in:
  // "NPTEL Certification" or "Diploma Course"
  certifications: [
    { icon: "🏅", title: "The Joy of Computing using Python", type: "NPTEL Certification" },
    { icon: "🌍", title: "Sustainable Development Goals (SDG)", type: "NPTEL Certification" },
    { icon: "🧠", title: "Data Structures", type: "NPTEL Certification" },
    { icon: "📘", title: "Diploma in C", type: "Diploma Course" },
    { icon: "📗", title: "Diploma in C++", type: "Diploma Course" },
    { icon: "🐍", title: "Diploma in Python", type: "Diploma Course" },
  ],

  // Projects section
  // Leave "link" as "" if the project has no link yet.
  projects: [
    {
      title: "CampusBot",
      type: "Main Project",
      description:
        "A college chatbot concept to help students find campus information.",
      tech: "React • Chatbot",
      link: "",
    },
    {
      title: "Calculator",
      type: "Mini Project",
      description:
        "A simple calculator with interactive buttons and arithmetic operations.",
      tech: "HTML • CSS • JavaScript",
      link: "https://santhoshb42210-bot.github.io/mern-internship-javascript/",
    },
    {
      title: "To-Do Manager",
      type: "Mini Project",
      // TODO: replace this placeholder with your own description and tech
      description: "Add a short description of your To-Do Manager here.",
      tech: "Add tech stack here",
      link: "https://santhoshb42210-bot.github.io/react-todo-manager/",
    },
  ],

  // Contact page (replace the placeholders with your real details)
  contact: {
    email: "santhosh.b42210@gmail.com",
    phone: "+91 7397655866",
    github: "https://github.com/santhoshb42210-bot",
    linkedin: "https://www.linkedin.com/in/santhosh-b-69578737a",
  },
};

/* =====================================================
   PAGE LINK
   A link that switches pages without reloading.
   "to" is the page name: "home" or "contact".
   ===================================================== */
function PageLink({ to, goToPage, className, children }) {
  function handleClick(event) {
    event.preventDefault(); // stop the browser from jumping
    goToPage(to);
  }

  return (
    <a href={`#${to}`} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}

/* =====================================================
   NAVBAR (shown on every page)
   The link of the current page gets the "active" class.
   ===================================================== */
function Navbar({ page, goToPage }) {
  return (
    <nav className="navbar">
      <PageLink to="home" goToPage={goToPage} className="logo">
        <span>&lt;/&gt;</span> {portfolioData.name}
      </PageLink>

      <div className="nav-links">
        <PageLink
          to="home"
          goToPage={goToPage}
          className={page === "home" ? "active" : ""}
        >
          Home
        </PageLink>
        <PageLink
          to="contact"
          goToPage={goToPage}
          className={page === "contact" ? "active" : ""}
        >
          Contact
        </PageLink>
      </div>
    </nav>
  );
}

/* =====================================================
   FOOTER (shown on every page)
   ===================================================== */
function Footer() {
  return (
    <footer>
      <p>
        Designed & Built by {portfolioData.name} {portfolioData.nameHighlight}
      </p>
      <p>© 2026 All rights reserved.</p>
    </footer>
  );
}

/* =====================================================
   PROJECT CARD
   If a project has no link yet, a disabled label is shown
   instead of a broken button.
   ===================================================== */
function ProjectCard({ project, index }) {
  // Turn "React • Chatbot" into ["React", "Chatbot"] so each one becomes a chip
  const techList = project.tech.split("•").map((item) => item.trim());

  // The main project gets an extra glowing style
  const isMain = project.type === "Main Project";

  return (
    <div
      className={`project-card reveal ${isMain ? "featured" : ""}`}
      style={{ "--delay": `${index * 0.12}s` }}
    >
      <div className="project-top">
        <div className="project-icon">&lt;/&gt;</div>
        <span className="project-badge">
          {isMain ? "★ " : ""}
          {project.type}
        </span>
      </div>

      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="project-tech">
        {techList.map((tech) => (
          <span className="tech-chip" key={tech}>
            {tech}
          </span>
        ))}
      </div>

      {project.link ? (
        <a
          href={project.link}
          className="project-link"
          target="_blank"
          rel="noreferrer"
        >
          View Project <span className="arrow">↗</span>
        </a>
      ) : (
        <span className="project-link disabled">Link coming soon</span>
      )}
    </div>
  );
}

/* =====================================================
   HOME PAGE
   Hero, About, Skills, Education, Certifications, Projects
   ===================================================== */
function HomePage({ goToPage }) {
  const { education } = portfolioData;

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hello">✦ Hello, I'm</div>

          <h1>
            {portfolioData.name} <span>{portfolioData.nameHighlight}</span>
          </h1>

          <h2>{portfolioData.role}</h2>
          <p>{portfolioData.intro}</p>

          <div className="hero-buttons">
            {/* Normal link: scrolls down to the Projects section */}
            <a href="#projects" className="btn primary">
              View My Projects →
            </a>

            {/* Switches to the Contact page */}
            <PageLink to="contact" goToPage={goToPage} className="btn secondary">
              Contact Me
            </PageLink>
          </div>

          <div className="social-links">
            <a
              href={portfolioData.contact.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a href={`mailto:${portfolioData.contact.email}`}>Email ↗</a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-glow">
            {/* Shown only if the photo is missing */}
            <span className="photo-initial">{portfolioData.name[0]}</span>
            <img
              src={portfolioData.profileImage}
              alt="My profile"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
        </div>
      </section>

      {/* ---------- ABOUT ME ---------- */}
      <section className="section about" id="about">
        <div className="section-heading reveal">
          <span>About Me</span>
          <h2>Who Am I?</h2>
        </div>

        <div className="about-content">
          <div className="about-card reveal">
            <div className="code-icon">&lt; / &gt;</div>
            <h3>{portfolioData.aboutCardTitle}</h3>
            <p>{portfolioData.aboutCardText}</p>
          </div>

          <div className="about-text reveal">
            <p>{portfolioData.about}</p>

            <div className="info-grid">
              {portfolioData.aboutInfo.map((item) => (
                <div key={item.text}>
                  <span>{item.icon}</span>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section className="section" id="skills">
        <div className="section-heading reveal">
          <span>My Skills</span>
          <h2>Technologies I Use</h2>
        </div>

        <div className="skills-grid">
          {portfolioData.skills.map((skill, index) => (
            <div
              className="skill-card reveal"
              key={skill}
              style={{ "--delay": `${index * 0.06}s` }}
            >
              <span className="skill-dot"></span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- EDUCATION ---------- */}
      <section className="section" id="education">
        <div className="section-heading reveal">
          <span>Education</span>
          <h2>My Academic Journey</h2>
        </div>

        <div className="education-card reveal">
          <div className="education-icon">🎓</div>

          <div className="education-details">
            <h3>{education.degree}</h3>
            <p>{education.college}</p>
            <p>{education.location}</p>
          </div>

          <div className="cgpa-box">
            <strong>{education.cgpa}</strong>
            <span>{education.semester} CGPA</span>
          </div>
        </div>
      </section>

      {/* ---------- CERTIFICATIONS ---------- */}
      <section className="section" id="certifications">
        <div className="section-heading reveal">
          <span>Certifications</span>
          <h2>Courses I Have Completed</h2>
        </div>

        {["NPTEL Certification", "Diploma Course"].map((group) => (
          <div key={group}>
            <h3 className="cert-group-title">{group}s</h3>
            <div className="cert-grid">
              {portfolioData.certifications
                .filter((cert) => cert.type === group)
                .map((cert, index) => (
                  <div
                    className="cert-card reveal"
                    key={cert.title}
                    style={{ "--delay": `${index * 0.1}s` }}
                  >
                    <div className="cert-icon">{cert.icon}</div>
                    <div>
                      <h3>{cert.title}</h3>
                      <p>{cert.type}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section className="section" id="projects">
        <div className="section-heading reveal">
          <span>My Work</span>
          <h2>Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}

/* =====================================================
   CONTACT PAGE
   Email, phone, GitHub and LinkedIn
   ===================================================== */
function ContactPage({ goToPage }) {
  const { contact } = portfolioData;

  // Each card on the page is built from this list
  const contactItems = [
    {
      icon: "✉️",
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
    },
    {
      icon: "📞",
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, "")}`,
      external: false,
    },
    {
      icon: "🐙",
      label: "GitHub",
      value: contact.github,
      href: contact.github,
      external: true,
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: contact.linkedin,
      href: contact.linkedin,
      external: true,
    },
  ];

  return (
    <section className="section contact-page">
      <div className="section-heading reveal">
        <span>Get In Touch</span>
        <h2>Let's Connect</h2>
      </div>

      <p className="contact-intro reveal">
        I'm interested in learning, collaborating and working on meaningful
        projects.
      </p>

      <div className="contact-grid">
        {contactItems.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            className="contact-card reveal"
            style={{ "--delay": `${index * 0.1}s` }}
            // Open GitHub and LinkedIn in a new tab
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
          >
            <div className="contact-icon">{item.icon}</div>
            <h3>{item.label}</h3>
            <p>{item.value}</p>
          </a>
        ))}
      </div>

      <PageLink to="home" goToPage={goToPage} className="btn secondary back-btn">
        ← Back to Home
      </PageLink>
    </section>
  );
}

/* =====================================================
   MAIN APP
   "page" remembers which page is showing.
   Change it with goToPage("home") or goToPage("contact").
   ===================================================== */
function App() {
  const [page, setPage] = useState("home");

  function goToPage(name) {
    setPage(name);
    window.scrollTo(0, 0); // start the new page at the top
  }

  // Scroll animation: every element with the "reveal" class
  // fades in the first time it appears on screen.
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");

    // Very old browsers: just show everything
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [page]); // run again each time the page changes

  return (
    <div className="portfolio">
      <Navbar page={page} goToPage={goToPage} />

      {/* key={page} restarts the fade-in animation on every page change */}
      <main key={page} className="page">
        {page === "home" ? (
          <HomePage goToPage={goToPage} />
        ) : (
          <ContactPage goToPage={goToPage} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
