import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { portfolioInfo } from '../data/portfolioData';

const WEB3FORMS_ACCESS_KEY = '83b9205b-fe7e-443f-8a5c-2216d2eaa816';

interface ContactSectionProps {
  prefilledSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledSubject }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject || 'Richiesta di Collaborazione / Sceneggiatura');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  React.useEffect(() => {
    if (prefilledSubject) {
      setSubject(`Richiesta Sceneggiatura: ${prefilledSubject}`);
    }
  }, [prefilledSubject]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (new FormData(e.currentTarget).get('botcheck')) return;
    setStatus('submitting');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          subject,
          message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contatti" className="field-ink border-t-2 rule">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-x-12 gap-y-14">
        <div className="lg:col-span-5">
          <h2 className="display text-accent text-[clamp(3.5rem,8vw,6.5rem)]">Contatti</h2>

          <a
            href={`mailto:${portfolioInfo.email}`}
            className="display block mt-10 text-[clamp(1.9rem,3.6vw,3rem)] leading-none break-all hover:text-[var(--spot)] transition-colors"
          >
            {portfolioInfo.email}
          </a>

          <p className="mt-8 max-w-[44ch] text-[1.05rem] leading-relaxed text-muted">
            Disponibile per la direzione di opere cinematografiche, stesura di sceneggiature su commissione, consulenze di story editing e sviluppo di pitch deck.
          </p>
          <p className="label text-base mt-6">Roma, Italia (Disponibile a trasferte)</p>
          <p className="label text-sm mt-1 text-muted">{portfolioInfo.vatNumber}</p>

          <ul className="mt-10 border-t-2 rule">
            {portfolioInfo.socials.map((s) => (
              <li key={s.label} className="border-b rule">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 px-1 display text-2xl hover:text-[var(--spot)] transition-colors"
                >
                  {s.label}
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <h3 className="display text-4xl sm:text-5xl">Scrivimi</h3>
          <p className="mt-3 text-muted leading-relaxed max-w-[56ch]">
            Compila il form per richiedere il trattamento di una sceneggiatura o avviare un dialogo di produzione.
          </p>

          {status === 'success' && (
            <p role="status" className="mt-6 p-4 bg-[var(--spot)] text-ink flex items-center gap-3 label text-base">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              Richiesta inviata con successo. Ti risponderò al più presto.
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="mt-6 p-4 border-2 border-[var(--spot)] flex items-center gap-3 label text-base">
              <AlertCircle className="w-5 h-5 shrink-0 text-[var(--spot)]" aria-hidden="true" />
              Invio non riuscito. Riprova, oppure scrivi direttamente a {portfolioInfo.email}.
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-8 grid sm:grid-cols-2 gap-x-5 gap-y-6">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <label className="block">
              <span className="label text-sm block mb-2">Nome / Società di produzione</span>
              <input type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="es. Fargo Film, Rai, Produttore..." className="slip" />
            </label>
            <label className="block">
              <span className="label text-sm block mb-2">Email di contatto</span>
              <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@dominio.it" className="slip" />
            </label>
            <label className="block sm:col-span-2">
              <span className="label text-sm block mb-2">Oggetto</span>
              <input type="text" required value={subject} onChange={(e) => setSubject(e.target.value)} className="slip" />
            </label>
            <label className="block sm:col-span-2">
              <span className="label text-sm block mb-2">Messaggio / Dettagli del progetto</span>
              <textarea rows={6} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Descrivi brevemente la richiesta, la tempistica o la tipologia di produzione..." className="slip resize-y" />
            </label>
            <div className="sm:col-span-2">
              <button type="submit" disabled={status === 'submitting'} className="slab">
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {status === 'submitting' ? 'Invio in corso…' : 'Invia il messaggio'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
