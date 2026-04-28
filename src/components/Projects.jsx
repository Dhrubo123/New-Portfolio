import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A fully functional e-commerce website built with WooCommerce using the Martfury theme. Includes product management, advanced filtering, cart and checkout system, and optimized performance for a smooth user experience.",
      tags: ["WordPress", "WooCommerce", "Martfury Theme"],
      links: { github: "#", live: "https://demoecommerce.w3xplorers.com/" }
    },
    {
      title: "E-Commerce Platform",
      description:
        "A fully functional e-commerce website built with WooCommerce using the Martfury theme. Includes product management, advanced filtering, cart and checkout system, and optimized performance for a smooth user experience.",
      tags: ["Shopify", "Dawn"],
      links: { github: "#", live: "https://tech-see.myshopify.com/" }
    },
    {
      title: "Learning Management System",
      description:
        "A full-featured Learning Management System (LMS) built with Laravel, Vue.js, and MySQL. Features include secure authentication, course management, student enrollment, progress tracking, and an intuitive admin dashboard.",
      tags: ["Laravel", "Vue.js", "MySQL"],
      links: { github: "#", live: "https://lmsdemo.ap-portfolio.tech/" }
    },
    {
      title: "Corporate Website",
      description:
        "A custom WordPress theme developed from scratch for a corporate client. Optimized for SEO, performance, and dynamic content management.",
      tags: ["WordPress", "PHP", "JavaScript"],
      links: { github: "#", live: "https://famousshoesbd.com/" }
    },
    {
      title: "Business Website",
      description:
        "A custom WordPress website built for a business company with a focus on performance, SEO, and scalable content structure.",
      tags: ["WordPress", "PHP", "JavaScript"],
      links: { github: "#", live: "https://relinceengineering.w3xplorers.com/" }
    },
    {
      title: "Business Website",
      description:
        "A custom WordPress website built for a business company with a focus on performance, SEO, and scalable content structure.",
      tags: ["WordPress", "Rankmath", "SEO", "Speed Optimize"],
      links: { github: "#", live: "https://crystalwaterbd.com/" }
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">
        <span className="gradient-text">Featured Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass-container hover-effect">
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-tags">
                {project.tags?.map((tag, i) => (
                  <span key={i} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-links">
              <a
                href={project.links.github}
                className="project-link"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={20} />
              </a>

              <a
                href={project.links.live}
                className="project-link"
                aria-label="Live Demo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={20} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;