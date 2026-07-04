import "./Contact.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFileAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <footer id="contact" className="contact">

      <h2>Let's Connect</h2>

      <p>
        I'm always open to discussing new opportunities,
        collaborations, or simply connecting with fellow developers.
      </p>

      <div className="contact-links">

        <a
          href="mailto:akshita.srivastava.1505@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="email"
        >
          <FaEnvelope />
          Email Me
        </a>

        <a
          href="https://github.com/akshitasrivastava20"
          target="_blank"
          rel="noreferrer"
          className="github"
        >
          <FaGithub />
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/akshitasrivastava20"
          target="_blank"
          rel="noreferrer"
          className="linkedin"
        >
          <FaLinkedin />
          LinkedIn
        </a>

        <a
          href="/akshita_resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="resume"
        >
          <FaFileAlt />
          Resume
        </a>

      </div>

      <div className="footer-bottom">

        © {new Date().getFullYear()} Akshita Srivastava

        <span>Built with React ❤️</span>

      </div>

    </footer>
  );
}