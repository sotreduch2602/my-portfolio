import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import DProject from "./components/DProject";

const App = () => {
  return (
    <main className="mx=auto overflow-x-hidden antialiased">
      <div className="bg-image fixed inset-0 bg-cover bg-fixed bg-center"></div>
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Project />
        <DProject />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </div>
    </main>
  );
};

export default App;
