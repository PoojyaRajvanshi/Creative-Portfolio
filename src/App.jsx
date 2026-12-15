import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ToolkitSection from './sections/ToolkitSection';
import WorkSection from './sections/WorkSection';
import GallerySection from './sections/GallerySection';
import ContactSection from './sections/ContactSection';
import CaseStudyModal from './components/CaseStudyModal';
import LightboxModal from './components/LightboxModal';
import Footer from './components/Footer';
import MioraCaseStudyPage from './pages/MioraCaseStudyPage';

function normalizePath(pathname) {
  const trimmed = (pathname || '/').replace(/\/+$/, '');
  return trimmed || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const isLocked = Boolean(selectedProject) || Boolean(selectedArtwork);
    document.body.style.overflow = isLocked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, selectedArtwork]);

  const navigateTo = useCallback((targetPath, hash = '') => {
    const cleanTarget = normalizePath(targetPath);
    const nextUrl = hash ? `${cleanTarget}${hash}` : cleanTarget;

    if (normalizePath(window.location.pathname) !== cleanTarget || window.location.hash !== hash) {
      window.history.pushState({}, '', nextUrl);
    }

    setCurrentPath(cleanTarget);

    if (hash) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const targetEl = document.querySelector(hash);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const isMioraRoute = currentPath === '/work/miora';

  useEffect(() => {
    document.title = isMioraRoute
      ? 'Miora UX/UI Case Study — Poojya Rajvanshi'
      : 'Poojya Rajvanshi — Design, Art & Technology';
  }, [isMioraRoute]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar currentPath={currentPath} onNavigate={navigateTo} />

      <main id="main-content">
        {isMioraRoute ? (
          <MioraCaseStudyPage
            onNavigate={navigateTo}
            onInspectImage={setSelectedArtwork}
          />
        ) : (
          <>
            <HeroSection />
            <hr className="paper-divider" aria-hidden="true" />
            <AboutSection />
            <hr className="paper-divider" aria-hidden="true" />
            <ToolkitSection />
            <hr className="paper-divider" aria-hidden="true" />
            <WorkSection onNavigate={navigateTo} />
            <hr className="paper-divider" aria-hidden="true" />
            <GallerySection onSelectArtwork={setSelectedArtwork} />
            <hr className="paper-divider" aria-hidden="true" />
            <ContactSection />
          </>
        )}
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <LightboxModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </>
  );
}
