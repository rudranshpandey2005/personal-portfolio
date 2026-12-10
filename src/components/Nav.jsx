import { Link, NavLink } from 'react-router-dom';
import './Nav.css';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand-link" aria-label="Go to Home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 15.5C4 9.5 9 4.5 15.5 4.5C17.8 4.5 19.5 5 19.5 5C19.5 5 20 6.7 20 9C20 15.5 15 20.5 9 20.5C6.2 20.5 4 18.3 4 15.5Z"
                fill="currentColor"
              />
              <path
                d="M9.5 15.5L15.5 9.5"
                stroke="#f3f3f1"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="brand-name">rudransh</span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="nav-cta">
          <span>Start a project</span>
          <span className="nav-cta-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </header>
  );
}
