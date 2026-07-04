import { useState, useEffect } from "react";

import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
     
        <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

     
      <main>
        <Hero />
        <About />
        <Skills/>
        <Projects/>
      </main>
      
        <Contact />
      
    </>
  );
}

export default App;
