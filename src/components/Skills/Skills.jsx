import "./Skills.css";

import {
  siReact,
  siNextdotjs,
  siHtml5,
  siCss,
  siJavascript,
  siNodedotjs,
  siExpress,
  siMongodb,
  siMysql,
  siOpenjdk,
  siDocker,
} from "simple-icons";

const skills = [
  siReact,
  siNextdotjs,
  siHtml5,
  siCss,
  siJavascript,
  siNodedotjs,
  siExpress,
  siMongodb,
  siMysql,
  siOpenjdk,
  siDocker,
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2>Skills</h2>

      <div className="marquee">
        <div className="marquee-track">
          {[...skills, ...skills].map((icon, index) => (
            <div className="skill-card" key={index}>
              <div
                className="skill-icon"
                style={{ color: `#${icon.hex}` }}
                dangerouslySetInnerHTML={{
                  __html: icon.svg.replace(
                    "<svg",
                    '<svg fill="currentColor"'
                  ),
                }}
              />

              <h3>{icon.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}