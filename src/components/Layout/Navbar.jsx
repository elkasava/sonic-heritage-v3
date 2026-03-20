import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ cartCount = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/releases', label: 'Catalogus' },
    { to: '/artiesten', label: 'Artiesten' },
    { to: '/merch', label: 'Merch' },
    { to: '/sync', label: 'Sync' },
    { to: '/over', label: 'Over' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="nav-logo">
        <img src="/logo.png" alt="Traditional Records" />
        <span>Traditional Records</span>
      </Link>
      <ul className="nav-links">
        {links.map(l => (
          <li key={l.to}>
            <Link to={l.to} className={location.pathname === l.to ? 'active' : ''}>{l.label}</Link>
          </li>
        ))}
        <li><Link to="/poku-lobi" className={`poku-link ${location.pathname === '/poku-lobi' ? 'active' : ''}`}>Poku Lobi Club</Link></li>
      </ul>
      <div className="nav-actions">
        <button className="btn-icon" aria-label="Winkelwagen">
          🛍
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}
