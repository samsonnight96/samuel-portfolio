import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryPhoto } from '../types';
import { spotOf } from '../data/portfolioData';
import { Modal } from './Modal';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  photos: GalleryPhoto[];
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ isOpen, onClose, photos, currentIndex, onPrev, onNext }) => {
  if (!isOpen || photos.length === 0) return null;
  const photo = photos[currentIndex] ?? photos[0];
  const many = photos.length > 1;

  return (
    <Modal label={`Fotogramma di ${photo.project}`} onClose={onClose} onPrev={onPrev} onNext={onNext} spot={spotOf(photo.project)} stage>
      <div className="px-4 sm:px-8 pt-5 pb-4 pr-20 flex items-baseline gap-5 border-b-2 border-[var(--spot)]">
        <p className="display text-3xl sm:text-4xl text-accent leading-none">{photo.project}</p>
        <p className="label text-base tabular-nums">{currentIndex + 1} / {photos.length}</p>
      </div>
      <div className="flex-1 relative flex items-center justify-center px-14 sm:px-20 py-6">
        {many && (
          <button onClick={onPrev} aria-label="Fotogramma precedente" className="absolute left-2 sm:left-5 w-11 h-11 grid place-items-center border-2 rule hover:bg-[var(--spot)] hover:text-ink hover:border-[var(--spot)]">
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        <img src={photo.url} alt={`Fotogramma ${currentIndex + 1} di ${photo.project}`} className="max-w-full max-h-[calc(100svh-9rem)] object-contain" />
        {many && (
          <button onClick={onNext} aria-label="Fotogramma successivo" className="absolute right-2 sm:right-5 w-11 h-11 grid place-items-center border-2 rule hover:bg-[var(--spot)] hover:text-ink hover:border-[var(--spot)]">
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>
    </Modal>
  );
};
