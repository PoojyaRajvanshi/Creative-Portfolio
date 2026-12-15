import { useState } from 'react';
import { ArrowLeft, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#toolkit', label: 'Toolkit' },
  { href: '#work', label: 'Work' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isCaseStudy = currentPath.startsWith('/work/');

  const handleLinkClick = (e, hash) => {
    setMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/', hash);
    }
  };

  return (
    <header className="site-nav" role="banner">
      <div className="container">
        <div className="site-nav-inner">
          <a
            href="/"
            className="nav-brand"
            aria-label="Poojya Rajvanshi, back to portfolio home"
            onClick={(e) => handleLinkClick(e, '#home')}
          >
            <span className="nav-brand-name">Poojya Rajvanshi</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {isCaseStudy && (
                <li>
                  <a
                    href="/#work"
                    className="nav-link nav-link--back"
                    onClick={(e) => handleLinkClick(e, '#work')}
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Portfolio</span>
                  </a>
                </li>
              )}
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={`/${item.href}`}
                    className={`nav-link ${isCaseStudy && item.href === '#work' ? 'is-current' : ''}`}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="container">
          <ul className="mobile-drawer-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={`/${item.href}`}
                  className="mobile-drawer-link"
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
