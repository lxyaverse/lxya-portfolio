import React, { useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";
import { Analytics } from "@vercel/analytics/react";
import { track } from "@vercel/analytics";

function App() {
  useEffect(() => {
    // Set dark mode by default
    document.documentElement.classList.add('dark');

    // Track each app visit so traffic appears in analytics events.
    track("site_visit", {
      path: window.location.pathname,
      referrer: document.referrer || "direct",
    });
  }, []);

  return (
    <div className="App min-h-screen bg-gray-900">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <Toaster />
      <Analytics />
    </div>
  );
}

export default App;


