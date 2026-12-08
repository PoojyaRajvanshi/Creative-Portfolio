import { useEffect, useState } from 'react';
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

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    const isLocked = Boolean(selectedProject) || Boolean(selectedArtwork);
    document.body.style.overflow = isLocked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, selectedArtwork]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <hr className="paper-divider" aria-hidden="true" />
        <AboutSection />
        <hr className="paper-divider" aria-hidden="true" />
        <ToolkitSection />
        <hr className="paper-divider" aria-hidden="true" />
        <WorkSection onSelectProject={setSelectedProject} />
        <hr className="paper-divider" aria-hidden="true" />
        <GallerySection onSelectArtwork={setSelectedArtwork} />
        <hr className="paper-divider" aria-hidden="true" />
        <ContactSection />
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
