// CustomCursor removed to use default system cursor
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Services from './sections/Services';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
;

  return (
    <div>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Education />
        <Services />
        <Contact/>
      </main>
      <Footer />
    </div>
  );
}
