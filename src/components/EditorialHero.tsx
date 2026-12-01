import React from 'react';
import { Play } from 'lucide-react';
import { Project } from '../types';

interface EditorialHeroProps {
  project: Project;
  onOpenTrailer: () => void;
  onOpenProject: () => void;
}

export const EditorialHero: React.FC<EditorialHeroProps> = ({ project, onOpenTrailer, onOpenProject }) => (
  <section
    id="hero"
    className="field-spot relative overflow-hidden pt-[4.5rem]"
    style={{ '--spot': project.spot } as React.CSSProperties}
  >
    <div className="relative min-h-[calc(100svh-4.5rem)] flex flex-col">
      <div className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-12 flex flex-col">
        <div className="md:max-w-[60%]">
          <h1 className="display tilt enter-title text-[clamp(4.2rem,13vw,10.5rem)]">
            6-1-5<br />A girare
          </h1>
          <div className="tilt-rule mt-6 w-[85%] md:w-full" aria-hidden="true" />
          <p className="label italic text-lg sm:text-xl mt-4 -rotate-[4deg] origin-left">
            Un film di Samuel Ferla — {project.type}, {project.year}
          </p>

          <p className="mt-10 max-w-[44ch] text-[1.05rem] leading-relaxed text-muted">
            Regia e Sceneggiatura di Samuel Ferla. Un viaggio tragicomico nel microcosmo di una sala scommesse di periferia, tra l&apos;ossessione del gioco e la disperata fragilità umana.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button onClick={onOpenTrailer} className="slab">
              <span className="flex items-center gap-2">
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                Guarda il trailer
              </span>
            </button>
            <button onClick={onOpenProject} className="slab-outline">
              <span>Scheda del film</span>
            </button>
          </div>
        </div>
      </div>

      {/* The photograph, cropped hard into the right corner and bleeding off two edges. */}
      <div className="photo enter-crop relative aspect-[4/3] w-full md:aspect-auto md:absolute md:right-0 md:top-0 md:bottom-0 md:w-[46%] lg:w-[44%]" style={{ '--focal': '56% 30%' } as React.CSSProperties}>
        <img
          src="/web/9-2400.jpg"
          srcSet="/web/9-1200.jpg 1200w, /web/9-2400.jpg 2400w, /9.jpg 4096w"
          sizes="(min-width: 768px) 120vw, 180vw"
          alt="Fotogramma di 6-1-5 A Girare: un uomo con la barba bianca e gli occhiali alza lo sguardo" fetchPriority="high" />
      </div>
    </div>
  </section>
);
