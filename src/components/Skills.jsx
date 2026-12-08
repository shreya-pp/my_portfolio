import { skillCategories } from '../data/portfolioData';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Core Stack</span>
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-divider" />
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-card reveal">
              <h3 className="skill-card__title">{category.title}</h3>
              <ul className="skill-card__list">
                {category.items.map((skill) => (
                  <li key={skill} className="skill-pill">
                    <span className="skill-pill__dot" aria-hidden="true" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
