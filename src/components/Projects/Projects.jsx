import "./Projects.css";

const projects = [
  {
    title: "Anveshna",
    description:
      "Anveshna is an anime streaming website that lets you watch your favorite anime 🌸, powered by a scalable backend and streaming API.",

    tech: ["Next.js",
"Bun",
"Hono",
"Docker",
"GCP Cloud Run",
"Fastify",
"Hono ", "CF Worker Proxy",
"HLS Streaming",
"Shadcn UI"],

    video: "https://cdn2.devxoshakya.xyz/folio/anveshna.webm",

    github: "https://github.com/akshitasrivastava20/anveshnahono",

    live: "https://anveshna.akshita.dev/",
  },

  {
    title: "Singularity",

    description:
      "Singularity is a RAG-powered academic SaaS platform that automates result analysis and slashes repeated institutional queries by 80–90% across AKTU-affiliated colleges.",

    tech: ["Next.js",
"FastAPI",
"Cloudflare Workers",
"MongoDB",
"Prisma",
"Clerk",
"DodoPayments",
"Turborepo",
"Bun",
"Shadcn UI"],

    video: "https://cdn2.devxoshakya.xyz/folio/singularity.webm",

    github: "https://github.com/akshitasrivastava20/singularity-new-rag",

    live: "https://s.akshita.dev/",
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