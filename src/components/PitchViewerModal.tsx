import React, { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DrawerScript } from '../types';
import { Modal } from './Modal';

interface PitchViewerModalProps {
  script: DrawerScript | null;
  onClose: () => void;
  onRequestScript: (title: string) => void;
}

export const PitchViewerModal: React.FC<PitchViewerModalProps> = ({ script, onClose, onRequestScript }) => {
  const [index, setIndex] = useState(0);
  const images = script?.pitchImages ?? [];
  const total = images.length;

  useEffect(() => setIndex(0), [script?.id]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  if (!script || total === 0) return null;

  return (
    <Modal label={`Pitch di ${script.title}`} onClose={onClose} onPrev={prev} onNext={next} spot={script.spot} stage>
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 sm:px-8 pt-5 pb-4 pr-20 border-b-2 border-[var(--spot)]">
        <div>
          <p className="display text-4xl sm:text-5xl text-accent leading-none">{script.title}</p>
          <p className="label text-sm text-muted mt-2">{script.year} · {script.type} · Pitch deck</p>
        </div>
        <div className="flex items-center gap-5">
          <span className="label text-base tabular-nums">{index + 1} / {total}</span>
          <button onClick={() => onRequestScript(script.title)} className="slab !min-h-11 !py-2"><span>Opziona il progetto</span></button>
        </div>
      </div>

      <div className="flex-1 relative flex items-center justify-center px-14 sm:px-20 py-6 min-h-0">
        <button onClick={prev} aria-label="Slide precedente" className="absolute left-2 sm:left-5 w-11 h-11 grid place-items-center border-2 rule hover:bg-[var(--spot)] hover:text-ink hover:border-[var(--spot)]">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <img
          key={images[index]}
          src={images[index]}
          alt={`${script.title}, slide ${index + 1} di ${total}`}
          className="max-h-[calc(100svh-15rem)] max-w-full object-contain select-none"
          draggable={false}
        />
        <button onClick={next} aria-label="Slide successiva" className="absolute right-2 sm:right-5 w-11 h-11 grid place-items-center border-2 rule hover:bg-[var(--spot)] hover:text-ink hover:border-[var(--spot)]">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <div className="flex gap-2 px-4 sm:px-8 py-3 border-t-2 border-[var(--spot)] overflow-x-auto">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setIndex(i)}
            aria-label={`Vai alla slide ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
            className={`shrink-0 w-20 h-12 border-2 transition-opacity ${i === index ? 'border-[var(--spot)]' : 'border-transparent opacity-45 hover:opacity-80'}`}
          >
            <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </Modal>
  );
};
