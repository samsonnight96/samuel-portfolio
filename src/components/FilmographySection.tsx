import React, { useState } from 'react';
import { Play, Award } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';

interface FilmographySectionProps {
  onSelectProject: (project: Project) => void;
  onPlayTrailer: (youtubeId: string, title: string) => void;
}

// Side A: works Samuel directed. Side B: writing and editorial collaborations.
const directedIds = ['6-1-5-a-girare', 'primavera', 'all-ombra-del-cipresso', 'super-g'];
const sides = [
  { side: 'A', title: 'Lato A — Regia', works: projectsData.filter((p) => directedIds.includes(p.id)) },
  { side: 'B', title: 'Lato B — Scrittura', works: projectsData.filter((p) => !directedIds.includes(p.id)) }
];

export const FilmographySection: React.FC<FilmographySectionProps> = ({ onSelectProject, onPlayTrailer }) => {
  const [active, setActive] = useState<Project>(projectsData[0]);

  return (
    <section
      id="lavori"
      className="field-spot relative border-t-2 rule overflow-x-clip"
      style={{ '--spot': active.spot } as React.CSSProperties}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-x-12 gap-y-14">
        {/* Tracklist */}
        {/* Extra room below the list keeps the sticky panel in place while the last rows are hovered. */}
        <div className="lg:col-span-6 lg:pb-40">
          <h2 className="display text-[clamp(3.5rem,8vw,6.5rem)]">I miei lavori</h2>

          {sides.map(({ side, title, works }) => (
            <div key={side} className="mt-14">
              <h3 className="label text-base text-muted mb-3">{title}</h3>
              <ol className="border-t-2 rule">
                {works.map((p, i) => {
                  const isActive = active.id === p.id;
                  return (
                    <li key={p.id} className="border-b rule">
                      <button
                        onClick={() => onSelectProject(p)}
                        onMouseEnter={() => setActive(p)}
                        onFocus={() => setActive(p)}
                        className={`group w-full grid grid-cols-[2.6rem_1fr_auto] lg:grid-cols-[3rem_1fr_auto] items-center gap-x-3 py-3 px-2 text-left transition-colors duration-500 ease-[var(--ease-out)] ${
                          isActive ? 'lg:bg-[var(--rev-bg)] lg:text-[var(--rev-fg)]' : 'hover:bg-[var(--rev-bg)] hover:text-[var(--rev-fg)]'
                        }`}
                      >
                        <span className="label text-sm tabular-nums">{side}{i + 1}</span>
                        <span className="min-w-0">
                          <span className="display block text-[1.5rem] sm:text-[1.8rem] leading-[0.95] text-balance">{p.title}</span>
                          <span className="label text-[0.85rem] opacity-80 block mt-1">{p.role}</span>
                        </span>
                        <span className="flex items-center gap-3">
                          {/* Mobile thumbnail: the panel is desktop-only. */}
                          <span className="photo lg:hidden w-16 h-16 shrink-0" style={{ '--focal': p.focal } as React.CSSProperties}>
                            <img src={p.backdrop ?? p.image} alt="" loading="lazy" />
                          </span>
                          <span className="label text-sm text-right hidden sm:block tabular-nums">
                            {p.type}<br />{p.year}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        {/* The sleeve: the hovered work, recropped into the corner. */}
        <aside className="hidden lg:block lg:col-span-6 relative" aria-live="polite">
          <div className="sticky top-24">
            <div className={`photo h-[min(36svh,24rem)] ${active.backdrop ? 'w-full' : 'aspect-[3/4]'}`} style={{ '--focal': active.focal ?? '50% 25%' } as React.CSSProperties}>
              <img key={active.id} src={active.backdrop ?? active.image} alt={`Immagine di ${active.title}`} className="recrop" />
            </div>
            <div className="mt-10">
              <p className="display text-4xl tilt text-balance max-w-[20ch]">{active.title}</p>
              <p className="label text-sm text-muted mt-3">{active.type} · {active.year} · {active.role}</p>
              {active.awards?.map((a) => (
                <p key={a} className="label text-sm mt-4 flex items-center gap-2">
                  <Award className="w-4 h-4" aria-hidden="true" /> {a}
                </p>
              ))}
              <div className="flex flex-wrap gap-4 mt-6">
                {active.streaming && (
                  <a href={active.streaming.url} target="_blank" rel="noopener noreferrer" className="slab">
                    <span className="flex items-center gap-2"><Play className="w-4 h-4 fill-current" aria-hidden="true" />Guarda su {active.streaming.platform}</span>
                  </a>
                )}
                {active.youtubeId && (
                  <button onClick={() => onPlayTrailer(active.youtubeId!, active.title)} className="slab">
                    <span className="flex items-center gap-2"><Play className="w-4 h-4 fill-current" aria-hidden="true" />Trailer</span>
                  </button>
                )}
                <button onClick={() => onSelectProject(active)} className="slab-outline"><span>Scheda completa</span></button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
