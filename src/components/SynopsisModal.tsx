import React from 'react';
import { DrawerScript } from '../types';
import { Modal } from './Modal';

interface SynopsisModalProps {
  script: DrawerScript | null;
  onClose: () => void;
  onRequestScript: (title: string) => void;
}

export const SynopsisModal: React.FC<SynopsisModalProps> = ({ script, onClose, onRequestScript }) => {
  if (!script) return null;

  const meta = [
    { label: 'Formato', value: script.type },
    { label: 'Genere', value: script.genre.join(', ') },
    { label: 'Durata', value: script.runtime },
    { label: 'Sceneggiatura', value: script.scriptStage },
    { label: 'Co-autore', value: script.coAuthor },
    { label: 'Stato', value: script.status }
  ].filter((m) => m.value);

  return (
    <Modal label={`Sinossi di ${script.title}`} onClose={onClose} spot={script.spot} className="max-w-3xl">
      <div className="bg-[var(--spot)] text-ink px-6 sm:px-10 pt-10 pb-8 border-b-2 border-ink">
        <p className="label text-sm pr-14">Sceneggiatura · {script.year}</p>
        <h2 className="display tilt text-[clamp(3rem,7vw,5rem)] mt-4">{script.title}</h2>
      </div>
      <div className="p-6 sm:p-10">
        <h3 className="label text-sm text-muted">Sinossi</h3>
        <p className="mt-2 text-[1.08rem] leading-relaxed max-w-[62ch]">{script.sinossi}</p>
        <dl className="mt-8 grid sm:grid-cols-2 gap-x-8 border-t-2 rule">
          {meta.map((m) => (
            <div key={m.label} className="border-b rule py-2.5">
              <dt className="label text-sm text-muted">{m.label}</dt>
              <dd className="font-medium mt-0.5">{m.value}</dd>
            </div>
          ))}
        </dl>
        <button onClick={() => onRequestScript(script.title)} className="slab mt-8"><span>Richiedi il pitch</span></button>
      </div>
    </Modal>
  );
};
