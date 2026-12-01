import React from 'react';
import { Play } from 'lucide-react';
import { Project } from '../types';

interface StreamingFeatureProps {
  project: Project & { streaming: NonNullable<Project['streaming']> };
  still: string;
  stillAlt: string;
  focal: string;
  onOpenProject: () => void;
}

/** A second sleeve under the hero for a film that is out on a streaming platform; mirrors the hero (photo left). */
export const StreamingFeature: React.FC<StreamingFeatureProps> = ({ project, still, stillAlt, focal, onOpenProject }) => (
  <section
    aria-labelledby={`${project.id}-feature`}
    className="field-spot relative overflow-hidden border-t-2 rule"
    style={{ '--spot': project.spot } as React.CSSProperties}
  >
    <div className="relative md:min-h-[40rem] flex flex-col">
      <div className="photo relative aspect-[4/3] w-full md:aspect-auto md:absolute md:left-0 md:top-0 md:bottom-0 md:w-[46%] lg:w-[44%]" style={{ '--focal': focal } as React.CSSProperties}>
        <img src={still} alt={stillAlt} loading="lazy" />
      </div>

      <div className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-14 sm:py-20 flex">
        <div className="md:ml-[50%] lg:ml-[48%] md:pl-4">
          <h2 id={`${project.id}-feature`} className="display tilt text-[clamp(3.8rem,9vw,8rem)]">{project.title}</h2>
          <div className="tilt-rule mt-5 w-[85%]" aria-hidden="true" />
          <p className="label italic text-lg sm:text-xl mt-4 -rotate-[4deg] origin-left">
            Un film di Samuel Ferla — {project.type}, {project.year}
          </p>

          <p className="label text-base mt-10">Ora in streaming su {project.streaming.platform}</p>
          <p className="mt-3 max-w-[48ch] text-[1.05rem] leading-relaxed text-muted">{project.sinossi}</p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a href={project.streaming.url} target="_blank" rel="noopener noreferrer" className="slab">
              <span className="flex items-center gap-2">
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                Guarda ora su {project.streaming.platform}
              </span>
            </a>
            <button onClick={onOpenProject} className="slab-outline">
              <span>Scheda del film</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);
