import { personalInfo } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__brand">{personalInfo.initials}</span>
        <p className="footer__text">
          {personalInfo.name} &middot; {personalInfo.degree} ({personalInfo.branch})
        </p>
      </div>
    </footer>
  );
}
