import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { navSections, portfolioInfo } from '../data/portfolioData';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

const links = navSections.filter((s) => s.id !== 'hero' && s.id !== 'contatti');

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate, isDarkMode, setIsDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="field-spot fixed top-0 inset-x-0 z-50 border-b-2 rule">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-[4.5rem] flex items-center justify-between gap-6">
        <button onClick={() => go('hero')} className="flex items-center gap-3 shrink-0" aria-label="Samuel Ferla, torna all'inizio">
          <span className="display text-[1.55rem] sm:text-[1.8rem] border-2 rule px-2.5 pt-1 pb-0.5 -rotate-[4deg] inline-block">
            {portfolioInfo.name}
          </span>
          <span className="label italic text-[0.8rem] leading-tight -rotate-[4deg] hidden sm:block text-left">
            Regista<br />Sceneggiatore
          </span>
        </button>

        <nav aria-label="Sezioni" className="hidden xl:flex items-center gap-1">
          {links.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              aria-pressed={activeSection === item.id}
              aria-current={activeSection === item.id ? 'true' : undefined}
              className="title-line"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label={isDarkMode ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
            title={isDarkMode ? 'Tema chiaro' : 'Tema scuro'}
            className="w-11 h-11 grid place-items-center border-2 rule hover:bg-[var(--btn-bg)] hover:text-[var(--btn-fg)] transition-colors"
          >
            {isDarkMode ? <Sun className="w-4 h-4" strokeWidth={2.25} /> : <Moon className="w-4 h-4" strokeWidth={2.25} />}
          </button>

          <button onClick={() => go('contatti')} className="slab hidden sm:inline-flex !min-h-11 !py-2">
            <span>Contatti</span>
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
            className="xl:hidden w-11 h-11 grid place-items-center border-2 rule"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Sezioni" className="xl:hidden border-t-2 rule px-4 sm:px-8 pb-6 pt-2">
          {navSections.filter((s) => s.id !== 'hero').map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              aria-current={activeSection === item.id ? 'true' : undefined}
              className={`display block w-full text-left text-4xl py-3 border-b rule ${activeSection === item.id ? 'text-accent' : ''}`}
            >
              <span className={activeSection === item.id ? 'underline decoration-4 underline-offset-8' : ''}>{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
