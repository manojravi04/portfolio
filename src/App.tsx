// Phase 0 shell: static layout. Typed content data and the interactive index come in Phases 1 and 2.
const github = "https://github.com/manojravi04";
const linkedin = "https://www.linkedin.com/in/manoj-ravichandran-8b53b02b2/";

const experience = [
  {
    role: "Software Developer (Academic Capstone)",
    organization: "Canadian Space Agency-sponsored capstone, York University",
    dates: "Sep 2026–Present",
    summary:
      "Student team project building a dashboard that helps satellite operators review possible collisions. I work on processing conjunction messages, grouping them into events, saving them in the browser, and automated tests.",
  },
  {
    role: "Web Developer",
    organization: "Golang Developer Student Club",
    dates: "Sep 2024–May 2025",
    summary:
      "Built responsive React and Tailwind CSS interfaces and CRUD features for a Jira-style project tracker, working through Git pull requests and code reviews.",
  },
];

const projects = [
  { name: "ShopCheckQA", category: "Test Automation", url: `${github}/ShopCheck-QA-Framework` },
  { name: "DeployWatch", category: "Backend / Reliability", url: `${github}/deploywatch` },
  {
    name: "CSA Collision Avoidance Detection System",
    category: "Sponsored team capstone",
    url: "https://github.com/eszain/project12_code",
  },
  { name: "Smart Laundromat", category: "Full-stack team project" },
  {
    name: "BookAtlas",
    category: "Full-stack team project",
    url: "https://github.com/OwenHZhu/EECS4314-Project",
  },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header container">
        <a className="wordmark" href="#about" aria-label="Manoj, back to top">
          manoj<span>.</span>
        </a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main" className="container" tabIndex={-1}>
        <section id="about" className="hero">
          <div>
            <p className="eyebrow">Software Engineering Student, York University</p>
            <h1>Manoj Ravichandran</h1>
            <p className="lead">
              I'm a fourth-year student who builds web applications, backend systems, and automated
              testing tools, with an interest in making software reliable and easy to use.
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                View projects
              </a>
              <a className="text-link" href={github}>
                GitHub
              </a>
              <a className="text-link" href={linkedin}>
                LinkedIn
              </a>
            </div>
          </div>
          <div className="portrait">
            <span aria-hidden="true">MR</span>
            <small>Portrait to be added</small>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <ol className="experience">
            {experience.map((job) => (
              <li key={job.organization}>
                <p className="dates">{job.dates}</p>
                <div>
                  <h3>{job.role}</h3>
                  <p className="organization">{job.organization}</p>
                  <p>{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Selected projects</h2>
          <div className="index">
            <ol className="index-list">
              {projects.map((project, i) => (
                <li key={project.name} className={i === 0 ? "selected" : undefined}>
                  <span className="number" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>
                      {project.url ? (
                        <a href={project.url}>
                          {project.name}
                          <span className="arrow" aria-hidden="true">
                            {"↗\uFE0E" /* text form, not emoji */}
                          </span>
                        </a>
                      ) : (
                        project.name
                      )}
                    </h3>
                    <p>{project.category}</p>
                  </div>
                </li>
              ))}
            </ol>
            <article className="preview" aria-label="ShopCheckQA preview">
              <div className="screenshot">Screenshot to be added</div>
              <p className="eyebrow">Test Automation</p>
              <h3>ShopCheckQA</h3>
              <p>
                Java-based UI and API automation framework with cross-browser testing, CI, and
                public test reports.
              </p>
              <p className="tech">Java, Selenium WebDriver, TestNG, REST Assured, GitHub Actions</p>
              <div className="actions">
                <a className="text-link" href={`${github}/ShopCheck-QA-Framework`}>
                  GitHub
                </a>
                <a className="text-link" href="https://manojravi04.github.io/ShopCheck-QA-Framework/">
                  Live test report
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact container">
        <h2>Let's connect.</h2>
        <div className="actions">
          <a className="text-link" href={linkedin}>
            LinkedIn
          </a>
          <a className="text-link" href={github}>
            GitHub
          </a>
        </div>
      </footer>
    </>
  );
}
