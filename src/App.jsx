/**
 * App.jsx
 * Root component. Assembles the full portfolio from all section pages.
 * Single-page app with smooth scroll navigation (no route changes needed).
 */

import './App.css';

// Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

// Page / Section components
import Hero from './pages/Hero';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Certificates from './pages/Certificates';
import Resume from './pages/Resume';
import Contact from './pages/Contact';

export default function App() {
  return (
    <div className="app">
      {/* Loading overlay + scroll-to-top FAB */}
      <LoadingScreen />

      {/* Sticky navigation */}
      <Navbar />

      {/* Main content — all sections render on one page */}
      <main className="main-content" id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Resume />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
