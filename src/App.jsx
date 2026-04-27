import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer style={{ textAlign: 'center', padding: '30px', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-glass)', marginTop: '50px' }}>
        <p>&copy; {new Date().getFullYear()} Developed by Aparup Barua</p>
      </footer>
    </div>
  );
}

export default App;
