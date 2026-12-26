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
import MusicPlayer from './components/MusicPlayer';
import Intro from './components/Intro';
import TechRibbon from './components/three/TechRibbon';
import { CursorGlow } from './components/three/Extras';
import useReveal from './hooks/useReveal';
import useHashScroll from './hooks/useHashScroll';
import { Analytics } from '@vercel/analytics/react';

function App() {
  useReveal();
  useHashScroll();

  return (
    <div className="min-h-screen bg-paper">
      <Intro />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <TechRibbon />
        <Work />
        <Experience />
        <Skills />
        <Method />
        <Wins />
        <Contact />
      </main>
      <Footer />
      <ScrollProgress />
      <MusicPlayer />
      <Analytics />
    </div>
  );
}

export default App;
