import CustomCursor from "./componets/CustomCursor";
import Navbar from "./componets/Navbar";
import OverlayMenu from "./componets/OverlayMenu";
import ParticlesBackground from "./componets/ParticlesBackground";
import IntroAnimation from "./componets/IntroAnimation";

// Sections
import Home from "./sections/Home";
import About from "./sections/About";
import Skill from "./sections/Skill";
import Projects from "./sections/Projects";
import Testmonials from "./sections/Testmonials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <div className="relative gradient text-amber-50">

      <CustomCursor />
      <ParticlesBackground />
      <IntroAnimation />

      {/* Main Components */}
      <Navbar />
      <OverlayMenu />

      {/* Sections */}
      <Home />
      <About />
      <Skill />
      <Projects />
      <Testmonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
