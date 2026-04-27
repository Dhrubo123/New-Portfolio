import { Code, Server, Smartphone, Monitor } from 'lucide-react';
import './About.css';

const About = () => {
  const cards = [
    {
      icon: <Monitor size={32} />,
      title: "Frontend Dev",
      desc: "Creating intuitive, dynamic user interfaces using React and Vue.js."
    },
    {
      icon: <Server size={32} />,
      title: "Backend Dev",
      desc: "Building robust APIs and server-side logic with Laravel and Node.js."
    },
    {
      icon: <Code size={32} />,
      title: "CMS & eCommerce",
      desc: "Customizing and optimizing WordPress and Shopify experiences."
    }
  ];

  return (
    <section id="about" className="section">
      <h2 className="section-title"><span className="gradient-text">About Me</span></h2>
      
      <div className="about-content">
        <div className="about-text glass-container">
          <p>
            I am a passionate <strong>Computer Science & Engineering graduate</strong> with a strong foundation in software development. 
            My journey into tech started with a curiosity about how the web works, which quickly evolved into a career of building 
            full-stack web applications.
          </p>
          <p>
            With hands-on experience in modern JavaScript frameworks like <strong>React and Vue.js</strong>, as well as robust 
            backend technologies like <strong>Laravel</strong>, I bridge the gap between aesthetics and functionality. 
            I also have significant experience delivering tailored e-commerce and content solutions via <strong>WordPress and Shopify</strong>.
          </p>
          <p>
            I am always eager to learn new technologies, solve complex problems, and deliver products that provide genuine value.
          </p>
        </div>

        <div className="about-cards">
          {cards.map((card, index) => (
            <div key={index} className="about-card glass-container hover-effect">
              <div className="card-icon">{card.icon}</div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
