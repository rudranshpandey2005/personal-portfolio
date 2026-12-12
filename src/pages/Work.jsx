import { useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import { projects } from '../data/projects';
import './Pages.css';

const tags = ['ALL', ...new Set(projects.map((p) => p.tag))];

export default function Work() {
  const [activeTag, setActiveTag] = useState('ALL');

  const filtered =
    activeTag === 'ALL'
      ? projects
      : projects.filter((p) => p.tag === activeTag);

  return (
    <>
      <Nav />
      <main className="page-shell">
        <header className="page-intro">
          <p className="page-eyebrow">Content · 01–04</p>
          <h1 className="page-title">
            Selected <em>work</em> &amp; case studies.
          </h1>
          <p className="page-lead">
            UI/UX and product design projects focused on people, habits, and
            effortless everyday interactions.
          </p>
        </header>

        <div className="work-filters" role="group" aria-label="Filter projects">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={
                activeTag === tag ? 'filter-pill is-active' : 'filter-pill'
              }
              onClick={() => setActiveTag(tag)}
            >
              {tag === 'ALL' ? 'All Projects' : tag}
            </button>
          ))}
        </div>

        <section className="work-grid">
          {filtered.map((project) => (
            <article key={project.id} className="work-card">
              {project.protoUrl ? (
                <a
                  href={project.protoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="work-preview-link"
                  aria-label={`Open ${project.title} Figma prototype`}
                >
                  <div
                    className={
                      project.coverImage
                        ? 'work-preview has-cover'
                        : 'work-preview'
                    }
                    style={{ backgroundColor: project.bg, color: project.fg }}
                  >
                    {project.coverImage && (
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className={`work-preview-img fit-${project.coverFit || 'cover'}`}
                      />
                    )}
                    <div className="work-preview-top">
                      <span
                        className="work-preview-tag"
                        style={{ backgroundColor: project.accent }}
                      >
                        {project.tag}
                      </span>
                      <span className="work-preview-num">{project.number}</span>
                    </div>
                    {!project.coverImage && (
                      <div className="work-preview-title">{project.title}</div>
                    )}
                  </div>
                </a>
              ) : (
                <div
                  className={
                    project.coverImage
                      ? 'work-preview has-cover'
                      : 'work-preview'
                  }
                  style={{ backgroundColor: project.bg, color: project.fg }}
                >
                  {project.coverImage && (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className={`work-preview-img fit-${project.coverFit || 'cover'}`}
                    />
                  )}
                  <div className="work-preview-top">
                    <span
                      className="work-preview-tag"
                      style={{ backgroundColor: project.accent }}
                    >
                      {project.tag}
                    </span>
                    <span className="work-preview-num">{project.number}</span>
                  </div>
                  {!project.coverImage && (
                    <div className="work-preview-title">{project.title}</div>
                  )}
                </div>
              )}
              <div className="work-card-body">
                <h2>{project.title}</h2>
                <p className="work-card-category">
                  {project.category} · {project.year}
                </p>
                <p className="work-card-summary">{project.summary}</p>
                <div className="work-card-actions">
                  {project.caseStudyImage && (
                    <Link
                      to={`/work/${project.id}`}
                      className="work-proto-link"
                    >
                      Read case study →
                    </Link>
                  )}
                  {project.protoUrl && (
                    <a
                      href={project.protoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="work-proto-link"
                    >
                      Open Figma prototype ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
