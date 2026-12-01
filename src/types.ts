export interface ProjectCredit {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  isExternal?: boolean;
}

export interface Project {
  id: string;
  spot: string;
  title: string;
  year: string;
  type: 'Cortometraggio' | 'Docufilm' | 'Programma TV' | 'Lungometraggio' | 'In Sviluppo';
  role: string;
  category: 'produzione' | 'sviluppo' | 'collaborazione';
  image: string;
  backdrop?: string;
  /** object-position of the photograph's subject, for crops. */
  focal?: string;
  sinossi: string;
  logline?: string;
  meta: ProjectCredit[];
  links: ProjectLink[];
  trailerUrl?: string;
  youtubeId?: string;
  /** Where the full film can be watched (streaming platform). */
  streaming?: { platform: string; url: string };
  awards?: string[];
  galleryImages?: string[];
  featured?: boolean;
}

export interface DrawerScript {
  id: string;
  spot: string;
  title: string;
  year: string;
  type: string;
  category: 'Cortometraggio' | 'Lungometraggio' | 'Serie TV' | 'Animazione' | 'Documentario';
  status: 'Pronto per la produzione' | 'In sviluppo' | 'Nona stesura' | 'Trattamento completato' | 'Bozza finale' | 'Archiviato' | 'In cerca di una produzione';
  coAuthor?: string;
  awards?: string;
  logline: string;
  sinossi: string;
  genre: string[];
  pages?: number;
  pitchImages?: string[];
  /** Titleless photograph cropped from the deck, used as the sleeve photo. */
  cover?: string;
  trailerId?: string;
  runtime?: string;
  scriptStage?: string;
  hidden?: boolean;
}

export interface Trailer {
  projectId: string;
  title: string;
  year: string;
  type: string;
  youtubeId: string;
  /** Facade still; must differ from the work's Lavori backdrop. */
  still: string;
  runtime: string;
  aspectRatio: string;
  synopsis: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  project: string;
  year: string;
}

export interface BioEducation {
  year: string;
  title: string;
  institution: string;
  details?: string;
}
