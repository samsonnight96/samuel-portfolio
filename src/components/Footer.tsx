import React from 'react';
import { ArrowUp } from 'lucide-react';
import { navSections, portfolioInfo } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => (
  <footer className="field-spot border-t-2 rule">
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-14 pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <p className="display text-[clamp(3rem,9vw,7rem)] tilt">{portfolioInfo.name}</p>
        <button onClick={() => onNavigate('hero')} className="slab-outline self-start md:self-auto">
          <span className="flex items-center gap-2">Torna all'inizio <ArrowUp className="w-4 h-4" aria-hidden="true" /></span>
        </button>
      </div>

      <div className="mt-12 pt-5 border-t-2 rule flex flex-col lg:flex-row justify-between gap-6">
        <nav aria-label="Sezioni" className="flex flex-wrap gap-x-6 gap-y-2">
          {navSections.filter((s) => s.id !== 'hero').map((s) => (
            <button key={s.id} onClick={() => onNavigate(s.id)} className="label text-base hover:underline underline-offset-4 decoration-2">
              {s.label}
            </button>
          ))}
        </nav>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {portfolioInfo.socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="label text-base hover:underline underline-offset-4 decoration-2">{s.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-8 label text-sm text-muted flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} Samuel Ferla</span>
        <span>{portfolioInfo.vatNumber} • Roma • Palazzolo Acreide</span>
      </p>
    </div>
  </footer>
);
