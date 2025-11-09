
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import GoToTopButton from '../components/GoToTopButton';
import FloatingSocials from '../components/FloatingSocials';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen page-transition">
      <Navbar />
      <FloatingSocials />
      <Hero />
      <div id="about">
        <About />
      </div>
      <div id="skills">
        <Skills />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="experience">
        <Experience />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
      <GoToTopButton />
    </div>
  );
};

export default Index;
