import { useState } from 'react';
import Nav from '../components/Nav';
import './Pages.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Nav />
      <main className="page-shell">
        <header className="page-intro">
          <p className="page-eyebrow">Contact for work</p>
          <h1 className="page-title">
            Let&apos;s build something <em>effortless</em>.
          </h1>
          <p className="page-lead">
            Open to UI/UX internships, freelance product design, and
            collaborative projects.
          </p>
        </header>

        <section className="contact-layout">
          {submitted ? (
            <div className="contact-success">
              <h2>Thank you!</h2>
              <p>
                Your note has been received. You can also reach me directly at{' '}
                <a href="mailto:rudranshpandey590@gmail.com">
                  rudranshpandey590@gmail.com
                </a>
                .
              </p>
              <button
                type="button"
                className="contact-submit"
                onClick={() => setSubmitted(false)}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Alex Rivera"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="alex@company.com"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="scope">Project type</label>
                <select id="scope" defaultValue="UI/UX Product Design">
                  <option>UI/UX Product Design</option>
                  <option>Mobile App Design</option>
                  <option>Web &amp; Dashboard Redesign</option>
                  <option>Internship / Full-time Opportunity</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message">Project details</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Share your goals, timeline, and any references..."
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send inquiry ↗
              </button>
            </form>
          )}

          <aside className="contact-aside">
            <div className="aside-card">
              <p className="aside-label">Email</p>
              <a
                href="mailto:rudranshpandey590@gmail.com"
                className="aside-value"
              >
                rudranshpandey590@gmail.com
              </a>
            </div>
            <div className="aside-card">
              <p className="aside-label">Phone</p>
              <a href="tel:+919559999212" className="aside-value">
                (+91) 9559999212
              </a>
            </div>
            <div className="aside-card">
              <p className="aside-label">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/-rudranshpandey-"
                target="_blank"
                rel="noreferrer"
                className="aside-value"
              >
                linkedin.com/in/-rudranshpandey- ↗
              </a>
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}
