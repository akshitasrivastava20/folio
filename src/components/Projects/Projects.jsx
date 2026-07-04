import "./Projects.css";

const projects = [
  {
    title: "Karuna",
    description:
      "An AI-powered hospital management system featuring doctor recommendations, report analysis, patient booking, and staff management.",

    tech: ["React", "Node.js", "Express", "MongoDB"],

    video: "/videos/karuna.mp4",

    github: "https://github.com/yourusername/karuna",

    live: "https://karuna.vercel.app",
  },

  {
    title: "Portfolio",

    description:
      "A modern responsive portfolio built with React featuring dark mode, animations, and smooth scrolling.",

    tech: ["React", "CSS"],

    video: "/videos/portfolio.mp4",

    github: "https://github.com/yourusername/portfolio",

    live: "https://portfolio.vercel.app",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">

      <h2>Projects</h2>

      <div className="projects-container">

        {projects.map((project) => (

          <div className="project-card" key={project.title}>

            <video
              src={project.video}
              autoPlay
              muted
              loop
              playsInline
            />

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">

                {project.tech.map((tech) => (

                  <span key={tech}>{tech}</span>

                ))}

              </div>

              <div className="project-buttons">

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}