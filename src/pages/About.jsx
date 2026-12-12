import Nav from '../components/Nav';
import './Pages.css';

const experience = [
  {
    period: 'Jun 2026 – Aug 2026 · 3 mos',
    role: 'UI/UX Design Intern',
    company: 'Reliance Jio',
    location: 'Remote, Lucknow UP',
  },
  {
    period: 'Jun 2025 – Sep 2025 · 3 mos',
    role: 'Graphic Design Intern',
    company: 'CarHP-CollegeDunia Pvt Ltd',
    location: 'Gurugram, Haryana, India',
  },
];

const softwareSkills = [
  'Figma',
  'Blender',
  'Photoshop Express',
  'Google Antigravity IDE',
  'Canva',
];

const softSkills = [
  'Leadership',
  'Event Management',
  'Problem Solving Skills',
  'Critical Thinking',
  'Attention To Detail',
  'Team Worker',
];

export default function About() {
  return (
    <>
      <Nav />
      <main className="page-shell">
        <header className="page-intro">
          <p className="page-eyebrow">About · Rudransh Pandey</p>
          <h1 className="page-title">
            Hi, I&apos;m <em>Rudransh</em>.
          </h1>
          <p className="page-lead">
            Currently a fourth year UI/UX student who loves to solve problems
            through designs. UI/UX isn&apos;t just about screens, it&apos;s
            about people, habits and the tiny details that make a product worth
            using.
          </p>
        </header>

        <section className="about-grid">
          <div className="about-copy">
            <p>
              It&apos;s not just about looking good; it&apos;s about feeling
              effortless. If it makes sense without overthinking, I&apos;ve done
              my job.
            </p>

            <div className="about-block">
              <p className="aside-label">Education</p>
              <div className="education-list">
                <div className="process-item">
                  <p className="process-step">2023 – PRESENT</p>
                  <h2>Symbiosis International University, Nagpur</h2>
                  <p>Bachelor of Communication Design</p>
                </div>

                <div className="process-item">
                  <p className="process-step">
                    DECEMBER &apos;24 · GLOBAL IMMERSION PROGRAM
                  </p>
                  <h2>Symbiosis International University Dubai, UAE</h2>
                  <p className="edu-subtitle">
                    Participant in an international academic and cultural
                    exchange focused on innovation and global business practices
                  </p>
                  <ul className="edu-points">
                    <li>
                      Explored the intersection of design, innovation, and
                      global entrepreneurship through visits to leading
                      organizations and institutions in Dubai.
                    </li>
                    <li>
                      Participated in workshops on sustainability, innovation,
                      and global trade, highlighting the role of user-centred
                      design in diverse industries.
                    </li>
                    <li>
                      Engaged in interactive sessions with professionals,
                      gaining insights into the impact of culture and context on
                      user experience and design thinking.
                    </li>
                    <li>
                      Took part in cultural excursions, strengthening
                      adaptability, empathy, and awareness for designing in a
                      globalized, multicultural environment.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="about-block">
              <p className="aside-label">Software Skills</p>
              <div className="skill-pills">
                {softwareSkills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-block">
              <p className="aside-label">Soft Skills</p>
              <div className="skill-pills">
                {softSkills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-block">
              <p className="aside-label">Languages</p>
              <p className="about-languages">Hindi · English</p>
            </div>
          </div>

          <div className="about-process">
            <p className="aside-label">Experience</p>
            {experience.map((item) => (
              <div key={item.company} className="process-item">
                <p className="process-step">{item.period}</p>
                <h2>{item.role}</h2>
                <p className="exp-company">{item.company}</p>
                <p>{item.location}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
