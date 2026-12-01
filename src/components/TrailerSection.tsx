import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { trailersData, projectsData } from '../data/portfolioData';

const workOf = (projectId: string) => projectsData.find((p) => p.id === projectId)!;

export const TrailerSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = trailersData[index];
  const work = workOf(current.projectId);

  const choose = (i: number) => {
    setIndex(i);
    setPlaying(false);
  };

  return (
    <section id="trailer" className="field-ink border-t-2 rule" style={{ '--spot': work.spot } as React.CSSProperties}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 sm:py-28">
        <h2 className="display text-accent text-[clamp(3.5rem,8vw,6.5rem)]">Trailer</h2>

        <div className="grid lg:grid-cols-12 gap-10 mt-14 items-start">
          <div className="lg:col-span-8">
            <div className="relative aspect-video bg-black border-2 border-[var(--spot)]">
              {playing ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?autoplay=1&rel=0`}
                  title={`Trailer di ${current.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              ) : (
                /* Facade: the work's own sleeve until the visitor asks for the film. */
                <button
                  onClick={() => setPlaying(true)}
                  className="group absolute inset-0 w-full h-full text-left"
                  aria-label={`Guarda il trailer di ${current.title}`}
                >
                  <span className="photo absolute inset-0" style={{ '--focal': '50% 35%' } as React.CSSProperties}>
                    <img key={current.youtubeId} src={current.still} alt="" className="recrop group-hover:scale-[1.03]" />
                  </span>
                  <span className="absolute left-5 bottom-5 sm:left-8 sm:bottom-8">
                    <span className="slab pointer-events-none">
                      <span className="flex items-center gap-2"><Play className="w-4 h-4 fill-current" aria-hidden="true" />Guarda il trailer</span>
                    </span>
                  </span>
                </button>
              )}
            </div>
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <p className="display text-4xl sm:text-5xl text-accent">{current.title}</p>
              <p className="label text-sm text-muted tabular-nums">{current.runtime} · {current.aspectRatio}</p>
            </div>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">{current.synopsis}</p>
          </div>

          <ol className="lg:col-span-4 border-t-2 rule" aria-label="Scegli il trailer">
            {trailersData.map((t, i) => {
              const isActive = i === index;
              const w = workOf(t.projectId);
              return (
                <li key={t.youtubeId} className="border-b rule" style={{ '--spot': w.spot } as React.CSSProperties}>
                  <button
                    onClick={() => choose(i)}
                    aria-pressed={isActive}
                    className={`w-full flex items-center gap-4 px-3 py-5 text-left transition-colors duration-500 ease-[var(--ease-out)] ${
                      isActive ? 'bg-[var(--spot)] text-ink' : 'hover:text-[var(--spot)]'
                    }`}
                  >
                    <span className="photo w-20 h-14 shrink-0">
                      <img src={t.still} alt="" loading="lazy" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="display block text-3xl leading-none">{t.title}</span>
                      <span className="label text-sm mt-1.5 block opacity-80">{t.type} · {t.year} · {t.runtime.split(' • ')[1]}</span>
                    </span>
                    <Play className={`w-5 h-5 shrink-0 ${isActive ? 'fill-current' : ''}`} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
