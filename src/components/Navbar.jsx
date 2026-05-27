import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="portfolio-header">
      <NavLink to="/" className="logo-container">
        <div className="logo-dot"></div>
        <span className="logo-text">faisal.design</span>
      </NavLink>
      <nav className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          Portfolio
        </NavLink>
        <NavLink 
          to="/works" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          Works
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          About
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
