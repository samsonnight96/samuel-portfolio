import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { spotOf } from '../data/portfolioData';
import { Modal } from './Modal';

interface TrailerModalProps {
  trailer: { youtubeId: string; title: string } | null;
  onClose: () => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ trailer, onClose }) => {
  if (!trailer) return null;
  const { youtubeId, title } = trailer;

  return (
    <Modal label={`Trailer di ${title}`} onClose={onClose} spot={spotOf(title)} className="max-w-6xl !bg-ink !text-paper !border-[var(--spot)]">
      <div className="flex items-center justify-between gap-4 px-5 py-4 pr-20">
        <p className="display text-3xl sm:text-4xl text-[var(--spot)] truncate">{title}</p>
        <a
          href={`https://www.youtube.com/watch?v=${youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="label text-sm inline-flex items-center gap-1 shrink-0 underline underline-offset-4 hover:text-[var(--spot)]"
        >
          Apri su YouTube <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
      <div className="relative aspect-video bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={`Trailer di ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>
    </Modal>
  );
};
