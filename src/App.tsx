import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { EditorialHero } from './components/EditorialHero';
import { FilmographySection } from './components/FilmographySection';
import { TrailerSection } from './components/TrailerSection';
import { StreamingFeature } from './components/StreamingFeature';
import { DrawerProjectsSection } from './components/DrawerProjectsSection';
import { GallerySection } from './components/GallerySection';
import { BioSection } from './components/BioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PitchViewerModal } from './components/PitchViewerModal';
import { SynopsisModal } from './components/SynopsisModal';
import { ProjectModal } from './components/ProjectModal';
import { TrailerModal } from './components/TrailerModal';
import { LightboxModal } from './components/LightboxModal';
import { Project, GalleryPhoto, DrawerScript } from './types';
import { projectsData, galleryStills, drawerScriptsData, navSections } from './data/portfolioData';


export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedScript, setSelectedScript] = useState<DrawerScript | null>(null);
  const [synopsisScript, setSynopsisScript] = useState<DrawerScript | null>(null);
  const [activeTrailer, setActiveTrailer] = useState<{ youtubeId: string; title: string } | null>(null);

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>(galleryStills);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const [contactSubject, setContactSubject] = useState('');

  // Highlight the nav item of the section under the header.
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY + 200;
      for (const { id } of navSections) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDarkMode ? '#0B0B0B' : '#F05A28');
  }, [isDarkMode]);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlayTrailer = (youtubeId: string, title: string) => setActiveTrailer({ youtubeId, title });

  const handleOpenPitchViewer = (scriptId: string) =>
    setSelectedScript(drawerScriptsData.find((s) => s.id === scriptId) ?? null);

  const handleOpenSynopsis = (scriptId: string) =>
    setSynopsisScript(drawerScriptsData.find((s) => s.id === scriptId) ?? null);

  const handleRequestScript = (scriptTitle: string) => {
    setContactSubject(scriptTitle);
    handleNavigate('contatti');
  };

  const handleOpenLightbox = (photos: GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const handleOpenGalleryForProject = (projectName: string) => {
    const projectPhotos = galleryStills.filter((p) => p.project.toLowerCase().includes(projectName.toLowerCase()));
    handleOpenLightbox(projectPhotos.length > 0 ? projectPhotos : galleryStills, 0);
  };

  const p615 = projectsData.find((p) => p.id === '6-1-5-a-girare')!;
  const primavera = projectsData.find((p) => p.id === 'primavera')!;

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#lavori"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 label"
      >
        Vai ai lavori
      </a>

      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      <main className="flex-1">
        <EditorialHero
          project={p615}
          onOpenTrailer={() => handlePlayTrailer(p615.youtubeId!, p615.title)}
          onOpenProject={() => setSelectedProject(p615)}
        />
        {primavera.streaming && (
          <StreamingFeature
            project={{ ...primavera, streaming: primavera.streaming }}
            still="/p1.png"
            stillAlt="Fotogramma di Primavera: una giovane donna sorride in una piccola stazione"
            focal="72% 45%"
            onOpenProject={() => setSelectedProject(primavera)}
          />
        )}
        <FilmographySection onSelectProject={setSelectedProject} onPlayTrailer={handlePlayTrailer} />
        <TrailerSection />
        <DrawerProjectsSection
          onOpenPitchViewer={handleOpenPitchViewer}
          onOpenSynopsis={handleOpenSynopsis}
          onRequestScript={handleRequestScript}
        />
        <GallerySection onOpenLightbox={handleOpenLightbox} />
        <BioSection onContactClick={() => handleNavigate('contatti')} />
        <ContactSection prefilledSubject={contactSubject} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <PitchViewerModal
        script={selectedScript}
        onClose={() => setSelectedScript(null)}
        onRequestScript={(title) => {
          setSelectedScript(null);
          handleRequestScript(title);
        }}
      />
      <SynopsisModal
        script={synopsisScript}
        onClose={() => setSynopsisScript(null)}
        onRequestScript={(title) => {
          setSynopsisScript(null);
          handleRequestScript(title);
        }}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlayTrailer={handlePlayTrailer}
        onOpenGallery={handleOpenGalleryForProject}
      />
      <TrailerModal trailer={activeTrailer} onClose={() => setActiveTrailer(null)} />
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        photos={lightboxPhotos}
        currentIndex={lightboxIndex}
        onPrev={() => setLightboxIndex((i) => (i - 1 + lightboxPhotos.length) % lightboxPhotos.length)}
        onNext={() => setLightboxIndex((i) => (i + 1) % lightboxPhotos.length)}
      />
    </div>
  );
}
