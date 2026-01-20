import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Opening from './components/Opening';
import Beginning from './components/Beginning';
import Rise from './components/Rise';
import WorldStage from './components/WorldStage';
import Ensemble from './components/Ensemble';
import Repertoire from './components/Repertoire';
import Performances from './components/Performances';
import Legacy from './components/Legacy';
import Anniversary from './components/Anniversary';
import Press from './components/Press';
import Engage from './components/Engage';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('opening');

  useEffect(() => {
    // Scroll animation observer
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(element => {
      fadeObserver.observe(element);
    });

    // Active section observer
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

    return () => {
      fadeObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
      const targetPosition = element.offsetTop - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <Navbar activeSection={activeSection} onNavClick={scrollToSection} />
      <Opening onCtaClick={() => scrollToSection('beginning')} />
      <Beginning />
      <Rise />
      <WorldStage />
      <Ensemble />
      <Repertoire />
      <Performances />
      <Legacy />
      <Anniversary />
      <Press />
      <Engage />
      <Footer />
    </>
  );
}

export default App;
