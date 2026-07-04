import './Hero.css'

import { TypeAnimation } from "react-type-animation";

export default function Hero() {
    return (
        <div className="hero">
            <div className="hero-text">
                <h2>
          <TypeAnimation
            sequence={[
              "Akshita Srivastava",
              2000,
              
            ]}
            wrapper="span"
            speed={40}
            repeat={0}
            cursor={false}
          />
        </h2>
                <h3>
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              
              
            ]}
            wrapper="span"
            speed={40}
            repeat={0}
            cursor={false}
          />
        </h3>
                <a
                     href="/akshita_resume.pdf"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="resumebtn"
>
  View Resume
</a>
            </div>
            <img src="heroImg.jpg" alt="Akshita Srivastava" />
            


        </div>
    )
}


