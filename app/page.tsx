import Image from "next/image";
import { PROFILE, SUMMARY, FOCUS_AREAS, SKILLS, EXPERIENCE, PROJECTS, EDUCATION, CONTACT } from "./lib/data";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <header className="site-header">
        <nav className="site-nav page" aria-label="Main navigation">
          <a className="site-name" href="#top">
            {PROFILE.name}
          </a>
          <ul>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="page">
        <section className="intro" aria-labelledby="intro-heading">
          <Image
            className="intro-photo"
            src={PROFILE.photo}
            alt={PROFILE.photoAlt}
            width={640}
            height={640}
            priority
          />
          <div>
            <h1 id="intro-heading">{PROFILE.name}</h1>
            <p className="intro-title">{PROFILE.title}</p>
            <p className="intro-focus">{PROFILE.focus}</p>
            <p className="intro-meta">
              {PROFILE.employer} · {PROFILE.location}
            </p>
            <ul className="intro-links">
              <li>
                <a className="button button-primary" href={CONTACT.resume} target="_blank" rel="noopener noreferrer">
                  Résumé (PDF)
                </a>
              </li>
              <li>
                <a className="button" href={`mailto:${CONTACT.email}`}>
                  Email
                </a>
              </li>
              <li>
                <a className="button" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="button" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          {SUMMARY.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className="focus-areas" aria-label="Areas of focus">
            {FOCUS_AREAS.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <dl className="skills">
            {SKILLS.map((group) => (
              <div key={group.label} className="skill-group">
                <dt>{group.label}</dt>
                <dd>
                  <ul className="tags">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          {EXPERIENCE.map((job) => (
            <article key={`${job.company}-${job.period}`} className="entry">
              <header className="entry-header">
                <div>
                  <h3>{job.role}</h3>
                  <p className="entry-org">{job.company}</p>
                </div>
                <p className="entry-meta">
                  <span>{job.period}</span>
                  <span>{job.location}</span>
                </p>
              </header>
              <ul className="bullets">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <ul className="projects">
            {FEATURED_PROJECTS.map((project) => (
              <li key={project.slug} className="project">
                <h3>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.name}
                  </a>
                </h3>
                <p className="project-domain">{project.domain}</p>
                <p>{project.description}</p>
                <p className="project-stack">{project.stack.join(" · ")}</p>
              </li>
            ))}
          </ul>
          <p className="more">
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
              More projects on GitHub
            </a>
          </p>
        </section>

        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          {EDUCATION.map((degree) => (
            <article key={degree.degree} className="entry">
              <header className="entry-header">
                <div>
                  <h3>{degree.degree}</h3>
                  <p className="entry-org">{degree.school}</p>
                </div>
                <p className="entry-meta">
                  {degree.period ? <span>{degree.period}</span> : null}
                  {degree.note ? <span>{degree.note}</span> : null}
                </p>
              </header>
            </article>
          ))}
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <p>
            The best way to reach me is by email at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. I am also
            on{" "}
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{" "}
            and{" "}
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </p>
        </section>
      </main>

      <footer className="site-footer page">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
      </footer>
    </>
  );
}
