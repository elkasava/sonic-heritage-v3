import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--heritage-charcoal)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="footer">
        <div className="footer-brand">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'var(--heritage-bone)', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
            <img src="/logo.png" alt="Traditional Records" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
            Traditional Records
          </Link>
          <p>Bewakers van het Surinaams muzikaal erfgoed. Elke plaat een verhaal. Elke release een herinnering.</p>
        </div>
        <div className="footer-col">
          <h4>Navigatie</h4>
          <ul>
            <li><Link to="/releases">Catalogus</Link></li>
            <li><Link to="/artiesten">Artiesten</Link></li>
            <li><Link to="/merch">Merch</Link></li>
            <li><Link to="/over">Over ons</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Licenties</h4>
          <ul>
            <li><Link to="/sync">Sync Licenties</Link></li>
            <li><Link to="/sync">Cuesheet</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Community</h4>
          <ul>
            <li><Link to="/poku-lobi">Poku Lobi Club</Link></li>
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://spotify.com" target="_blank" rel="noopener noreferrer">Spotify</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Traditional Records. Alle rechten voorbehouden.</p>
        <p>SONIC HERITAGE V3</p>
      </div>
    </footer>
  );
}
