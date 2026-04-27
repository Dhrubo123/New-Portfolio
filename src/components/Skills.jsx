import './Skills.css';

const Skills = () => {
  const skills = [
    { name: 'React.js', level: 70, category: 'Frontend' },
    { name: 'Vue.js', level: 85, category: 'Frontend' },
    { name: 'JavaScript (ES6+)', level: 90, category: 'Frontend' },
    { name: 'Laravel', level: 85, category: 'Backend' },
    { name: 'PHP', level: 88, category: 'Backend' },
    { name: 'WordPress', level: 95, category: 'CMS' },
    { name: 'Shopify', level: 80, category: 'eCommerce' },
    { name: 'Tailwind / CSS3', level: 92, category: 'Design' },
    { name: 'Plugin Development', level: 70, category: 'CMS' },
    { name: 'SEO', level: 80, category: 'SEO' },
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title"><span className="gradient-text">My Skills</span></h2>

      <div className="skills-container glass-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-info">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
            <div className="skill-bar-bg">
              <div
                className="skill-bar-fill gradient-text-bg"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
