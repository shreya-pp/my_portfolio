import { aboutParagraphs, personalInfo } from '../data/portfolioData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Introduction</span>
          <h2 className="section-title">About Me</h2>
          <div className="section-divider" />
        </div>

        <div className="about-grid reveal">
          <div className="about-card">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph} className="about-card__text">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-highlights">
            <div className="highlight-tile">
              <span className="highlight-tile__label">Degree</span>
              <strong className="highlight-tile__value">{personalInfo.degree}</strong>
            </div>
            <div className="highlight-tile">
              <span className="highlight-tile__label">Branch</span>
              <strong className="highlight-tile__value">{personalInfo.branchShort}</strong>
            </div>
            <div className="highlight-tile">
              <span className="highlight-tile__label">Expected Graduation</span>
              <strong className="highlight-tile__value">{personalInfo.expectedGraduation}</strong>
            </div>
            <div className="highlight-tile">
              <span className="highlight-tile__label">CGPA</span>
              <strong className="highlight-tile__value">{personalInfo.cgpa}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
