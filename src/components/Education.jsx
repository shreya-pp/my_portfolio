import { educationDetails } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
          <div className="section-divider" />
        </div>

        <div className="education-card reveal">
          <div className="education-card__main">
            <span className="education-card__badge">Undergraduate Degree</span>
            <h3 className="education-card__degree">{educationDetails.degree}</h3>
            <p className="education-card__institution">{educationDetails.institution}</p>
          </div>

          <div className="education-card__stats">
            <div className="edu-stat">
              <span className="edu-stat__label">Expected Graduation</span>
              <span className="edu-stat__value">{educationDetails.expectedGraduation}</span>
            </div>
            <div className="edu-stat">
              <span className="edu-stat__label">CGPA</span>
              <span className="edu-stat__value">{educationDetails.cgpa}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
