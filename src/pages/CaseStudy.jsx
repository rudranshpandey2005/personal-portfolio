import { Link, useParams, Navigate } from 'react-router-dom';
import Nav from '../components/Nav';
import { projects } from '../data/projects';
import './Pages.css';

const heuristics = [
  {
    num: '01',
    title: 'Visibility of system status',
    desc: 'Keep people informed about what is happening through clear, timely feedback.',
    review:
      'Review active sidebar states, selected topics, and privacy status messages so people can recognise their current context.',
  },
  {
    num: '02',
    title: 'Match between system & real world',
    desc: 'Use familiar language and concepts that match peoples expectations.',
    review:
      'Check that labels such as Home, My Pages, News, and Sports describe destinations in everyday terms.',
  },
  {
    num: '03',
    title: 'User control & freedom',
    desc: 'Let people leave unwanted states and reverse actions without unnecessary effort.',
    review:
      'Verify that menus and customisation panels are easy to dismiss and that appearance changes can be reversed.',
  },
  {
    num: '04',
    title: 'Consistency & standards',
    desc: 'Make similar elements look and behave alike, following familiar conventions.',
    review:
      'Carry the shared sidebar, search pattern, card treatment, and teal emphasis across destinations and modes.',
  },
  {
    num: '05',
    title: 'Recognition rather than recall',
    desc: 'Keep options and useful context visible instead of making people remember them.',
    review:
      'Use visible shortcuts, recent pages, and saved destinations to help people recognise their next step.',
  },
  {
    num: '06',
    title: 'Aesthetic & minimalist design',
    desc: 'Prioritise relevant information and reduce competition from secondary content.',
    review:
      'Evaluate whether search remains prominent and whether news, shortcuts, and recommendations support rather than distract from the main task.',
  },
  {
    num: '07',
    title: 'Help users recognise, diagnose & recover from errors',
    desc: 'Explain problems in plain language and provide a constructive way forward.',
    review:
      'Design clear empty, failed search, and unavailable content states with an obvious recovery action; these states need further validation.',
  },
  {
    num: '08',
    title: 'Flexibility & efficiency of use',
    desc: 'Support both new and frequent users, with efficient routes to common tasks.',
    review:
      'Test quick access links, saved pages, and customisation as ways to shorten repeat browsing tasks.',
  },
  {
    num: '09',
    title: 'Error prevention',
    desc: 'Reduce opportunities for mistakes before they happen.',
    review:
      'Review potentially destructive actions, preference changes, and privacy controls for appropriate safeguards and clear consequences.',
  },
  {
    num: '10',
    title: 'Help & documentation',
    desc: 'Provide concise, relevant guidance when people need it.',
    review:
      'Check that privacy explanations and settings help are understandable, discoverable, and available in context.',
  },
];

const colorTokens = [
  {
    name: 'Primary teal',
    hex: '#006C67',
    role: 'Identity & emphasis — a distinct accent for the cover, chapter labels, and key text.',
    darkText: false,
  },
  {
    name: 'Pale mint',
    hex: '#DFF2ED',
    role: 'Supporting surface — a lighter relative of teal that groups content without competing with it.',
    darkText: true,
  },
  {
    name: 'Deep ink',
    hex: '#122C2A',
    role: 'Reading hierarchy — dark headings provide a strong anchor against light surfaces.',
    darkText: false,
  },
  {
    name: 'Muted text',
    hex: '#576B68',
    role: 'Secondary information — a quieter tone separates explanations and captions from headings.',
    darkText: false,
  },
  {
    name: 'Soft neutral',
    hex: '#F6F8F6',
    role: 'Section rhythm — subtle background shifts divide the story without adding more accent colors.',
    darkText: true,
  },
  {
    name: 'White',
    hex: '#FFFFFF',
    role: 'Negative space — a clean base keeps the work, rather than the framing, in focus.',
    darkText: true,
  },
];

const projectHighlights = {
  inturn: {
    eyebrow: 'CASE STUDY · 02 · INTERNSHIP DISCOVERY APP',
    subtitle:
      'Centralizing internships, competitions, scholarships, and career opportunities into one student-focused platform.',
    points: [
      {
        title: 'Centralized internship discovery',
        body: 'Designed Inturn to bring internships, competitions, scholarships, and career opportunities into one platform, reducing the need to search across multiple websites and platforms.',
      },
      {
        title: 'Personalized & user-focused experience',
        body: 'Built around students’ needs using onboarding, profile preferences, opportunity cards, and tailored recommendations so users can explore, save, and act with minimal effort.',
      },
    ],
  },
  altru: {
    eyebrow: 'CASE STUDY · 03 · ON-DEMAND SERVICE APP',
    subtitle:
      'Making everyday services easier to discover, compare, and book through a streamlined mobile-first experience.',
    points: [
      {
        title: 'Research-driven service experience',
        body: 'Structured around stakeholder research, comparative analysis, and user personas to address real user needs, pain points, and expectations.',
      },
      {
        title: 'Simple booking journey',
        body: 'Created a clear flow from discovering a service → selecting an option → viewing details → confirming the request with consistent UI components and feedback at every stage.',
      },
    ],
  },
  'income-tax-redesign': {
    eyebrow: 'CASE STUDY · 04 · CIVIC DESIGN & AI-ASSISTED UX',
    subtitle:
      'A little less tax anxiety. A lot more clarity. Redesigning India’s Income Tax Portal into a 7-step guided filing journey.',
    points: [
      {
        title: 'From a wall of fields to one clear next step',
        body: 'Replaces dense single-page forms with a visible, saveable 7-step flow (Personal Info, Income, Deductions & Regime, Tax Summary, Tax Paid, Refund Summary, Review & Submit).',
      },
      {
        title: 'AI that helps, not AI that takes over',
        body: 'Integrates Tax Sahayak for plain-language explanations, Form 16/AIS source transparency, side-by-side Old vs. New regime comparison, and pre-submit checks.',
      },
    ],
  },
  bhojan: {
    eyebrow: 'CASE STUDY · 05 · SOCIAL IMPACT APP',
    subtitle:
      'Turning food surplus into someone’s next meal by connecting donors, volunteers, and nearby organizations.',
    points: [
      {
        title: 'Effortless surplus listing',
        body: 'Streamlines listing extra meals and fresh produce with clear portion counts, pickup status, and volunteer assignment tracking.',
      },
      {
        title: 'Transparent giving journey',
        body: 'Gives donors visibility into active donations, completed deliveries, and their ongoing impact in reducing food waste.',
      },
    ],
  },
};

export default function CaseStudy() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  if (project.id !== 'jiosphere') {
    const details = projectHighlights[project.id];
    return (
      <>
        <Nav />
        <main className="page-shell cs-page">
          <div className="case-study-topbar">
            <Link to="/work" className="text-link">
              ← Back to Work
            </Link>
            <div className="work-card-actions">
              {project.caseStudyUrl && (
                <a
                  href={project.caseStudyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="work-action-btn primary"
                >
                  Open case study ↗
                </a>
              )}
              {project.protoUrl && (
                <a
                  href={project.protoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="work-action-btn"
                >
                  View prototype ↗
                </a>
              )}
            </div>
          </div>

          <section
            className="cs-hero"
            style={{ backgroundColor: project.bg, color: project.fg }}
          >
            <p className="cs-eyebrow">
              {details?.eyebrow || `CASE STUDY · ${project.number}`}
            </p>
            <h1 className="cs-hero-title" style={{ color: project.fg }}>
              {project.title}
            </h1>
            <p
              className="cs-hero-lead"
              style={{ color: project.fg, opacity: 0.88 }}
            >
              {details?.subtitle || project.summary}
            </p>
            {project.coverImage && (
              <div className="cs-hero-mockup">
                <img src={project.coverImage} alt={project.title} />
              </div>
            )}
          </section>

          {details && (
            <section className="cs-section">
              <p className="cs-chapter">PROJECT OVERVIEW</p>
              <h2 className="cs-heading">Key highlights</h2>
              <div className="cs-two-col">
                {details.points.map((pt) => (
                  <div key={pt.title} className="cs-card">
                    <h3>{pt.title}</h3>
                    <p>{pt.body}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="page-shell cs-page">
        <div className="case-study-topbar">
          <Link to="/work" className="text-link">
            ← Back to Work
          </Link>
          <div className="work-card-actions">
            {project.caseStudyUrl && (
              <a
                href={project.caseStudyUrl}
                target="_blank"
                rel="noreferrer"
                className="work-action-btn primary"
              >
                Open case study ↗
              </a>
            )}
            {project.protoUrl && (
              <a
                href={project.protoUrl}
                target="_blank"
                rel="noreferrer"
                className="work-action-btn"
              >
                View prototype ↗
              </a>
            )}
          </div>
        </div>

        {/* Cover */}
        <section className="cs-hero">
          <p className="cs-eyebrow">RUDRANSH PANDEY / PRODUCT DESIGN</p>
          <h1 className="cs-hero-title">A new tab. A more personal web.</h1>
          <p className="cs-hero-lead">
            JioSphere — bringing search, everyday content, and personal control
            into one connected browsing experience.
          </p>
          <div className="cs-hero-badges">
            <span>UI/UX Case Study</span>
            <span>Desktop Browser</span>
            <span>Final Design Exploration</span>
          </div>
          {project.coverImage && (
            <div className="cs-hero-mockup">
              <img
                src={project.coverImage}
                alt="JioSphere browser redesign on desktop"
              />
            </div>
          )}
        </section>

        {/* 01 Challenge & Response */}
        <section className="cs-section">
          <p className="cs-chapter">01 / ONE STARTING POINT. MANY EVERYDAY NEEDS.</p>
          <h2 className="cs-heading">One starting point. Many everyday needs.</h2>
          <p className="cs-body">
            This concept explores how JioSphere can make a browser&apos;s new
            tab feel useful beyond search: a place to return to saved work,
            catch up on interests, and reach the Jio ecosystem.
          </p>
          <div className="cs-two-col">
            <div className="cs-card">
              <h3>The design challenge</h3>
              <p>
                Bring multiple destinations into one browser experience without
                losing a clear starting point or a consistent sense of place.
              </p>
            </div>
            <div className="cs-card">
              <h3>The design response</h3>
              <p>
                Use a persistent sidebar, a prominent search field, and a shared
                card system to connect productivity, discovery, and
                personalisation.
              </p>
            </div>
          </div>
        </section>

        {/* Heuristic Evaluation */}
        <section className="cs-section">
          <p className="cs-chapter">DESIGN REVIEW / HEURISTIC EVALUATION</p>
          <h2 className="cs-heading">
            Ten principles. A clearer browsing experience.
          </h2>
          <p className="cs-body">
            The original case study reviews JioSphere through these ten
            usability heuristics, connecting each principle to the final design
            review criteria.
          </p>
          <div className="cs-heuristics-grid">
            {heuristics.map((item) => (
              <div key={item.num} className="cs-heuristic-card">
                <span className="cs-heuristic-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="cs-heuristic-review">
                  <span>FINAL DESIGN REVIEW</span>
                  <p>{item.review}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 02-06 Key Pillars */}
        <section className="cs-section">
          <p className="cs-chapter">02–06 / ARCHITECTURE &amp; EXPERIENCE</p>
          <h2 className="cs-heading">
            Familiar structure, unified visual language, personal control.
          </h2>
          <div className="cs-two-col">
            <div className="cs-card">
              <h3>02 / Structure before surface</h3>
              <p>
                Simplified wireframes map out Home (search, shortcuts,
                continuity) and Discovery (filters, lead content, headlines)
                before applying visual polish.
              </p>
            </div>
            <div className="cs-card">
              <h3>03 / Familiar structure &amp; My Pages</h3>
              <p>
                Search and Ask AI sit together while a stable left rail links
                Home, My Pages (pinned bookmarks &amp; reading list), News,
                Sports, Entertainment, and Jio Apps.
              </p>
            </div>
            <div className="cs-card">
              <h3>04 / Different interests. One visual language.</h3>
              <p>
                News, Sports, Entertainment, and Jio Apps share the same
                navigation, rounded surfaces, and content hierarchy so switching
                topics feels familiar.
              </p>
            </div>
            <div className="cs-card">
              <h3>05–06 / Customisation, Dark mode &amp; Incognito</h3>
              <p>
                Contextual Customise &amp; browser menus keep controls close to
                the page, while Dark mode and Incognito + Jio AI Privacy Shield
                keep privacy protections clear.
              </p>
            </div>
          </div>
        </section>

        {/* 07 Typography & Color Theory */}
        <section className="cs-section">
          <p className="cs-chapter">07 / TYPOGRAPHY &amp; COLOR THEORY</p>
          <h2 className="cs-heading">One family. A clear hierarchy.</h2>
          <p className="cs-body">
            Inter keeps the case study direct and readable, paired with a tonal
            teal palette that connects the case study to the final browser
            interface.
          </p>
          <div className="cs-palette-grid">
            {colorTokens.map((token) => (
              <div key={token.hex} className="cs-swatch-card">
                <div
                  className="cs-swatch"
                  style={{
                    backgroundColor: token.hex,
                    color: token.darkText ? '#122C2A' : '#FFFFFF',
                  }}
                >
                  {token.hex}
                </div>
                <h3>{token.name}</h3>
                <p>{token.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 08 Validation */}
        <section className="cs-section cs-mint-band">
          <p className="cs-chapter">08 / A CONNECTED EXPERIENCE, READY TO VALIDATE.</p>
          <h2 className="cs-heading">
            A connected experience, ready to validate.
          </h2>
          <div className="cs-two-col">
            <div className="cs-card">
              <h3>What the design establishes</h3>
              <p>
                A shared navigation model, a cohesive teal-led visual system,
                and dedicated spaces for discovery and personal browsing.
              </p>
            </div>
            <div className="cs-card">
              <h3>What needs validation</h3>
              <p>
                Task-based testing of navigation clarity, discoverability of Ask
                AI, usefulness of content modules, and comprehension of privacy
                messaging.
              </p>
            </div>
          </div>
        </section>

        {/* Full Visual Sheet from PDF */}
        <section className="cs-section">
          <p className="cs-chapter">09 / COMPLETE CASE STUDY BOARD</p>
          <h2 className="cs-heading">Full presentation sheet</h2>
          <div className="case-study-sheet">
            <img
              src={project.caseStudyImage}
              alt="JioSphere complete case study presentation"
              className="case-study-image"
            />
          </div>
        </section>
      </main>
    </>
  );
}
