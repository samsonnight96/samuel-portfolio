import React, { useState } from 'react';
import { Images, BookOpen, Award } from 'lucide-react';
import { drawerScriptsData } from '../data/portfolioData';
import { DrawerScript } from '../types';

interface DrawerProjectsSectionProps {
  onOpenPitchViewer: (scriptId: string) => void;
  onOpenSynopsis: (scriptId: string) => void;
  onRequestScript: (scriptTitle: string) => void;
}

const filters = [
  { id: 'all', label: 'Tutti' },
  { id: 'ready', label: 'Pronti per la produzione' },
  { id: 'features', label: 'Lungometraggi e serie' },
  { id: 'shorts', label: 'Cortometraggi' }
];

const matches = (s: DrawerScript, f: string) =>
  f === 'all' ||
  (f === 'ready' && s.status === 'Pronto per la produzione') ||
  (f === 'features' && (s.category === 'Lungometraggio' || s.category === 'Serie TV')) ||
  (f === 'shorts' && s.category === 'Cortometraggio');

const spotStyle = (s: DrawerScript) => ({ '--spot': s.spot } as React.CSSProperties);

/** Hidden entry: a blank sleeve. Nothing about the project reaches the DOM. */
const HiddenSleeve: React.FC<{ onContact: () => void }> = ({ onContact }) => (
  <li className="group">
    <div className="relative aspect-square bg-ink text-paper overflow-hidden border-2 rule">
      <div aria-hidden="true" className="absolute inset-0 p-6 flex flex-col gap-3 blur-md opacity-35 select-none pointer-events-none">
        <div className="h-16 w-3/4 bg-paper -rotate-[4deg] mt-4" />
        <div className="h-3 w-1/2 bg-paper mt-4" />
        <div className="absolute right-0 bottom-0 w-3/5 h-3/5 bg-paper/70" />
      </div>
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center gap-4 px-6 opacity-60 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
        <p className="display text-4xl sm:text-5xl -rotate-[4deg] transition-colors duration-500 group-hover:text-house group-focus-within:text-house">
          Lungometraggio inedito
        </p>
        <p className="label text-base">
          Per maggiori info,{' '}
          <button onClick={onContact} className="underline underline-offset-4 decoration-2 hover:text-house">
            contattami
          </button>
        </p>
      </div>
    </div>
  </li>
);

export const DrawerProjectsSection: React.FC<DrawerProjectsSectionProps> = ({ onOpenPitchViewer, onOpenSynopsis, onRequestScript }) => {
  const [filter, setFilter] = useState('all');
  const scripts = drawerScriptsData.filter((s) => matches(s, filter));

  return (
    <section id="cassetto" className="field-paper border-t-2 rule">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <h2 className="display text-[clamp(3.5rem,8vw,6.5rem)]">Progetti<br />nel Cassetto</h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted">
              I miei progetti inediti: sceneggiature e trattamenti pronti da sfogliare, opzionare o richiedere.
            </p>
          </div>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Filtra i progetti">
            {filters.map((f) => (
              <button key={f.id} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id} className="title-line">
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 mt-16">
          {scripts.map((s) =>
            s.hidden ? (
              <HiddenSleeve key={s.id} onContact={() => onRequestScript('Lungometraggio inedito')} />
            ) : (
              <li key={s.id} style={spotStyle(s)} className="flex flex-col">
                {/* The sleeve front */}
                <button
                  onClick={() => (s.pitchImages?.length ? onOpenPitchViewer(s.id) : onOpenSynopsis(s.id))}
                  className="group relative aspect-square bg-[var(--spot)] text-ink overflow-hidden border-2 border-ink text-left"
                  aria-label={`${s.title}: ${s.pitchImages?.length ? 'sfoglia il pitch' : 'leggi la sinossi'}`}
                >
                  {s.cover ? (
                    <span className="photo absolute right-0 bottom-0 w-[64%] h-[64%]">
                      <img src={s.cover} alt="" loading="lazy" className="group-hover:scale-105" />
                    </span>
                  ) : (
                    /* No deck yet: the genre, set huge and cropped off the corner, stands in for the photograph. */
                    <span aria-hidden="true" className="display absolute -right-4 -bottom-6 text-[clamp(6rem,11vw,9.5rem)] leading-none text-ink/85 -rotate-[4deg] origin-bottom-right whitespace-nowrap transition-transform duration-500 group-hover:-translate-x-2">
                      {s.genre[0]}
                    </span>
                  )}
                  <span className="absolute left-5 top-6 right-5">
                    <span className="display block text-[clamp(2.4rem,4.4vw,3.6rem)] -rotate-[4deg] origin-left">{s.title}</span>
                  </span>
                  <span className={`absolute left-5 label text-sm leading-tight max-w-[34%] ${s.cover ? 'bottom-5' : 'top-[34%]'}`}>
                    {s.type}<br />{s.genre[0]}<br />{s.year}
                  </span>
                </button>

                {/* The sleeve back: liner details */}
                <div className="pt-5 flex-1 flex flex-col">
                  <p className="label text-sm flex justify-between gap-4 border-b-2 rule pb-2">
                    <span className="text-muted">Stato</span>
                    <span>{s.status}</span>
                  </p>
                  {s.awards && (
                    <p className="label text-sm mt-3 flex gap-2 leading-snug">
                      <Award className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{s.awards}</span>
                    </p>
                  )}
                  {s.coAuthor && <p className="label text-sm mt-3 text-muted">Co-autore {s.coAuthor}</p>}
                  <p className="mt-3 leading-relaxed text-muted">{s.logline}</p>

                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    {s.pitchImages?.length ? (
                      <button onClick={() => onOpenPitchViewer(s.id)} className="slab">
                        <span className="flex items-center gap-2"><Images className="w-4 h-4" aria-hidden="true" />Sfoglia il pitch</span>
                      </button>
                    ) : (
                      <button onClick={() => onOpenSynopsis(s.id)} className="slab">
                        <span className="flex items-center gap-2"><BookOpen className="w-4 h-4" aria-hidden="true" />Leggi la sinossi</span>
                      </button>
                    )}
                    <button
                      onClick={() => onRequestScript(s.title)}
                      className="label text-base underline underline-offset-4 decoration-2 hover:text-accent"
                    >
                      {s.pitchImages?.length ? 'Opziona il progetto' : 'Richiedi il pitch'}
                    </button>
                  </div>
                </div>
              </li>
            )
          )}
        </ul>
      </div>
    </section>
  );
};
