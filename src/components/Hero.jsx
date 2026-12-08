import { useEffect, useState } from 'react';
import { animatedRoles, personalInfo } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentText = animatedRoles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting && charIndex < currentText.length) {
          setCharIndex((prev) => prev + 1);
        } else if (!deleting && charIndex === currentText.length) {
          setTimeout(() => setDeleting(true), 1500);
        } else if (deleting && charIndex > 0) {
          setCharIndex((prev) => prev - 1);
        } else {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % animatedRoles.length);
        }
      },
      deleting ? 38 : 72
    );

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span>{personalInfo.branch}</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__name">{personalInfo.name}</span>
          </h1>

          <div className="hero__typed-wrap" aria-live="polite">
            <span className="hero__typed-prefix">&gt;_</span>
            <span className="hero__typed-text">
              {animatedRoles[roleIndex].slice(0, charIndex)}
            </span>
            <span className="hero__cursor" aria-hidden="true" />
          </div>

          <p className="hero__subtitle">
            {personalInfo.degree} in {personalInfo.branch} &middot; {personalInfo.college}
          </p>

          <div className="hero__cta">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => scrollToSection(e, 'projects')}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => scrollToSection(e, 'contact')}
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="monogram-ring" aria-hidden="true" />
          <div className="monogram-card" role="img" aria-label={`Initials ${personalInfo.initials}`}>
            <span className="monogram-card__letters">{personalInfo.initials}</span>
            <span className="monogram-card__tag">B.TECH ISE &middot; {personalInfo.expectedGraduation}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
