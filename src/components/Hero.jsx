import { useState } from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import CVModal from './CVModal';
import './Hero.css';

const Hero = () => {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <>
      <section id="home" className="hero-section">
        <div className="hero-content animate-fade-in">
          <h2 className="hero-greeting">Hello, I'm</h2>
          <h1 className="hero-name gradient-text">Aparup Barua</h1>
          <h3 className="hero-title">Computer Science &amp; Engineer</h3>
          <p className="hero-description">
            A passionate developer specializing in building exceptional digital experiences.
            Currently focused on creating modern, scalable web applications using React, Vue, Laravel, Wordpress and Shopify.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
            <button
              onClick={() => setCvOpen(true)}
              className="btn btn-outline"
            >
              Download CV
            </button>
          </div>

          <div className="hero-social">
            <a href="https://github.com/Dhrubo123" className="social-icon" aria-label="GitHub">
              <GithubIcon size={24} />
            </a>

            <a href="https://www.linkedin.com/in/aparup-barua-16b39122a/" className="social-icon" aria-label="LinkedIn">
              <LinkedinIcon size={24} />
            </a>

            <a
              href="mailto:aparupdrubha3@gmail.com"
              className="social-icon"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
        <div className="hero-image-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="hero-image-blob">
            <div className="blob-content">
              <img src="/Picture1.jpg" alt="Aparup" className="hero-avatar" />
            </div>
          </div>
        </div>
      </section>

      <CVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
};

export default Hero;
