/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#e5e5e5] selection:bg-[#22d3ee]/30 selection:text-white">
      {/* Custom interactively animated cursor */}
      <CustomCursor />

      {/* Dynamic Grid Overlays and ambient backing lights */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#111115_1px,transparent_1px)] bg-[size:100%_4.5rem] opacity-20 pointer-events-none z-0" />
      
      {/* Header element */}
      <Navbar />

      {/* Frame layout components */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      {/* Footer element */}
      <Footer />
    </div>
  );
}
