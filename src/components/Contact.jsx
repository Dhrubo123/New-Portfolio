import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import CVModal from './CVModal';
import './Contact.css';

const Contact = () => {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <>
      <section id="contact" className="section">
        <h2 className="section-title"><span className="gradient-text">Get In Touch</span></h2>

        <div className="contact-container">
          <div className="contact-info glass-container">
            <h3 className="contact-subtitle">Let's talk about your next project</h3>
            <p className="contact-text">
              Currently looking for new opportunities. Whether you have a question, a project idea,
              or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <Mail className="contact-icon" size={24} />
                <span>aparupdrubha3@gmail.com</span>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" size={24} />
                <span>+8801849933826</span>
              </div>
              <div className="contact-item">
                <MapPin className="contact-icon" size={24} />
                <span>Available Worldwide</span>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <button
                onClick={() => setCvOpen(true)}
                className="btn btn-outline"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                Download CV
              </button>
            </div>
          </div>

          <form className="contact-form glass-container" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="John Doe" required className="form-input" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="john@example.com" required className="form-input" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="How can I help you?" required className="form-input"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-full">Send Message</button>
          </form>
        </div>
      </section>

      <CVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
};

export default Contact;
