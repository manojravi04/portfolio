import ProjectIndex from "./components/ProjectIndex";
import { experience } from "./data/experience";

const github = "https://github.com/manojravi04";
const linkedin = "https://www.linkedin.com/in/manoj-ravichandran-8b53b02b2/";
const email = "manojravi04@gmail.com";
const resume = `${import.meta.env.BASE_URL}resume.pdf`;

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
              I'm a Software Engineering student at York University with interests in full-stack
              development, backend systems, and software quality. I enjoy turning ideas into
              practical applications and solving technical challenges to make software more reliable
              and intuitive. I'm always looking to learn, explore new technologies, and collaborate
              with people who share a passion for building useful software.
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                View projects
              </a>
              <a className="button secondary" href={resume}>
                Resume<span className="visually-hidden"> (PDF)</span>
              </a>
              <a className="text-link" href={github}>
                GitHub
              </a>
              <a className="text-link" href={linkedin}>
                LinkedIn
              </a>
            </div>
          </div>
          <img
            className="portrait"
            src={`${import.meta.env.BASE_URL}portrait.webp`}
            alt="Portrait of Manoj Ravichandran"
            width={368}
            height={460}
          />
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
          <ProjectIndex />
        </section>
      </main>

      <footer id="contact" className="contact container">
        <h2>Let's connect.</h2>
        <div className="actions">
          <a className="text-link" href={`mailto:${email}`}>
            {email}
          </a>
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
