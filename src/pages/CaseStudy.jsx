import { Link, useParams, Navigate } from 'react-router-dom';
import Nav from '../components/Nav';
import { projects } from '../data/projects';
import './Pages.css';

export default function CaseStudy() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id && p.caseStudyImage);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  return (
    <>
      <Nav />
      <main className="page-shell">
        <div className="case-study-topbar">
          <Link to="/work" className="text-link">
            ← Back to Work
          </Link>
          {project.protoUrl && (
            <a
              href={project.protoUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
            >
              <span>Open Figma prototype</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <header className="page-intro case-study-intro">
          <p className="page-eyebrow">
            Case Study · {project.number} · {project.category}
          </p>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-lead">{project.summary}</p>
        </header>

        <section className="case-study-sheet">
          <img
            src={project.caseStudyImage}
            alt={`${project.title} case study`}
            className="case-study-image"
          />
        </section>
      </main>
    </>
  );
}
