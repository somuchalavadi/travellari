import { Link } from 'react-router-dom';

export default function Header({ title }) {
  return (
    <header className="app-header">
      <Link to="/" className="header-logo">
        Travell<span>ari</span>
      </Link>
      <Link to="/profile" className="header-action" aria-label="Profile">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4"/>
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
      </Link>
    </header>
  );
}
