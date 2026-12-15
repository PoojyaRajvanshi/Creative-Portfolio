import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-inner">
          <div>
            © {new Date().getFullYear()} Poojya Rajvanshi — A little bit of art, a little bit of logic.
          </div>

          <a
            href="#top"
            onClick={scrollToTop}
            className="btn-secondary"
            style={{ padding: '0.45rem 0.95rem', fontSize: '0.83rem' }}
          >
            <ArrowUp size={14} aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
