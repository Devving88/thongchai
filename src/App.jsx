import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/common/Navbar';
import { ThemeSwitcher } from './components/common/ThemeSwitcher';
import { ScrollReveal } from './components/common/ScrollReveal';
import { Home } from './components/sections/Home';
import { About } from './components/sections/About';
import { Portfolio } from './components/sections/Portfolio';
import { Contact } from './components/sections/Contact';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'portfolio', 'contact'];
    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    });

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <div className="bg-dark-900 min-h-screen text-white relative pb-20 lg:pb-0">
        <ThemeSwitcher />
        <Navbar activeTab={activeTab} scrollToSection={scrollToSection} setActiveTab={setActiveTab} />
        <div id="home">
          <Home onNavigate={scrollToSection} setActiveTab={setActiveTab} />
        </div>
        <div id="about">
          <ScrollReveal>
            <About />
          </ScrollReveal>
        </div>
        <div id="portfolio">
          <ScrollReveal>
            <Portfolio />
          </ScrollReveal>
        </div>
        <div id="contact">
          <ScrollReveal>
            <Contact />
          </ScrollReveal>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
