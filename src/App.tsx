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
  const handleCursor = (_text: string, _isHovering: boolean) => {
    // no-op cursor handler for components that expect a callback
  };

  return (
    <div>
      <Navigation onSetCursor={handleCursor} />
      <main>
        <Hero />
        <About />
        <Work onSetCursor={handleCursor} />
        <Skills />
        <Experience />
        <Education />
        <Services />
        <Contact onSetCursor={handleCursor} />
      </main>
      <Footer />
    </div>
  );
}
