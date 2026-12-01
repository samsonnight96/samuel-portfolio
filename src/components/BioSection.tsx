import React from 'react';
import { bioEducationData, portfolioInfo } from '../data/portfolioData';

interface BioSectionProps {
  onContactClick: () => void;
}

const facts = [
  { label: 'Origine', value: 'Siracusa (SR)' },
  { label: 'Base operativa', value: 'Roma, Italia' },
  { label: 'Partita IVA', value: '02156780898' },
  { label: 'Disponibilità', value: 'Cinema • TV • Doc • Story Editing' }
];

/* Liner notes: the back of the sleeve. */
export const BioSection: React.FC<BioSectionProps> = ({ onContactClick }) => (
  <section id="bio" className="field-spot border-t-2 rule overflow-x-clip">
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-x-12 gap-y-14">
      <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
        <div className="photo aspect-[4/5] max-w-md" style={{ '--focal': '50% 20%' } as React.CSSProperties}>
          <img src="/fotoprofilo.jpg" alt="Ritratto di Samuel Ferla" loading="lazy" />
        </div>
        <blockquote className="mt-12 max-w-md pl-3">
          <p className="display text-[2.1rem] sm:text-[2.6rem] leading-[0.98] tilt">
            &ldquo;If you have a problem with the third act, the real problem is in the first act.&rdquo;
          </p>
          <footer className="label text-base mt-6">— Billy Wilder</footer>
        </blockquote>
      </div>

      <div className="lg:col-span-7">
        <h2 className="display text-[clamp(3.5rem,8vw,6.5rem)]">Biografia</h2>
        <p className="label italic text-xl mt-6">{portfolioInfo.name} — Regista • Sceneggiatore • Scrittore • Story Editor</p>

        <div className="mt-8 max-w-[64ch] space-y-4 text-[1.1rem] leading-relaxed">
          <p>
            Regista, Sceneggiatore, Scrittore e Story Editor Freelance con base a Roma. Mi dedico alla scrittura e alla regia di cortometraggi cinematografici, docufilm, format televisivi e sceneggiature originali. Mi occupo inoltre di story editing e sviluppo narrativo per produzioni terze.
          </p>
          <p>
            Formatosi tra il <em>Centro Sperimentale di Cinematografia</em>, l&apos;<em>Accademia Griffith</em> di Roma e l&apos;<em>Università degli Studi di Udine</em> (Scienze e Tecnologie Multimediali), unisco una solida cultura teorica alla concretezza della direzione sul set e dello sviluppo di concept narrativi.
          </p>
          <p>
            Collaborazioni con case di produzione come <em>LuxVide</em>, <em>AutAut Production</em>, <em>Fargo Entertainment</em>, <em>Onirika Production</em> e broadcaster quali <em>Rai 1</em>, <em>Rai 3</em> e <em>Rai Documentari</em>.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-8 mt-10 border-t-2 rule">
          {facts.map((f) => (
            <div key={f.label} className="border-b rule py-3">
              <dt className="label text-sm text-muted">{f.label}</dt>
              <dd className="label text-lg mt-0.5">{f.value}</dd>
            </div>
          ))}
        </dl>

        <h3 className="label text-base text-muted mt-14 mb-3">Formazione</h3>
        <ol className="border-t-2 rule">
          {bioEducationData.map((edu) => (
            <li key={edu.title} className="border-b rule py-5 grid sm:grid-cols-[5rem_1fr] gap-x-6 gap-y-1">
              <span className="label text-lg tabular-nums">{edu.year}</span>
              <div>
                <p className="display text-2xl sm:text-3xl leading-none">{edu.institution}</p>
                <p className="label text-base mt-1">{edu.title}</p>
                {edu.details && <p className="mt-2 leading-relaxed text-muted max-w-[62ch]">{edu.details}</p>}
              </div>
            </li>
          ))}
        </ol>

        <button onClick={onContactClick} className="slab mt-10"><span>Scrivimi</span></button>
      </div>
    </div>
  </section>
);
