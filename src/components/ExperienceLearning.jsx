import { experienceEntries, trailheadLearning } from '../data/portfolioData';
import './ExperienceLearning.css';

export default function ExperienceLearning() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Journey &amp; Topics</span>
          <h2 className="section-title">Experience and Learning</h2>
          <div className="section-divider" />
        </div>

        <div className="exp-grid">
          <div className="exp-column">
            {experienceEntries.map((entry) => (
              <div key={entry.id} className="exp-card reveal">
                <div className="exp-card__top">
                  <span className="exp-card__kind">{entry.kind}</span>
                  {entry.githubUrl && (
                    <a
                      href={entry.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-card__link"
                    >
                      GitHub &rarr;
                    </a>
                  )}
                </div>
                <h3 className="exp-card__title">{entry.title}</h3>
                <p className="exp-card__desc">{entry.description}</p>
              </div>
            ))}
          </div>

          <div className="trailhead-card reveal">
            <span className="exp-card__kind">Learning Topics</span>
            <h3 className="trailhead-card__title">{trailheadLearning.title}</h3>
            <ul className="trailhead-list">
              {trailheadLearning.topics.map((topic) => (
                <li key={topic} className="trailhead-topic">
                  <span className="trailhead-topic__bullet" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
