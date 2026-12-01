import React from 'react';
import { Play, ArrowUpRight, Award, Images } from 'lucide-react';
import { Project } from '../types';
import { Modal } from './Modal';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onPlayTrailer: (youtubeId: string, title: string) => void;
  onOpenGallery: (projectName: string) => void;
}

const withStills = ['6-1-5-a-girare', 'primavera', 'all-ombra-del-cipresso'];

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onPlayTrailer, onOpenGallery }) => {
  if (!project) return null;

  return (
    <Modal
      label={`Scheda di ${project.title}`}
      onClose={onClose}
      spot={project.spot}
      className="max-w-6xl md:max-h-[calc(100svh-2.5rem)] md:overflow-y-auto"
    >
      <div className="grid md:grid-cols-12">
        <div className="md:col-span-4 photo relative min-h-[260px]" style={{ '--focal': '50% 20%' } as React.CSSProperties}>
          <img src={project.image} alt={`Locandina di ${project.title}`} className="md:absolute md:inset-0" />
        </div>

        <div className="md:col-span-8 p-5 sm:p-7 lg:p-8">
          <h2 className="display tilt text-balance max-w-[17ch] text-[clamp(2rem,3.6vw,3rem)] mt-7 pr-14">{project.title}</h2>
          <div className="tilt-rule mt-3 w-1/2" aria-hidden="true" />
          <p className="label text-sm mt-4">{project.type} · {project.year} · {project.role}</p>

          {project.awards?.map((a) => (
            <p key={a} className="mt-3 inline-flex items-center gap-2 bg-[var(--spot)] text-ink px-2.5 py-1 label text-sm">
              <Award className="w-4 h-4" aria-hidden="true" /> {a}
            </p>
          ))}

          {project.logline && (
            <p className="mt-4 text-[1.05rem] leading-snug italic max-w-[70ch]">&ldquo;{project.logline}&rdquo;</p>
          )}
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted max-w-[78ch]">{project.sinossi}</p>

          <dl className="mt-5 grid grid-cols-2 lg:grid-cols-3 gap-x-6 border-t-2 rule">
            {project.meta.map((m) => (
              <div key={m.label} className="border-b rule py-1.5">
                <dt className="label text-xs text-muted">{m.label}</dt>
                <dd className="text-sm font-medium leading-snug">{m.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
            {project.streaming && (
              <a href={project.streaming.url} target="_blank" rel="noopener noreferrer" className="slab">
                <span className="flex items-center gap-2"><Play className="w-4 h-4 fill-current" aria-hidden="true" />Guarda ora su {project.streaming.platform}</span>
              </a>
            )}
            {project.youtubeId && (
              <button onClick={() => onPlayTrailer(project.youtubeId!, project.title)} className="slab">
                <span className="flex items-center gap-2"><Play className="w-4 h-4 fill-current" aria-hidden="true" />Guarda il trailer</span>
              </button>
            )}
            {withStills.includes(project.id) && (
              <button onClick={() => { onClose(); onOpenGallery(project.title); }} className="slab-outline">
                <span className="flex items-center gap-2"><Images className="w-4 h-4" aria-hidden="true" />Fotogrammi</span>
              </button>
            )}
            {/* Links to the same video as the trailer button would only repeat it. */}
            {project.links.filter((l) => !(project.youtubeId && l.url.includes(project.youtubeId))).map((l) => (
              <a key={l.url + l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="label text-sm inline-flex items-center gap-1 underline underline-offset-4 decoration-2 hover:text-accent">
                {l.label} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
