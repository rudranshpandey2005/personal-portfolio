import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import { projects } from '../data/projects';
import './Home.css';

// Position & rotation offsets for the 5 projects along the sweeping arc
const ribbonTransforms = [
  { x: -330, y: 84, rotate: -18 },
  { x: -165, y: 24, rotate: -9 },
  { x: 0, y: -6, rotate: 0 },
  { x: 165, y: 12, rotate: 8 },
  { x: 330, y: 46, rotate: 15 },
];

export default function Home() {
  return (
    <div className="home-page">
      <Nav />

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1
              className="hero-headline"
              aria-label="I design experiences people remember."
            >
              <span className="hero-line">
                I design <em>experiences</em>
              </span>

              <span className="hero-sub">
                <span className="hero-sub-accent">
                  Rudransh Pandey · UI/UX Designer
                </span>
                <span>
                  It&apos;s not just about looking good; it&apos;s about feeling
                  effortless.
                </span>
              </span>

              <span className="hero-line hero-line-bottom">
                people remember.
              </span>
            </h1>

            <div className="ribbon-stage" aria-label="Featured projects">
              <div className="ribbon-track">
                {projects.map((project, index) => {
                  const pos = ribbonTransforms[index] || {
                    x: 0,
                    y: 0,
                    rotate: 0,
                  };
                  return (
                    <a
                      key={project.id}
                      href={project.protoUrl || '/work'}
                      target={project.protoUrl ? '_blank' : undefined}
                      rel={project.protoUrl ? 'noreferrer' : undefined}
                      className="ribbon-card"
                      style={{
                        '--tx': `${pos.x}px`,
                        '--ty': `${pos.y}px`,
                        '--rot': `${pos.rotate}deg`,
                        '--delay': `${index * 70}ms`,
                        '--card-bg': project.bg,
                        '--card-fg': project.fg,
                        '--card-accent': project.accent,
                      }}
                      title={
                        project.protoUrl
                          ? `Open ${project.title} Figma prototype`
                          : project.title
                      }
                    >
                      <div className="ribbon-card-inner">
                        <div className="ribbon-card-top">
                          <span className="ribbon-card-num">
                            {project.number}
                          </span>
                          <span className="ribbon-card-tag">{project.tag}</span>
                        </div>
                        <div className="ribbon-card-title">{project.title}</div>
                        <div className="ribbon-card-bar" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <a href="#explore" className="scroll-indicator">
            <span className="scroll-label">SCROLL TO EXPLORE</span>
            <span className="scroll-pill" aria-hidden="true">
              <span className="scroll-pill-dot" />
            </span>
          </a>
        </section>

        <section id="explore" className="home-selected">
          <div className="home-selected-header">
            <div>
              <p className="page-eyebrow">Portfolio &apos;26 · Content 01–05</p>
              <h2 className="home-section-title">
                Selected projects built for <em>clarity</em> and ease.
              </h2>
            </div>
            <Link to="/work" className="text-link">
              Explore all work →
            </Link>
          </div>

          <div className="home-work-grid">
            {projects.map((project) => (
              <article key={project.id} className="home-work-card">
                <a
                  href={project.caseStudyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    project.coverImage
                      ? 'home-work-thumb has-cover'
                      : 'home-work-thumb'
                  }
                  style={{
                    backgroundColor: project.bg,
                    color: project.fg,
                  }}
                >
                  {project.coverImage && (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className={`home-work-cover-img fit-${project.coverFit || 'cover'}`}
                    />
                  )}
                  <div className="home-work-thumb-top">
                    <span
                      className="home-work-badge"
                      style={{ backgroundColor: project.accent }}
                    >
                      {project.tag}
                    </span>
                    <span className="home-work-num">{project.number}</span>
                  </div>
                  {!project.coverImage && (
                    <span className="home-work-thumb-title">
                      {project.title}
                    </span>
                  )}
                </a>
                <div className="home-work-meta">
                  <div className="home-work-row">
                    <h3>{project.title}</h3>
                    <span>{project.category}</span>
                  </div>
                  <p>{project.summary}</p>
                  <div className="work-card-actions">
                    <a
                      href={project.caseStudyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="work-action-btn primary"
                    >
                      Open case study ↗
                    </a>
                    <a
                      href={project.protoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="work-action-btn"
                    >
                      View prototype ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
