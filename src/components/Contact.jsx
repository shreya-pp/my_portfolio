import { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSenderName('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Connect</span>
          <h2 className="section-title">Contact</h2>
          <div className="section-divider" />
        </div>

        <div className="contact-grid reveal">
          <div className="contact-info">
            <h3 className="contact-info__title">{personalInfo.name}</h3>
            <p className="contact-info__desc">
              {personalInfo.degree} ({personalInfo.branch}) at {personalInfo.college}.
            </p>
            <p className="contact-info__note">
              Direct personal contact details are not listed here. You can view the available
              project repositories on GitHub or draft a note using the form.
            </p>

            <div className="contact-repos">
              <a
                href="https://github.com/kavanalp17-rgb/Smart_PHC"
                target="_blank"
                rel="noopener noreferrer"
                className="repo-link"
              >
                <span>Smart PHC Management System (GitHub)</span>
                <span>&rarr;</span>
              </a>
              <a
                href="https://github.com/shreya-pp/SCT_WD_1"
                target="_blank"
                rel="noopener noreferrer"
                className="repo-link"
              >
                <span>SkillCraft Web Development Tasks (GitHub)</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-confirm">
                <h3 className="contact-confirm__title">Note Prepared</h3>
                <p className="contact-confirm__text">
                  Your message draft from <strong>{senderName}</strong> has been recorded locally in
                  this session. No external message was sent because no contact endpoint or
                  address is configured.
                </p>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-field">
                  <label htmlFor="sender-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    className="form-input"
                    placeholder="Enter your name"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="sender-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="sender-message"
                    rows="4"
                    className="form-textarea"
                    placeholder="Write your message here"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary contact-form__submit">
                  Prepare Note
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
