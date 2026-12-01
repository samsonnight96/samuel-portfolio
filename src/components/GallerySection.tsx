import React, { useState } from 'react';
import { galleryStills, spotOf } from '../data/portfolioData';
import { GalleryPhoto } from '../types';

interface GallerySectionProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

const films = ['6-1-5 A Girare', 'Primavera', "All'Ombra del Cipresso"];

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenLightbox }) => {
  const [film, setFilm] = useState('all');
  const photos = galleryStills.filter((p) => film === 'all' || p.project === film);

  return (
    <section
      id="galleria"
      className="field-ink border-t-2 rule"
      style={{ '--spot': film === 'all' ? 'var(--house)' : spotOf(film) } as React.CSSProperties}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <h2 className="display text-accent text-[clamp(3.5rem,8vw,6.5rem)]">Galleria</h2>
            <p className="mt-6 label text-base text-muted">Fotogrammi dal set. Apri un fotogramma per vederlo a tutto schermo.</p>
          </div>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Filtra per film">
            <button onClick={() => setFilm('all')} aria-pressed={film === 'all'} className="title-line">Tutti</button>
            {films.map((f) => (
              <button key={f} onClick={() => setFilm(f)} aria-pressed={film === f} className="title-line">{f}</button>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mt-14 [grid-auto-flow:dense]">
          {photos.map((photo, i) => (
            <li
              key={photo.id}
              className={i % 7 === 0 ? 'col-span-2 row-span-2' : ''}
            >
              <button
                onClick={() => onOpenLightbox(photos, i)}
                className="photo block w-full h-full aspect-[16/10]"
                aria-label={`Apri il fotogramma ${i + 1} di ${photo.project}`}
              >
                <img src={photo.url} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
