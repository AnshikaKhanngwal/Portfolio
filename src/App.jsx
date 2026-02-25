import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Summary from "./sections/Summary"; 
import TechStack from "./sections/TechStack";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function App() {
  return (
    <main className="bg-[#050505] text-white selection:bg-pink-500/30">
      <Navbar />
      <Hero />
      <Summary /> 
      <TechStack />
      <Projects />
      <Contact /> 
    </main>
  );
}

export default App;

