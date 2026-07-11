import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.svg';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/contact', label: 'Contact' }
];

function Navbar() {
  return (
    <header className="navbar">
      <div className="brand-logo">
        <img src={logo} alt="Leszarians logo" className="logo-image" />
        <div>
          <div className="brand">Leszarians</div>
          <div className="brand-subtitle">Bioresearch</div>
        </div>
      </div>
      <nav>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
