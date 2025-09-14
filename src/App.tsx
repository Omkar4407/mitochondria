import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Functions from './components/Functions';
import DeepDive from './components/DeepDive';
import FunFacts from './components/FunFacts';
import Quiz from './components/Quiz';
import About from './components/About';
import { useActiveSection } from './hooks/useActiveSection';

function App() {
  const activeSection = useActiveSection();

  useEffect(() => {
    // Smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Navigation activeSection={activeSection} />
      <main>
        <Hero />
        <Overview />
        <Functions />
        <DeepDive />
        <FunFacts />
        <Quiz />
        <About />
      </main>
    </motion.div>
  );
}

export default App;