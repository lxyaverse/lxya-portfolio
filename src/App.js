import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Method from './components/Method';
import Wins from './components/Wins';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import useReveal from './hooks/useReveal';
import { Analytics } from '@vercel/analytics/react';

function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Method />
        <Wins />
        <Contact />
      </main>
      <Footer />
      <ScrollProgress />
      <Analytics />
    </div>
  );
}

export default App;
