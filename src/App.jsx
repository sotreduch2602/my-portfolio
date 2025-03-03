import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import Skills from "./components/Skills";

const App = () => {
  return (
    <main className="mx=auto overflow-x-hidden antialiased">
      <div className="bg-image fixed inset-0 bg-cover bg-fixed"></div>
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Project />
        <Skills/>
      </div>
    </main>
  );
};

export default App;
